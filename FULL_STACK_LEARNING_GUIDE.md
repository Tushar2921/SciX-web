# SciX Solutions: Full-Stack Project and Learning Guide

This guide explains how the SciX Solutions website was connected from its public interface to its database, email service, login system, and live hosting. It is written for a beginner trainee. Read it alongside the project in VS Code.

> **Security:** Never put real passwords, database URLs, app passwords, or API keys in this document, source code, screenshots, chat, or Git. Put them in local ignored environment files or the hosting provider’s secret settings. A previous deployment scan found database and Gmail credentials in Git-tracked files. Those files were removed from the current Git version and ignore rules were added, but this does not erase earlier Git history. Rotate any credentials that were exposed when possible, and do not disable Netlify’s secret scan.

## 1. What we built

SciX is a full-stack web application. It has a public company website, booking and inquiry forms, client portal pages, an admin dashboard, authentication, database persistence, and email notifications. The same Next.js application provides both the pages users see and server-side API endpoints that handle data.

### Stack at a glance

| Area | Technology | What it does here |
|---|---|---|
| Language | TypeScript | Adds types to JavaScript so common mistakes can be caught during development and builds. |
| UI library | React 18 | Builds the page interface from reusable components. |
| Full-stack framework | Next.js 14 App Router | Routes pages and API handlers, renders pages, and creates the production build. |
| Styling | Tailwind CSS 3 | Provides utility classes for layout, spacing, color, and responsive design. |
| UI building blocks | Radix UI, Lucide, custom components | Accessible controls, icons, dialogs, selects, tabs, and other interface pieces. |
| Forms and validation | React Hook Form, Zod | Manages interactive form state and validates input on the server. |
| Server runtime | Node.js | Runs Next.js and the server-side JavaScript/TypeScript code. |
| Database | PostgreSQL on Neon | Stores users, bookings, inquiries, settings, time slots, and audit records. |
| Database toolkit | Prisma 5 | Defines the schema, generates a typed client, and reads/writes PostgreSQL records. |
| Login | NextAuth v4 Credentials provider | Signs users in and maintains the application session. |
| Password protection | bcryptjs | Hashes passwords before they are stored and compares hashes during login. |
| Email | Nodemailer over Gmail SMTP | Sends booking/inquiry messages using Gmail App Password authentication. |
| Bot verification | Cloudflare Turnstile | Adds a human-verification challenge to public forms. |
| Hosting/build | Netlify + its Next.js runtime | Builds the GitHub project and serves pages, API routes, and functions. |
| Source control | Git + GitHub | Tracks code changes and provides the source Netlify deploys. |
| Editor | Visual Studio Code | The workspace for editing files, using terminal commands, and reviewing Git changes. |

The project also includes Upstash Redis packages for rate limiting/analytics-related code. A placeholder Upstash URL produced `ENOTFOUND`; a placeholder is not a service connection. Do not add Redis credentials unless you create/configure that service. Review the rate-limit code and deployment logs if you later make Redis-backed limits a production requirement.

## 2. The big picture

```mermaid
flowchart LR
  V[Visitor's browser] -->|HTTPS page request| N[Netlify hosting]
  N -->|Next.js page| R[React UI]
  R -->|HTTPS form/API request| A[Next.js API route on Node.js]
  A -->|Validate and authorize| P[Prisma Client]
  P -->|PostgreSQL connection| D[(Neon PostgreSQL)]
  A -->|SMTP over TLS| G[Gmail SMTP]
  G --> I[Admin or client inbox]
  R -->|Challenge token| C[Cloudflare Turnstile]
  A -->|Verify secret-side challenge| C
  H[GitHub repository] -->|source revision| N
  S[Netlify secret settings] -->|runtime/build environment variables| N
```

In simple terms: React displays a form. The browser sends the form data to a Next.js API route. The route validates it, writes a record through Prisma to Neon, then asks Nodemailer to send emails through Gmail. Netlify runs the same server-side code for the live site, using secrets stored in Netlify rather than the developer's computer.

## 3. Front end and back end in this application

### Front end

The front end is what a visitor sees and interacts with in the browser: navigation, service pages, buttons, booking forms, inquiry forms, login screens, admin tables, loading states, and success/error messages.

In this project, the front end is mainly React components under `src/components` and pages under `src/app`. Examples include:

- `src/app/page.tsx`: home page composition.
- `src/app/contact/page.tsx`: contact page.
- `src/app/book-demo/page.tsx`: consultation booking page.
- `src/components/booking`: public booking and inquiry form controls.
- `src/components/admin`: admin dashboard interface.
- `src/components/portal`: client portal interface.

