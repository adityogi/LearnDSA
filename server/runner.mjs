import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';
import { metric, waitUntil } from '@vercel/functions';

async function getSandboxClass() {
  const mod = await import('@vercel/sandbox');
  return mod.Sandbox;
}

const BASE_SANDBOX_NAME = process.env.DSA_SANDBOX_BASE || 'dsa-lab-cpp-base';
const MAX_OUTPUT_BYTES = 64_000;
const RESULT_MARKER = '__DSALAB_RESULT__';

const SANDBOX_RUNNER_SCRIPT = `
import json
import os
import signal
import subprocess
import sys
import threading

MAX_BYTES = ${MAX_OUTPUT_BYTES}

def run_proc(cmd, stdin_text="", timeout_s=2.0, cwd="/tmp/work"):
    proc = subprocess.Popen(
        cmd,
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        cwd=cwd,
        start_new_session=True,
    )
    out_buf = bytearray()
    err_buf = bytearray()
    too_much = False
    timed_out = False
    lock = threading.Lock()

    def kill_group():
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        except Exception:
            try:
                proc.kill()
            except Exception:
                pass

    def reader(stream, buf):
        nonlocal too_much
        try:
            while True:
                chunk = stream.read(4096)
                if not chunk:
                    break
                with lock:
                    remaining = MAX_BYTES + 1 - len(buf)
                    if remaining > 0:
                        buf.extend(chunk[:remaining])
                    if len(buf) > MAX_BYTES:
                        too_much = True
                        kill_group()
                        break
        except Exception:
            pass
        finally:
            try:
                stream.close()
            except Exception:
                pass

    t_out = threading.Thread(target=reader, args=(proc.stdout, out_buf), daemon=True)
    t_err = threading.Thread(target=reader, args=(proc.stderr, err_buf), daemon=True)
    t_out.start()
    t_err.start()

    try:
        if stdin_text:
            proc.stdin.write(stdin_text.encode("utf-8", errors="replace"))
        proc.stdin.close()
    except Exception:
        pass

    try:
        code = proc.wait(timeout=timeout_s)
    except subprocess.TimeoutExpired:
        timed_out = True
        kill_group()
        code = proc.wait()

    t_out.join(timeout=1.0)
    t_err.join(timeout=1.0)

    stdout = bytes(out_buf[:MAX_BYTES]).decode("utf-8", errors="replace")
    stderr = bytes(err_buf[:MAX_BYTES]).decode("utf-8", errors="replace")
    return {
        "ok": code == 0 and not timed_out and not too_much,
        "code": code,
        "stdout": stdout,
        "stderr": stderr,
        "timedOut": timed_out,
        "tooMuch": too_much,
    }

def main():
    os.makedirs("/tmp/work", exist_ok=True)
    with open("/tmp/payload.json", "r", encoding="utf-8") as f:
        payload = json.load(f)

    mode = payload["mode"]
    if mode == "cpp":
        build = run_proc(
            ["g++", "-std=c++17", "-O0", "-Wall", "/tmp/answer.cpp", "-o", "/tmp/answer"],
            stdin_text="",
            timeout_s=8.0,
            cwd="/tmp/work",
        )
        if not build["ok"]:
            err = "Compilation timed out." if build["timedOut"] else (build["stderr"] or "Compilation failed.")
            out = {"compiled": False, "error": err}
        else:
            results = [run_proc(["/tmp/answer"], stdin_text=inp, timeout_s=2.0, cwd="/tmp/work") for inp in payload["inputs"]]
            out = {"compiled": True, "results": results}
    elif mode == "python":
        res = run_proc(["python3", "-I", "-B", "/tmp/example.py"], stdin_text=payload.get("input", ""), timeout_s=2.0, cwd="/tmp/work")
        out = res
    else:
        out = {"ok": False, "stderr": "Unsupported mode"}

    print("${RESULT_MARKER}")
    print(json.dumps(out))

if __name__ == "__main__":
    main()
`.trimStart();

