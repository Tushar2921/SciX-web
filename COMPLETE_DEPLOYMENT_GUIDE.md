# SciX Solutions: start, deploy, and maintain the site

This is the working handoff for the SciX Solutions website. It is written for someone who has not deployed a website before. Keep it in the project folder and update the account links, site URL, and setup checkboxes as you go.

**Provider plan details checked December 1, 2026.** Free plans can change. Netlify pauses projects at its monthly credit hard limit. Neon suspends database compute if its monthly allowance is used. Check each account's Usage page regularly.

## What is in this project

- The **frontend** is the pages visitors see: home, services, about, contact, and booking.
- The **backend** is part of the same Next.js application. It handles registration, login, bookings, inquiries, admin pages, and `/api/...` requests.
- **PostgreSQL** stores users, bookings, inquiries, and site settings. Neon hosts it.
- **Netlify** runs the whole Next.js application and publishes the public website. You do not deploy a separate backend server.
- GitHub stores the code. Netlify watches GitHub and deploys changes you publish.
- Resend sends email, Cloudflare Turnstile helps block automated form submissions, and Upstash Redis provides shared rate limiting.

## Free services to create

Create every account with an email address you control. Do not send passwords, database URLs, or API keys in chat.

| Service | What it does | Current free plan detail |
| --- | --- | --- |
| [GitHub](https://github.com/) | Private code backup and change history | Keep this repository private. |
| [Netlify](https://app.netlify.com/) | Hosts the complete Next.js site | Free plan permits commercial use and includes 300 monthly credits; the site can pause at the hard limit. |
| [Neon](https://console.neon.tech/) | PostgreSQL database | Free plan has 1 GB per project and 100 compute-hours per month; usage limits can suspend database compute. |
| [Cloudflare Turnstile](https://dash.cloudflare.com/) | Bot check on forms and registration | Free plan supports production sites. |
| [Upstash Redis](https://console.upstash.com/) | Shared rate limits for API forms | Free plan includes 500,000 commands per month. Without it, this app's shared rate limiting is off. |
| [Resend](https://resend.com/) | Booking and inquiry email | Free plan includes 3,000 emails/month, with a 100/day limit. Sending from your own address requires a verified domain. |

Netlify gives the site a free `*.netlify.app` address. You only need to pay if you want to buy a custom domain. Never enable a paid plan, a card, or automatic top-ups unless you have chosen to spend money.

Provider references: [Netlify Free plan and commercial use](https://www.netlify.com/platform/), [Netlify plan limits](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [Neon pricing and free limits](https://neon.com/pricing), [Cloudflare Turnstile plans](https://developers.cloudflare.com/turnstile/plans/), [Upstash Redis pricing](https://upstash.com/pricing/redis), [Resend pricing](https://resend.com/pricing), [Netlify Next.js support](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/).

## Part 1: open the site on your computer

This workspace already has Node.js, npm, and the project packages installed. The development site is running at **http://localhost:3000** in this session. It will stop when its terminal process is stopped or the computer shuts down.

To start it yourself later:

1. Open **VS Code** and choose **File → Open Folder**.
2. Open `C:\Users\tusha\Desktop\SciX web`.
3. Open **Terminal → New Terminal**. The terminal should be in that folder; it contains `package.json`.
4. Run:

   ```powershell
   npm run dev
   ```

5. Open **http://localhost:3000** in your browser.
6. To stop the local site, click the terminal and press **Ctrl+C**.

The local home page can run without a database, but sign-in, saved inquiries, bookings, and admin pages need the environment and database setup in Parts 3–5.

### Before collecting real visitor information

The site currently links to `/privacy` and `/terms`, but those pages are not present yet. Add and review appropriate privacy and terms content for the business's location and the visitors it serves before promoting the site or collecting real names, email addresses, and booking details. The project owner needs to supply or approve that wording; this guide does not invent legal terms.

## Part 2: keep the code in your own GitHub account

The project currently has a local Git repository, but it has **no saved commits, no GitHub remote, and no configured Git author**. Publish it to a private repository so it is backed up and connected to Netlify.

### Beginner route: GitHub Desktop

1. Install [GitHub Desktop](https://desktop.github.com/) and sign in to your GitHub account.
2. Choose **File → Add Local Repository**.
3. Select `C:\Users\tusha\Desktop\SciX web`.
4. Review the changed-file list. `.env` files and `node_modules` should not appear.
5. In the **Summary** box, enter `Prepare SciX website for deployment`, then choose **Commit to main**.
6. Choose **Publish repository**.
7. Name it `scix-solutions-website`, leave **Keep this code private** selected, and publish it to your own account.
8. Open the repository on GitHub and confirm it says **Private**.

Never commit `.env`, `.env.local`, database URLs, generated passwords, or API keys. `.gitignore` already excludes the local environment files.

## Part 3: make one Neon project with two branches

Use one branch for local development and one for the live site. That way experiments with AI do not write test data into the live website.

1. Sign in to [Neon Console](https://console.neon.tech/) and choose **Create project**.
2. Name it `scix-solutions`; choose the region nearest the expected visitors and the app host.
3. Use the default database and branch for production. Save the project in your Neon account.
4. Create a second branch called `development` from the project. Use that branch for local work.
5. For each branch, open **Connect** and copy both connection strings:
   - **Pooled** connection string, whose host includes `-pooler`. The app uses this as `DATABASE_URL`.
   - **Direct** connection string, without `-pooler`. Prisma uses this as `DIRECT_URL` for database setup commands.
6. Store the two production strings and two development strings in a password manager. Treat them as passwords.

Neon can scale to zero while idle. That saves compute, but the first database request after a quiet period can take a little longer. If the free compute or network limit is exhausted, database-backed features may pause until the allowance resets.

## Part 4: configure the local project safely

1. In VS Code, open a terminal at the project folder.
2. Make your private local environment file only if one does not already exist:

   ```powershell
   if (!(Test-Path .env)) { Copy-Item .env.example .env }
   ```

3. Open `.env` in VS Code. Replace any example values. Never put real secrets in `.env.example`. This workspace already has a private `.env` file; keep it and do not paste it into chat or publish it. Confirm that its database URLs point to your **development PostgreSQL branch** before running database commands.
4. Set these values for the **development branch** first:

   ```env
   DATABASE_URL="paste the development pooled Neon URL here"
   DIRECT_URL="paste the development direct Neon URL here"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="a fresh random value"
   INITIAL_ADMIN_EMAIL="an email address you control"
   INITIAL_ADMIN_PASSWORD="a unique password at least 16 characters long"
   ```

5. Generate a local `NEXTAUTH_SECRET` with:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

   Copy the result into `.env`. Generate a **different** secret for Netlify later.

6. Apply the schema to the development database and create a development admin:

   ```powershell
   npm run db:push
   npm run db:seed
   ```

   Use a unique long password for `INITIAL_ADMIN_PASSWORD`. The old sample admin and demo passwords have been removed. Run the seed once when you create an empty database; do not use it as a routine deployment command.

7. Start or refresh the local site with `npm run dev`. Sign in at `http://localhost:3000/login` using the admin email and password you set. The admin pages are under `/admin`; ordinary client pages are under `/portal`.

If an action needs to change the production database, first back it up and make the change against `development`. Do not use sample or test bookings in production.

## Part 5: prepare the production database

Initialize the production database once, before the first deployment:

1. Keep your development values in `.env` for local work.
2. Open a terminal. Temporarily set the production connection values for this terminal session (replace the examples with the Neon production URLs):

   ```powershell
   $env:DATABASE_URL = "paste production pooled URL here"
   $env:DIRECT_URL = "paste production direct URL here"
   ```

3. Apply the database structure:

   ```powershell
   npm run db:push
   ```

4. Create the first production admin in `.env` by setting `INITIAL_ADMIN_EMAIL` and a unique, long `INITIAL_ADMIN_PASSWORD` that only you know. Then run:

   ```powershell
   npm run db:seed
   ```

5. Close that terminal after the seed finishes. Open a fresh terminal for local development so the production URLs are no longer set there.
6. In your password manager, note that the production admin is ready. Do not store the password in this guide.

The seed creates the first admin, site settings, and sample weekday availability for the next 30 days. Review the availability in the admin area before accepting real bookings.

## Part 6: add free protection and email services

These services are optional to compile the code, but add them before inviting real visitors. Put their credentials in `.env` locally and in Netlify's environment-variable screen for production.

### Cloudflare Turnstile

1. In Cloudflare, open **Turnstile** and add a widget.
2. Add both `localhost` and your final `your-site.netlify.app` hostname.
3. Copy the **Site key** to `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and the **Secret key** to `TURNSTILE_SECRET_KEY`.
4. The site key is public; the secret key is private. Never use the secret in a `NEXT_PUBLIC_` variable.

If the secret is configured, the server rejects form and registration submissions without a valid Turnstile token. Add the public site key before building so the widget can appear in the site.

### Upstash Redis

1. In Upstash, create a Redis database on its **Free** plan.
2. Open **REST API** and copy its URL and token into `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
3. Without both values, the current app skips shared rate limiting. Keep the credentials private.

### Resend email

1. Create a Resend account and an API key.
2. Add a sending domain you own in Resend and complete the DNS verification steps it shows. A custom sending domain requires that you already own a domain.
3. Set `RESEND_API_KEY` to the API key, `EMAIL_FROM` to an address on the verified domain, and `ADMIN_NOTIFICATION_EMAIL` to the inbox where you want inquiry and booking alerts.
4. Do not use an unverified `scixsolutions.com` sender unless you own and verify that domain. Without Resend configuration, records can still be saved, but mail is skipped. Resend's shared test sender is restricted and is not a production substitute for verifying your own domain.

## Part 7: publish the site on Netlify

Netlify's current Free plan permits commercial projects, supports full Next.js features, and has a 300-credit monthly hard limit. If the limit is reached the site may pause until credits reset. Check the [Netlify usage page](https://app.netlify.com/).

1. Sign in to [Netlify](https://app.netlify.com/) with your own account.
2. Choose **Add new project → Import an existing project → GitHub**.
3. Authorize Netlify to access the private `scix-solutions-website` repository, then select it and the `main` branch.
4. Let Netlify detect Next.js. If it asks for settings, use:
   - Build command: `npm run build`
   - Base directory: leave blank (project root)
   - Publish directory: keep Netlify's detected Next.js setting; do not change it to `public`.
   - Node.js: set `NODE_VERSION` to `20` in the site's environment variables if Netlify does not choose a supported Node version automatically.
5. Finish creating the site. If the first build starts before secrets have been added, it may fail; that is expected. Add the variables below, then retry the deploy.
6. Open **Project configuration → Environment variables** (labels may appear as **Site configuration → Environment variables**) and add each value for the **Production** context:

   | Variable | What to enter |
   | --- | --- |
   | `DATABASE_URL` | Neon **production pooled** URL |
   | `DIRECT_URL` | Neon **production direct** URL |
   | `NEXTAUTH_URL` | Exact public URL Netlify assigned, for example `https://your-name.netlify.app` |
   | `NEXTAUTH_SECRET` | A fresh random value from the command above; do not reuse the local one |
   | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key |
   | `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key |
   | `UPSTASH_REDIS_REST_URL` | Upstash REST URL |
   | `UPSTASH_REDIS_REST_TOKEN` | Upstash token |
   | `RESEND_API_KEY` | Resend API key |
   | `EMAIL_FROM` | Address on the verified sending domain |
   | `ADMIN_NOTIFICATION_EMAIL` | Inbox you control for website notifications |

   Do **not** add `INITIAL_ADMIN_PASSWORD` or `INITIAL_ADMIN_EMAIL` to Netlify. They are only needed when you deliberately seed a database.

7. Open **Deploys**, then choose **Retry deploy** or **Trigger deploy**. The successful production deployment displays a `*.netlify.app` URL.
8. Check that `NEXTAUTH_URL` exactly matches that URL. If you change it, save and redeploy.
9. In Cloudflare Turnstile, confirm the Netlify hostname is listed. Since `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is embedded at build time, changing it requires a new deploy.
10. In Netlify's environment variables, set `development` connection strings for the **Deploy Preview** context if you use previews. Keep production database URLs in the Production context only.

Netlify's current Next.js adapter supports App Router pages, route handlers, middleware, and server-rendered features used in this project. It deploys both the website and backend from the same GitHub repository.

## Part 8: your first live-site check

Open your `*.netlify.app` address and check:

- [ ] Home, About, Services, Contact, and Book Demo pages load.
- [ ] `/login` accepts the first admin account; `/admin` opens after login.
- [ ] `/admin/bookings` and `/admin/inquiries` load.
- [ ] Turnstile is visible on the public forms and registration.
- [ ] A test inquiry submitted with your own email appears in **Admin → Inquiries**.
- [ ] A test booking appears in **Admin → Bookings**. Confirm the date, time, name, and email are correct.
- [ ] Resend sends to the verified recipient and your `ADMIN_NOTIFICATION_EMAIL` inbox.
- [ ] Sign out, then confirm `/admin` redirects you to login.
- [ ] Delete your test inquiry/booking or clearly mark it as a test.

If one of the server pages fails, open Netlify **Deploys → latest deploy → Deploy log**. For a runtime problem, open the site's **Functions** or **Runtime logs** view. Never paste logs that contain secret values into a public issue.

## Where you manage things later

| Need | Open this |
| --- | --- |
| Edit the website's source code | The project folder in VS Code, or your private GitHub repository |
| See what changed and restore earlier code | GitHub → `scix-solutions-website` → **Commits** |
| See the public site and deployments | Netlify → your project → **Deploys** |
| Check booking/inquiry records and manage them | Your website at `/admin` after signing in |
| Inspect or back up database data | Neon Console → your project → production branch |
| Rotate private keys | Provider dashboard, then update Netlify **Environment variables** and redeploy |
| Manage spam protection | Cloudflare Dashboard → Turnstile |
| Check email delivery | Resend → Emails and Domains |
| Check rate-limit usage | Upstash Console → your Redis database |

Keep ownership of each account. If you later work with another person, invite their own account from the provider rather than sharing your login or API keys. Keep the public repository private and your `.env` file on your computer only.

## Make future updates with Copilot or another AI

You can ask for small changes in plain English, then review them before they reach visitors.

1. In VS Code, open the project folder and start the local site with `npm run dev`.
2. Use GitHub Desktop to create a new branch such as `change-homepage-text`. A branch is a safe copy for editing.
3. Ask Copilot (or another coding assistant) for one specific change. Include a location hint, for example: “Update the headline on the home page. Keep the current layout and colors.”
4. Review the proposed files. Do not accept changes that remove authentication, expose `.env`, weaken access controls, or change database tables without explaining the impact.
5. View the change at `http://localhost:3000`.
6. Save a commit in GitHub Desktop and publish the branch to GitHub.
7. Open a Pull Request on GitHub. Netlify will create a preview link from the branch; review it before merging.
8. Merge the Pull Request into `main`. Netlify automatically deploys the approved change to the live site.
9. If a deployment looks wrong, use Netlify's deploy history to publish the previous successful deploy, then fix the code in a new branch.

Useful locations in the code:

- Home-page sections: `src/components/home/`
- Main pages: `src/app/`
- Public forms: `src/components/booking/`
- Admin and client dashboards: `src/components/admin/` and `src/components/portal/`
- Backend API routes: `src/app/api/`
- Database tables and fields: `prisma/schema.prisma`
- Authentication and database connections: `src/lib/auth.ts` and `src/lib/prisma.ts`
- Private local settings: `.env` (never send or commit this file)

For a visual or text change, Copilot can usually work in a branch. For a database-structure change, ask for an explanation first, change the development database, review data-loss warnings, and create a backup before touching production.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| `npm run dev` cannot find a package | Make sure the terminal is in `C:\Users\tusha\Desktop\SciX web`; run `npm install`. |
| Prisma says an environment variable is missing | Confirm `.env` exists, has no placeholder URL, and contains both `DATABASE_URL` and `DIRECT_URL`. |
| Prisma cannot reach the database | Re-copy the correct pooled and direct Neon URLs for the same branch; check password encoding and Neon branch status. |
| Login fails for the seeded admin | Confirm the seed completed against the database URL used by the site, then use the exact `INITIAL_ADMIN_EMAIL` and password from setup. |
| Turnstile does not appear | Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, allow `localhost` or the live hostname in Cloudflare, then restart locally or redeploy. |
| Form submission says verification failed | Confirm the paired `TURNSTILE_SECRET_KEY` is set in that environment. The site and secret keys must come from the same Cloudflare widget. |
| Forms save but no email arrives | Verify the Resend sender domain, `EMAIL_FROM`, `RESEND_API_KEY`, and `ADMIN_NOTIFICATION_EMAIL`; check Resend's Emails page. |
| Netlify build fails | Confirm all build-time variables are present, especially both Neon URLs and the NextAuth variables; read the deploy log from the top. |
| Admin pages send you back to login | Confirm the account has role `ADMIN` in the correct database and that the live `NEXTAUTH_URL` is exact. |

## Current project handoff

- Local project path: `C:\Users\tusha\Desktop\SciX web`
- Local preview: `http://localhost:3000`
- A local `.env` file exists and is ignored by Git. Prisma reports that `DIRECT_URL` is missing. Do not run database setup commands until you have filled in both development-branch PostgreSQL URLs; never paste the file or its values into chat.
- Verification: `npx tsc --noEmit` passed and `npm run build` succeeded using temporary placeholder database URLs. The build did not contact a database, so real database connectivity and the Netlify-hosted build still need to be confirmed after setup.
- Git: local `main` branch exists, but no commits, GitHub repository, or remote has been created yet.
- Hosting/database: no Netlify site or Neon database has been connected yet.
- Next required step for the owner: use accounts you control to publish the private GitHub repository, create the Neon database, and connect Netlify as described in Parts 2–7. The public deployment is not live yet.