React state handles temporary browser details such as typed field values and whether the submit button is busy. That temporary state is not permanent storage. A successful submission requires the API and database to accept the data.

### Back end

The back end is the trusted server-side part. It receives requests, checks the user and data, talks to the database, sends email, and returns a response. In this project, Next.js API Route Handlers are the back end, so we did not create a separate Express server.

Examples:

- `src/app/api/public-bookings/route.ts`: public booking creation.
- `src/app/api/public-inquiries/route.ts`: public inquiry creation.
- `src/app/api/auth/[...nextauth]/route.ts`: NextAuth sign-in/session endpoints.
- `src/app/api/admin`: admin-only data operations.
- `src/lib/auth.ts`: authentication configuration.
- `src/lib/prisma.ts`: shared database client.
- `src/lib/email.ts`: email transport and message templates.

**API** means a defined way for parts of a program to communicate. An API route is a server URL such as `/api/public-bookings`. The browser sends JSON to it; the server returns JSON and an HTTP status, such as `201` for created, `400` for invalid input, `429` for too many requests, or `500` for an unexpected server failure.

## 4. How the main user flows work

### A. Public booking

1. A visitor opens `/book-demo` and fills in name, email, preferred date, service, and project notes.
2. The React form collects those values and gets the Cloudflare Turnstile challenge result where configured.
3. The browser sends a `POST` request with JSON to `/api/public-bookings`.
4. The API applies rate limiting and checks the request against a Zod schema. Invalid values get a `400`; excessive attempts get a `429`.
5. It creates/finds the shared public-booking user and writes a `Booking` record with `PENDING` status through Prisma.
6. The route asks the email helper to send an admin notification and a confirmation to the client email.
7. It records an `AuditLog` event and returns a `201` response. The front end then shows success or failure.
8. An admin signs in and manages the request in the admin bookings page. Status changes can trigger client updates based on the mail helper/API logic.

Public form submissions have contact details stored on the booking/inquiry record. They are not automatically equivalent to a registered client account. Registered users use the account and portal flows.

### B. Public inquiry

The inquiry path is similar: `/contact` sends a `POST` request to `/api/public-inquiries`; the route validates type, subject, message, and contact details; Prisma writes an `Inquiry`; then the route requests admin and client emails and records an audit event. The admin can review and change its status. Keep email wording and real customer data private.

### C. Login and admin authorization

1. A user enters email and password on `/login`.
2. NextAuth sends the credentials to the server-side `authorize` function in `src/lib/auth.ts`.
3. Zod checks the credential shape, Prisma fetches the user by unique email, and bcrypt compares the entered password with `passwordHash`.
4. If correct, NextAuth creates a signed session token (configured as JWT) and returns a session to the browser.
5. The middleware checks protected page paths. `/admin` requires a session with role `ADMIN`; `/portal` requires a signed-in user. An ordinary `USER` is redirected away from admin pages.
6. API handlers also need server-side authorization checks. Hiding a button or link in React is not security: a user can call an API directly.

Passwords should never be stored as plain text. The seed script hashes the initial admin password with bcrypt (12 rounds); only the hash belongs in the database. An admin should be created through a controlled seed/admin-user process, not by putting a default password in front-end source.

### D. Email delivery

`src/lib/email.ts` creates a Nodemailer transporter. With the Gmail provider it connects to `smtp.gmail.com` using TLS on port 465 and authenticates with `GMAIL_USER` plus `GMAIL_APP_PASSWORD`. An App Password is a limited credential for this mail connection; it is not the normal Gmail login password. The server sends mail to the admin inbox and the client address based on the route's code.

Sending email is separate from saving the booking: the database write can succeed even if an email provider fails. Check both the response in the UI and the Netlify function logs/mailbox. For a real business domain later, use a verified sender domain and a transactional mail service or a domain-based mailbox; Gmail SMTP is useful for learning/testing but has account limits and is not an ideal bulk-mail system.

### E. Database and Prisma

`prisma/schema.prisma` describes the PostgreSQL data model. The important models include `User`, `Booking`, `Inquiry`, `InquiryReply`, `TimeSlot`, `AuditLog`, and `Settings`. Relations connect records, for example a `User` may have bookings and inquiries. Unique constraints prevent duplicate user email addresses. Enums constrain role values.

Prisma's generated Client gives application code typed operations such as `prisma.booking.create(...)` instead of manually assembling SQL strings. Prisma still sends SQL to PostgreSQL under the hood.

