# Public launch status

DSA Lab is deployed at [dsa-lab-tau.vercel.app](https://dsa-lab-tau.vercel.app/) from `adityogi/LearnDSA` on Vercel. The project is `adityogis-projects/dsa-lab`. Production uses HTTPS, Neon Postgres for accounts and progress, and Vercel Sandbox for isolated C++ and Python execution. Local `npm run dev` remains bound to loopback and uses local SQLite and compilers unless cloud environment variables are configured.

## Before inviting learners broadly

1. Add verified email or social sign-in, account recovery, and clear privacy text for account data and submitted code. The current registration is a custom email/password flow without email verification or recovery.
2. Review rate limits, runner quotas and cost alerts, hidden tests, backups, and operational monitoring. Keep database and Sandbox credentials only in Vercel environment variables; do not commit `.env.local` or local `data.sqlite`.
3. Test account creation, sign-in, progress, code execution, and deletion on the production domain after each material backend change. Keep the local smoke suite passing before pushing to `main`.

Git pushes to `main` trigger Vercel production deployments. The live deployment and Git history should be kept in sync. Preview deployments may require Vercel sign-in; the production URL is publicly accessible.