let _baseEnsurePromise = null;

export function isSandboxMode() {
  if (process.env.DSA_RUNNER === 'local') return false;
  if (process.env.DSA_RUNNER === 'sandbox') return true;
  return Boolean(process.env.VERCEL);
}

/**
 * Ensure the base C++ compiler sandbox snapshot exists and return the sandbox handle.
 */
export async function ensureCppBaseSandbox() {
  if (!_baseEnsurePromise) {
    _baseEnsurePromise = (async () => {
      const Sandbox = await getSandboxClass();
      const base = await Sandbox.getOrCreate({
        name: BASE_SANDBOX_NAME,
        resources: { vcpus: 1 },
        timeout: 5 * 60 * 1000,
        persistent: true,
        snapshotExpiration: 0,
        keepLastSnapshots: { count: 1, expiration: 0, deleteEvicted: true },
        onCreate: async sbx => {
          const update = await sbx.runCommand({ cmd: 'apt-get', args: ['update'], sudo: true });
          if (update.exitCode !== 0) throw new Error(`apt-get update failed: ${await update.stderr()}`);
          const install = await sbx.runCommand({ cmd: 'apt-get', args: ['install', '-y', '--no-install-recommends', 'g++'], sudo: true });
          if (install.exitCode !== 0) throw new Error(`g++ install failed: ${await install.stderr()}`);
        }
      });
      await base.snapshot({ expiration: 0 });
      return base;
    })().finally(() => {
      _baseEnsurePromise = null;
    });
  }
  return _baseEnsurePromise;
}

async function forkIsolatedSandbox() {
  const Sandbox = await getSandboxClass();
  const opts = {
    sourceSandbox: BASE_SANDBOX_NAME,
    resources: { vcpus: 1 },
    timeout: 60 * 1000,
    persistent: false,
    networkPolicy: 'deny-all',
    env: {}
  };
  try {
    return await Sandbox.fork(opts);
  } catch (err) {
    const status = err?.response?.status ?? err?.status;
    if (status === 404 || /not found|snapshot/i.test(String(err?.message || ''))) {
      await ensureCppBaseSandbox();
      return await Sandbox.fork(opts);
    }
    throw err;
  }
}

function cleanupSandbox(sandbox) {
  const promise = sandbox.delete({ deleteOrphanSnapshots: true }).catch(() => {});
  if (process.env.VERCEL) {
    waitUntil(promise);
    return;
  }
  return promise;
}

async function runInSandbox({ mode, code, inputs = [], input = '' }) {
  const startedAt = performance.now();
  const sandbox = await forkIsolatedSandbox();
  try {
    const sourceFile = mode === 'cpp'
      ? { path: '/tmp/answer.cpp', content: Buffer.from(code, 'utf8') }
      : { path: '/tmp/example.py', content: Buffer.from(code, 'utf8') };

    const payload = mode === 'cpp' ? { mode: 'cpp', inputs } : { mode: 'python', input };

    await sandbox.writeFiles([
      sourceFile,
      { path: '/tmp/payload.json', content: Buffer.from(JSON.stringify(payload), 'utf8') },
      { path: '/tmp/runner.py', content: Buffer.from(SANDBOX_RUNNER_SCRIPT, 'utf8') }
    ]);

    const cmd = await sandbox.runCommand({
      cmd: 'python3',
      args: ['/tmp/runner.py'],
      timeoutMs: 25_000
    });

    const stdout = await cmd.stdout();
    const stderr = await cmd.stderr();
    const markerIdx = stdout.lastIndexOf(RESULT_MARKER);
    if (cmd.exitCode !== 0 || markerIdx === -1) {
      throw new Error(stderr.trim() || `Sandbox runner exited with code ${cmd.exitCode}.`);
    }

    const parsed = JSON.parse(stdout.slice(markerIdx + RESULT_MARKER.length).trim());
    metric('runner.execution', 1, { language: mode, runtime: 'sandbox', outcome: 'ok' });
    metric('runner.duration_ms', performance.now() - startedAt, { language: mode, runtime: 'sandbox' });
    return parsed;
  } catch (error) {
    metric('runner.execution', 1, { language: mode, runtime: 'sandbox', outcome: 'error' });
    metric('runner.duration_ms', performance.now() - startedAt, { language: mode, runtime: 'sandbox' });
    throw error;
  } finally {
    await cleanupSandbox(sandbox);
  }
}