- `DATABASE_URL`: pooled PostgreSQL URL for application/runtime traffic; the pooler reuses a smaller set of database connections.
- `DIRECT_URL`: direct connection URL, used by Prisma for schema-management commands where direct access is appropriate.
- `prisma generate`: creates Prisma Client based on the schema.
- `npm run db:push`: applies the current schema to the development database. It is convenient for this learning project, but production teams commonly use reviewed migrations (`prisma migrate`) to preserve a deliberate history of schema changes.
- `npm run db:seed`: runs `prisma/seed.ts` against the local/development configuration. Seed creates an initial admin, default settings, and sample time slots. The seed requires explicit admin environment values and hashes the password.
- `npm run db:push:production` and `npm run db:seed:production`: the helper loads production database values from the ignored local `.env.production.db` file for one-off production administration. Do not commit that file.

The project has separate Neon branches for development and production in the setup. A database branch is an isolated copy/environment for schema/data work. Keep test data and experiments on development; production stores live records. Before changing production data/schema, confirm the connection target. Never run a destructive reset against production.

### F. Turnstile and Cloudflare

Cloudflare Turnstile is a CAPTCHA-like anti-automation service. The browser receives a **site key** (public identifier) and displays the widget. On submit, the client provides a short-lived challenge token. The server verifies that token with Cloudflare using the **secret key**. The secret key must exist only server-side in environment settings. A key configured for the wrong hostname or a test-only key can show `Invalid sitekey` even if the form itself is filled correctly.

The live hostname is `scix-web.netlify.app`; the Turnstile widget must allow that hostname. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is public by Next.js naming convention and may be included in browser assets. `TURNSTILE_SECRET_KEY` is private and must not start with `NEXT_PUBLIC_`.

`next.config.js` also sets security headers, including a Content Security Policy which allows Cloudflare's challenge scripts/frames. A Content Security Policy is a browser rule that limits where scripts, frames, fonts, and connections can load from. If adding a third-party service later, its required domain may need a narrowly scoped CSP update.

## 5. Development, staging, and production

- **Development** is your local machine and usually the Neon development branch. You can experiment and use test submissions. Start it in VS Code’s terminal with `npm run dev`; the local URL is normally `http://localhost:3000`.
- **Production** is the live site and production Neon branch. Real visitors and records may be involved. Be cautious with changes and data.
- **Build** is the process that compiles TypeScript/React/Next.js into optimized output for hosting. Netlify ran `npm run build` and reported successful compilation, type-checking, static page generation, and function packaging before its later secret scan failure.
- **Deploy** publishes a specific Git revision to Netlify. A deploy can build successfully and still be blocked by a later security scan.
- **Environment variables** are configuration values supplied outside source code. Public values may be exposed to the browser only when intended; secrets must stay server-side. `.env` is for local use. Netlify does not automatically read files from your computer; production values must be entered in the site's own secret settings.
- **Git branch** is a named line of code history. Netlify built `main` in the log. A typical workflow is work on a development branch, review, merge into the production branch, then deploy.

Use separate connection strings and secrets for development and production where possible. Do not copy a production URL into local experiments just because it works.

## 6. How deployment works on this project

1. You edit files in VS Code.
2. Git records the changes in a commit. GitHub hosts the repository.
3. Netlify watches the configured branch (`main` in the build log) and starts a build after changes are pushed.
4. Netlify installs dependencies from `package-lock.json`. The `postinstall` script runs `prisma generate`.
5. Netlify runs `npm run build`, which calls `next build`.
6. The Netlify Next.js Runtime packages server-rendered routes and API handlers into hosting functions/edge components as appropriate.
7. At runtime, server code reads production environment variables configured under this app's **Keys and secrets / Environment variables** settings.
8. The live API functions connect to production Neon and email/Turnstile services.

The build log showed Node.js `v24.23.0` on Netlify, while the developer computer reported Node.js `v26.13.0`. A small version difference is not automatically the cause of a failure, but teams usually pin a supported Node version to make local and hosted behavior more consistent.

## 7. Environment variables: what belongs where

Examples of names (not values):

