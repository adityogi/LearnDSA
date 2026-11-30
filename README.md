# DSA Lab

A beginner-first, multi-page C++ and DSA learning site. The 12-week course has 36 short lessons (three 25-minute sessions per week), 15 graded C++ tasks, step-by-step traces, hints, a 12-question C++/OOP exam mock, timed coding sets, an improved local C++ playground, 28 DSA practice tasks, and account-based progress. The home page starts with one C++ lesson and tracks C++ lessons, quizzes, and coding tasks separately. See [LEARNING_PLAN.md](LEARNING_PLAN.md) for the staged learning path.

## Live site

[DSA Lab on Vercel](https://dsa-lab-tau.vercel.app/) serves the public website. The API stores accounts and progress in Neon Postgres; C++ and Python submissions run in separate, short-lived Vercel Sandbox instances. Git pushes to `main` trigger new production deployments. See [PUBLIC_LAUNCH.md](PUBLIC_LAUNCH.md) for the remaining account and operations work before inviting learners broadly.

## Run locally

Requires Node.js 22+, the macOS C++ compiler (`clang++`), and Python 3 for the optional Python examples. From this folder:

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:8766/>. `npm run check` verifies JavaScript syntax; `npm test` runs the local smoke suite.

The local server binds to `127.0.0.1`. Without cloud environment variables, accounts and progress live in local `data.sqlite`; local C++ and Python runners execute code on this computer. Do not expose `npm run dev` to the internet. The Vercel deployment uses Neon and isolated Sandbox runners. Code drafts and the color theme stay in the browser.

## Pages

- `/index.html` — learner dashboard
- `/course.html` — 12 C++ foundation lessons, topic-matched YouTube explanations, and a clear first LeetCode milestone after lesson 10
- `/dsa.html` — DSA from zero, a 30-problem linked practice ladder across Codeforces, CSES, and LeetCode, NeetCode introduction, and all 24 DSA lessons
- `/python.html` — optional 32-lesson Python path in four stages: basics, deeper OOP, data science for ML, and beginner web frameworks; with videos, checks, and saved progress
- `/lesson.html?id=1` — lesson, trace, task, and explained MCQ check
- `/practice.html` — 12 graded C++ problems with progressive hints
- `/mock.html` — first-year C++/OOP exam mock and later timed coding sets
- `/progress.html` — separate C++ lesson, quiz, coding, exam, and DSA progress with weak-topic review
- `/playground.html` — free-form local C++ practice
- `/resources.html` — guided local Study Library with all 143 ordered C++ examples, OOP notes, projects, and outside references
- `/account.html` — local account registration and sign-in

## Source map

The single local source entry point is [content/library/README.md](content/library/README.md). It contains the ordered C++ path, original examples, personal notes and exam material, projects, Coding Club checkout, CP roadmap, and archived earlier site. The website exposes a curated, read-only text view of the examples and notes. Books, exam PDFs, spreadsheets, binaries, and archived source Git metadata stay local and are excluded from the repository.

The original beginner lessons are checked against [LearnCpp](https://www.learncpp.com/) and the local `content/library/cpp/examples/` files. [LeetCode Programming Skills](https://leetcode.com/studyplan/programming-skills/) and [NeetCode 250](https://neetcode.io/practice/practice/neetcode250) are later practice paths. The [C++ and OOP crash course](https://adityogi.github.io/learn-cpp-oops/) informs exam revision. The local Coding Club materials are supporting references. Coding Club participation is not part of the course. Lessons and exercises here are original summaries and examples.

The optional Python page uses original beginner examples and points to the [official Python tutorial](https://docs.python.org/3/tutorial/) for more detail. Its data science sequence draws on [Shala 2020](https://shala2020.github.io/) while teaching Python OOP and basic maths first. NumPy, pandas, Matplotlib, and scikit-learn examples include local setup and official documentation links. Flask, FastAPI, and Django lessons start with HTTP and one small route. Package and framework examples run in a separate virtual environment or project; the site's local Python runner executes the standalone examples only. Curated videos link to the relevant C++ and Python lessons and open on YouTube.

## Practice method

Each DSA lesson explains the clue, a simple method, the invariant or recurrence that improves it, complexity, and edge cases. Practice pages ask for a hand-trace and a brute-force idea before coding. The linked ladder recommends outside problems after their prerequisite lesson; learners can record an attempt or a self-reported solve, add a reflection, and revisit solved problems after 2, 7, 21, and 60 days. Outside submissions are never shown as locally verified tasks. The C++ track includes runnable examples for every foundation lesson, a four-example OOP deep dive, and additional OOP tasks. The playground provides templates, line numbers, indentation keys, local draft saving, file open/download, and a keyboard run shortcut.

Local reference files such as course PDFs and the Coding Club checkout are kept in this workspace. The Git repository includes the website and its runnable source examples; the local-only reference archive is excluded.
