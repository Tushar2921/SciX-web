# SciX launch checklist

For detailed click-by-click steps, use [COMPLETE_DEPLOYMENT_GUIDE.md](./COMPLETE_DEPLOYMENT_GUIDE.md). Keep this checklist as the short progress record.

## Accounts and ownership

- [ ] GitHub account belongs to the site owner.
- [ ] Private `scix-solutions-website` repository published.
- [ ] Netlify Free account belongs to the site owner; no paid plan or automatic top-ups enabled.
- [ ] Neon Free project has separate `development` and `production` branches.
- [ ] Resend, Upstash, and Cloudflare accounts are owned by the site owner.
- [ ] Account recovery details saved in a password manager.

## Local setup

- [ ] `.env` exists locally and is not committed.
- [ ] `.env` points to the development PostgreSQL branch (never production while testing).
- [ ] Development `DATABASE_URL` pooled and `DIRECT_URL` direct Neon URLs set.
- [ ] Unique development `INITIAL_ADMIN_EMAIL` and 16+ character `INITIAL_ADMIN_PASSWORD` set.
- [ ] `npm run db:push` completed on development branch.
- [ ] `npm run db:seed` completed on development branch.
- [ ] `npm run dev` opens at `http://localhost:3000`.

## Production setup

- [ ] Production database schema applied once with `npm run db:push`.
- [ ] First production admin created once with `npm run db:seed`.
- [ ] Production credentials are unique, private, and not committed.
- [ ] Netlify connected to GitHub `main` branch with Next.js auto-detected.
- [ ] Production Netlify variables set: `DATABASE_URL`, `DIRECT_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`.
- [ ] Turnstile variables set: `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
- [ ] Rate-limit variables set: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
- [ ] Email variables set after verifying sender domain: `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL`.
- [ ] Netlify deploy completed and public URL saved here: `____________________________________________`

## Live-site checks

- [ ] Privacy and terms pages have been supplied/reviewed and the footer links no longer lead to missing pages.
- [ ] Home, About, Services, Contact, and Book Demo pages load.
- [ ] Admin login works and `/admin` pages load.
- [ ] Turnstile appears on forms and registration.
- [ ] Test inquiry appears under Admin → Inquiries with the submitted name and email.
- [ ] Test booking appears under Admin → Bookings with the submitted details.
- [ ] Resend notification reaches the configured inbox.
- [ ] `/admin` requires sign-in.
- [ ] Test records removed or marked as tests.

## Access notes

| Item | Owner's note |
| --- | --- |
| Netlify site URL | |
| GitHub repository URL | |
| Netlify project name | |
| Neon project name | |
| Development branch | `development` |
| Production branch | `main` |
| Resend sender domain | |
| Admin email | |

Do not write passwords, API keys, database URLs, or `NEXTAUTH_SECRET` values in this checklist.