| Variable | Purpose | Secret? |
|---|---|---|
| `DATABASE_URL` | Pooled database connection | Yes |
| `DIRECT_URL` | Direct database connection for Prisma tooling | Yes |
| `NEXTAUTH_URL` | Canonical public website URL, e.g. `https://scix-web.netlify.app` | Usually not secret |
| `NEXTAUTH_SECRET` | Signs/protects NextAuth tokens | Yes |
| `EMAIL_PROVIDER` | Selects the mail transport, e.g. `gmail` | No |
| `GMAIL_USER` | SMTP account identity | Treat as private configuration |
| `GMAIL_APP_PASSWORD` | SMTP credential | Yes |
| `EMAIL_FROM` | Sender address displayed in mail | No, but must be allowed by provider |
| `ADMIN_NOTIFICATION_EMAIL` | Inbox for admin alerts | Private contact configuration |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Browser-side Turnstile widget identifier | Public by design |
| `TURNSTILE_SECRET_KEY` | Server verifies Turnstile token | Yes |
| `INITIAL_ADMIN_EMAIL` / `INITIAL_ADMIN_PASSWORD` | One-time seed inputs for initial admin | Password is secret; avoid leaving it set in hosting after seed |

Never send secrets in chat, commit them, or put them in files with misleading extensions. `.gitignore` now lists the production environment files and `App password.txt`; ignored files should remain local. If a secret was committed previously, deleting the file in a later commit does not remove it from earlier Git history. Rotate it and consider repository history cleanup if the repository was accessible to others.

## 8. Important commands used

Run commands from the project root (`C:\Users\TusharTejonidhi\Desktop\SciX-web`) in the VS Code terminal:

```powershell
node --version
npm --version
npm run dev
npm run db:push
npm run db:seed
npm run db:push:production
npm run db:seed:production
npm run build
```

`npm` runs project scripts from `package.json`. The project's `scripts/run-local-command.cjs` clears inherited database/auth/mail environment variables before launching local Next.js/Prisma commands. This was added because stale PowerShell environment variables overrode `.env` and caused confusion. The production Prisma mode reads `.env.production.db` for the production URL; it deliberately does not use the local `.env` database by accident.

To stop the development server, focus its terminal and press **Ctrl+C**. That stops the running process; the terminal prompt remains available for the next command. Clearing the screen (`Clear-Host` or `cls`) only clears visible terminal text; it does not stop a process or erase environment variables. Open a fresh terminal if you need to discard temporary session state.

## 9. Errors we encountered and what they taught us

| Error/symptom | What it meant | Lesson/fix applied |
|---|---|---|
| Prisma `P1000 Authentication failed` | Prisma reached Neon, but the username/password/endpoint values did not authenticate. | The shell had stale `DATABASE_URL`/`DIRECT_URL` values overriding `.env`. Clearing inherited values let the project use the intended development connection; `db:push` then synced the schema. Check which Neon branch a URL targets and never paste the secret into chat. |
| Admin login said “Invalid email or password” | The matching admin row/password hash was not in the database currently used by the app, or the credentials did not match. | Seed the correct database with `npm run db:seed` (or production seed helper for the production DB) and sign in with the values used for the seed. Development and production databases are separate. |
| Radix Select runtime error: `Select.Item` value cannot be empty | A select menu included an option with `value=""`, which Radix reserves to clear selection/show the placeholder. | Use a non-empty sentinel value for the “all” option and translate that sentinel in app logic. |
| Turnstile `Invalid sitekey` / “Please complete verification” | The widget key did not match the current hostname or was a test key; a success-looking test widget does not prove the server has valid production keys. | Create a Turnstile widget allowing the live hostname and configure the public site key and private secret separately in Netlify. Keep server verification enabled. |
| Inquiry/booking returned HTTP 500 / Prisma authentication failure | The UI sent a request but the server could not authenticate to the database, so the record write failed. | Check the server terminal/function logs, Netlify environment values, correct production branch URL, and redeploy after variable changes. A toast alone does not identify the cause; API logs do. |
| Email worked for admin but not client, or no email appeared | Mail delivery and database save are separate; test-mode senders may only deliver to an allowed/verified recipient; SMTP settings can be missing or mismatched. | Gmail SMTP via Nodemailer/App Password was configured, and routes were made to send notifications/confirmations. Verify recipient address, Gmail security settings, Netlify runtime variables, and function logs. |
| `getaddrinfo ENOTFOUND your-redis-url.upstash.io` | The app tried to reach a placeholder hostname, not an actual Redis database. | Placeholder URLs are not working credentials. Configure a real service or remove/disable optional Redis-dependent functionality. |
| NextAuth `/api/auth/error?error=Configuration`, redirect loop | Production authentication lacked valid canonical URL/secret configuration or had mismatched deployment settings. | Set `NEXTAUTH_URL` to the live HTTPS origin and `NEXTAUTH_SECRET` in Netlify, then redeploy. Clear site cookies/private window only after the server config is corrected. |
| Netlify build showed compiled pages, then failed | Compilation and Next.js packaging succeeded; a later secret scan found a database URL and Gmail App Password in repository files. | Do not disable the scan. Add secret-file ignore rules, remove tracked secret files from the current Git version, commit/push, and rotate leaked credentials. The scan is a protective gate, not a React/TypeScript error. |
| Google said “We couldn’t verify that it’s you” while managing App Passwords | Google could not confirm account ownership for a sensitive action. | Use a familiar signed-in device/browser/network and Google’s official account verification path. Do not try to bypass the check. Some sensitive actions can be delayed while Google establishes trust. |