function runLocalProcess(cmd, args, input = '', timeoutMs = 3000, options = {}) {
  return new Promise(resolveResult => {
    const child = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'], detached: true, ...options });
    let stdout = '', stderr = '', ended = false, tooMuch = false, timedOut = false;
    const finish = result => { if (!ended) { ended = true; clearTimeout(timer); resolveResult(result); } };
    const stop = () => { try { process.kill(-child.pid, 'SIGKILL'); } catch { child.kill('SIGKILL'); } };
    const timer = setTimeout(() => { timedOut = true; stop(); }, timeoutMs);
    child.stdout.on('data', chunk => { stdout += chunk; if (stdout.length > MAX_OUTPUT_BYTES) { tooMuch = true; stop(); } });
    child.stderr.on('data', chunk => { stderr += chunk; if (stderr.length > MAX_OUTPUT_BYTES) { tooMuch = true; stop(); } });
    child.on('error', error => finish({ ok: false, stdout, stderr: error.message }));
    child.on('close', code => finish({
      ok: code === 0 && !timedOut && !tooMuch,
      code,
      stdout: stdout.slice(0, MAX_OUTPUT_BYTES),
      stderr: stderr.slice(0, MAX_OUTPUT_BYTES),
      timedOut,
      tooMuch
    }));
    child.stdin.end(input);
  });
}

async function compileAndRunLocal(code, inputs) {
  const dir = await mkdtemp(join(tmpdir(), 'dsa-lab-'));
  try {
    const source = join(dir, 'answer.cpp'), binary = join(dir, 'answer');
    await writeFile(source, code);
    const compiler = process.env.DSA_CXX_BIN || '/usr/bin/clang++';
    const build = await runLocalProcess(compiler, ['-std=c++17', '-O0', '-Wall', source, '-o', binary], '', 8000);
    if (!build.ok) return { compiled: false, error: build.timedOut ? 'Compilation timed out.' : build.stderr || 'Compilation failed.' };
    const results = [];
    for (const input of inputs) results.push(await runLocalProcess(binary, [], input, 2000));
    return { compiled: true, results };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

async function runPythonLocal(code, input) {
  const dir = await mkdtemp(join(tmpdir(), 'dsa-lab-python-'));
  try {
    const source = join(dir, 'example.py');
    await writeFile(source, code);
    return await runLocalProcess(process.env.DSA_PYTHON_BIN || 'python3', ['-I', '-B', source], input, 2000, { cwd: dir });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export async function compileAndRun(code, inputs) {
  if (typeof code !== 'string' || !code.trim() || code.length > 12000) {
    throw new Error('Code must be 1–12,000 characters.');
  }
  if (isSandboxMode()) {
    return runInSandbox({ mode: 'cpp', code, inputs });
  }
  return compileAndRunLocal(code, inputs);
}

export async function runPython(code, input) {
  if (typeof code !== 'string' || !code.trim() || code.length > 12000) {
    throw new Error('Code must be 1–12,000 characters.');
  }
  if (typeof input !== 'string' || input.length > 4000) {
    throw new Error('Input must be at most 4,000 characters.');
  }
  if (isSandboxMode()) {
    return runInSandbox({ mode: 'python', code, input });
  }
  return runPythonLocal(code, input);
}
