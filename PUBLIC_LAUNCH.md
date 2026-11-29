# Public launch path

The learner chose a public site with individual accounts and a dedicated isolated C++ runner. The current site is a working local preview. Its Node process serves the UI, stores account progress in SQLite, and runs C++ on the same local machine; it must stay bound to loopback.

Before opening access to everyone:

1. Deploy the website and progress API behind HTTPS with a production identity provider, verified email or social sign-in, and a managed database. Migrate the existing `users`/`progress` model without exposing local `data.sqlite`.
2. Put compilation and execution in a separate runner service. Each submission needs its own short-lived container or microVM, a read-only base image, an empty writable scratch area, no network egress, an unprivileged user, CPU/memory/process/output limits, and a hard timeout. The web service sends only source, stdin, and trusted test IDs; the runner returns compiler output and test results. No user password, session cookie, database credential, or host filesystem is passed to the runner.
3. Keep hidden test inputs and expected outputs on the server. Limit submission size and frequency, clean up every job, and monitor runner capacity and failures.
4. Add account recovery, abuse controls, privacy text for submitted code, deployment backups, and end-to-end browser checks before inviting users.

This is a deployment boundary, not an instruction to expose the local `npm run dev` server. No public runner or hosting provider is configured in this workspace yet.