The latest verified milestone in this learning session: the public homepage opened at `https://scix-web.netlify.app/`. A live homepage loading confirms hosting is serving the page; it does not by itself prove every login, email, database, or administrative workflow works in production. Verify those separately using controlled test records and private browser windows.

## 10. Beginner glossary

- **Application:** The whole website and its server code working together.
- **Browser/client:** The user's browser running the front end.
- **Server:** A computer/process that receives requests and performs trusted work. Netlify runs the production server side for this Next.js app.
- **Request/response:** A browser asks for something (request); the server replies with content/data and a status (response).
- **HTTP/HTTPS:** Web communication rules. HTTPS encrypts traffic between browser and site.
- **JSON:** A common text format for API data, e.g. `{ "subject": "Question" }`.
- **Route:** A URL path. A page route renders a page; an API route handles data operations.
- **Component:** A reusable React UI piece such as a button, form, or navigation bar.
- **State:** Data currently held by a component, such as a form value or loading flag.
- **Validation:** Checking data has the right shape and rules before storing/using it.
- **Database/table/row:** PostgreSQL stores structured data in tables; each submitted booking becomes a row.
- **ORM:** Object-relational mapper. Prisma maps application objects to database records/SQL.
- **Schema:** The declared structure and relationships of database records.
- **Authentication vs authorization:** Authentication asks “who signed in?” Authorization asks “what may this user do?”
- **Session/JWT:** Data that lets the server recognize a signed-in user across requests. The app uses NextAuth JWT sessions.
- **Role/RBAC:** Role-based access control. Here `ADMIN` has admin access; `USER` has client-level access.
- **Hashing:** One-way transformation used for passwords. Passwords should be compared to a hash, never stored as readable text.
- **SMTP:** Standard protocol for sending email between mail systems.
- **Rate limiting:** Limits repeated requests, reducing accidental overload and some automated abuse.
- **CAPTCHA/Turnstile:** Challenge that helps distinguish a person from automated requests.
- **Environment:** A context such as local development or production with different URLs and keys.
- **Secret:** A credential or key that grants access; keep it out of code and public logs.
- **Git commit/push:** A commit saves a snapshot in local history; push sends it to the remote repository (GitHub).
- **Continuous deployment:** Hosting notices a pushed commit, builds it, and publishes it automatically.
- **Log:** A record of what a server/build did; useful for finding the underlying cause of an error.
- **Build vs runtime:** Build compiles the app; runtime is when a visitor's request is handled by the published app.

## 11. How to learn from this project safely

1. Change one small UI component and observe the local page.
2. Trace one form from its React component to its API route, validation schema, Prisma call, and database model.
3. Read one API response in the browser developer tools Network panel: request URL, method, payload, status, response body.
4. Use only the development Neon branch for practice data.
5. Before changing a database model, understand how the schema affects existing records; use migrations for a production-grade workflow.
6. Keep admin pages and APIs protected on the server. Never trust front-end-only restrictions.
7. Read build logs from the first actual error downward; notices and warnings are not always fatal.
8. Commit small, named changes so you can review and undo them.
9. Keep secrets in ignored local files and hosting secret settings; rotate anything accidentally committed.
10. Before public client use, verify production login, booking/inquiry persistence, admin status updates, emails to both parties, and the live Turnstile hostname with controlled test data.

## 12. Suggested project map

```text
src/app/                 Page routes and API route handlers
src/components/          Reusable React UI grouped by feature
src/lib/                 Shared server/client helpers (auth, Prisma, email, validation)
src/middleware.ts        Page-level session and role checks
prisma/schema.prisma     PostgreSQL data model
prisma/seed.ts           Initial admin/default data setup
scripts/                 Local/production command environment wrapper
package.json             Dependencies and npm scripts
next.config.js           Next.js and security-header configuration
.env                     Local environment values (ignored; never commit)
.env.production.db       Local production database values for Prisma chores (ignored)
.gitignore               Files Git should leave out
```

This guide documents the current learning project, not a substitute for a security review or a production operations plan. As the app grows, add automated tests, monitoring/alerts, database backups, formal migrations, stronger account recovery/MFA, and review of privacy/data-retention requirements.
