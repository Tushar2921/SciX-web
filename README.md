# SciX Solutions - Company Website

> **Where Science Meets Clarity** — Integrated Wet-to-Dry Lab Research & Scientific Publishing  
> **Tagline**: Precision EveryTime

A modern, secure, enterprise-grade company website built with Next.js 14, TypeScript, Tailwind CSS, Prisma ORM, and NextAuth.js. Features include demo booking system, client portal, admin dashboard, and comprehensive security measures.

## 🌟 Features

### Public Pages
- **Landing Page**: Hero, services overview, partner types, advantages, engagement lifecycle, CTA
- **Services**: Detailed service verticals with features
- **Booking System**: Calendar/time-slot picker with automated email confirmations
- **Contact/Inquiry Forms**: Secure submission with Turnstile verification

### Client Portal (Authenticated)
- **Dashboard**: Stats overview, recent bookings, recent inquiries, quick actions
- **Booking Management**: View, filter, paginate bookings with status badges
- **Inquiry System**: Submit inquiries, view conversation history, real-time status tracking

### Admin Dashboard (Role-Based Access)
- **Overview**: Key metrics, recent activity, export capabilities
- **Booking Management**: Search, filter, status updates, CSV export
- **Inquiry Management**: Search, filter, status updates, reply system, CSV export
- **User Management**: View registered users (extensible)

### Security Features
- **Input Validation**: Zod schemas on client and server
- **Rate Limiting**: Upstash Redis (sliding window)
- **Bot Protection**: Cloudflare Turnstile on all forms
- **Authentication**: NextAuth.js with credentials, Google, GitHub
- **Authorization**: RBAC (USER/ADMIN roles)
- **Security Headers**: CSP, HSTS, X-Frame-Options, X-Content-Type-Options
- **Audit Logging**: All critical actions logged
- **CSRF Protection**: Built into NextAuth.js
- **Password Security**: bcrypt with 12 rounds

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL (via Prisma ORM) |
| Authentication | NextAuth.js v4 |
| Validation | Zod |
| Forms | React Hook Form + @hookform/resolvers |
| Email | Nodemailer + Resend |
| Rate Limiting | Upstash Redis |
| Bot Protection | Cloudflare Turnstile |
| UI Components | Radix UI + Custom |
| Notifications | React Hot Toast |
| Icons | Lucide React |

## 📁 Project Structure

```
scix-web/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Database seeding
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── api/            # API routes
│   │   │   ├── admin/      # Admin endpoints
│   │   │   ├── auth/       # NextAuth + register
│   │   │   ├── bookings/   # Booking CRUD
│   │   │   ├── inquiries/  # Inquiry CRUD + replies
│   │   │   ├── portal/     # Portal stats
│   │   │   └── time-slots/ # Availability API
│   │   ├── admin/          # Admin pages
│   │   ├── portal/         # Client portal pages
│   │   ├── login/          # Login page
│   │   ├── register/       # Registration page
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   ├── providers.tsx   # Session provider
│   │   └── globals.css     # Global styles
│   ├── components/
│   │   ├── ui/             # Reusable UI components
│   │   ├── layout/         # Header, Footer
│   │   ├── home/           # Home page sections
│   │   ├── booking/        # Booking modal
│   │   ├── portal/         # Portal components
│   │   └── admin/          # Admin components
│   └── lib/
│       ├── auth.ts         # NextAuth config
│       ├── prisma.ts       # Prisma client
│       ├── validations.ts  # Zod schemas
│       ├── rate-limit.ts   # Rate limiting
│       ├── email.ts        # Email templates
│       └── utils.ts        # Utility functions
├── .env.example            # Environment template
├── DEPLOYMENT_CHECKLIST.md # Deployment guide
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── postcss.config.js
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database (local or cloud)
- npm/yarn/pnpm

### Installation

```bash
# 1. Clone repository
git clone <repository-url>
cd scix-web

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your values (see Environment Variables below)

# 4. Configure PostgreSQL, then set DATABASE_URL (pooled), DIRECT_URL (direct), INITIAL_ADMIN_EMAIL, and a unique INITIAL_ADMIN_PASSWORD (16+ characters) in .env.

# 5. Create the schema and first admin
npm run db:push
npm run db:seed

# 6. Start development server
npm run dev
```

Visit `http://localhost:3000`

### Local development in VS Code

The app uses PostgreSQL through Prisma. For an isolated local database, install and start Docker Desktop, then in VS Code choose **Terminal → Run Task → SciX: Start local PostgreSQL**. Copy `.env.local.example` to `.env.local`, then replace `NEXTAUTH_SECRET` with a random value generated by the command in that file. Keep `.env.local` private; it is ignored by Git. These settings override the database and auth URL from `.env` while you develop locally.

Next, run **SciX: Apply database schema** from VS Code's task picker, then **SciX: Seed initial admin and availability** after setting a unique `INITIAL_ADMIN_EMAIL` and a 16+ character `INITIAL_ADMIN_PASSWORD` in `.env`. Start the app with **SciX: Start development server** or press **F5** and choose **SciX: Next.js development server**. Open `http://localhost:3000`. The VS Code task **SciX: Open Prisma Studio** opens the database viewer. Choose **SciX: Stop local PostgreSQL** when you are finished; the database data remains in its Docker volume.

To use a hosted development database instead, keep the corresponding development `DATABASE_URL` and `DIRECT_URL` in `.env` and do not copy `.env.local.example` to `.env.local`.

### Admin login

The seed creates an admin from `INITIAL_ADMIN_EMAIL` and `INITIAL_ADMIN_PASSWORD` in your private `.env`. There are no default admin or demo passwords. Keep these values private.

## ⚙️ Environment Variables

See `.env.example` for all required variables. Key ones:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Pooled PostgreSQL connection string for the app |
| `DIRECT_URL` | Direct PostgreSQL connection string for Prisma schema commands |
| `NEXTAUTH_SECRET` | 32+ char random string (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your app URL (e.g., `http://localhost:3000`) |
| `ADMIN_NOTIFICATION_EMAIL` | Inbox for booking and inquiry notifications |
| `RESEND_API_KEY` | Resend API key (optional; production email needs a verified domain) |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL (optional; without it shared rate limiting is off) |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis token |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key |

### Free deployment services
- **Hosting**: Netlify Free supports this full-stack Next.js app and commercial projects; its current plan has 300 monthly credits and a hard limit.
- **Database**: Neon Free currently has 1 GB per project and 100 compute-hours/month; database compute can suspend at the limit.
- **Email**: Resend Free currently has 3,000 emails/month and 100/day; verify a domain for production sending.
- **Rate Limiting**: Upstash Redis Free currently includes 500,000 commands/month.
- **Bot Protection**: Cloudflare Turnstile Free.

## 📦 Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push schema to database
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database
```

## 🔐 Security Architecture

### Defense in Depth
1. **Network**: HTTPS enforced, security headers
2. **Application**: Input validation, rate limiting, bot protection
3. **Authentication**: Secure sessions, MFA-ready, OAuth support
4. **Authorization**: Role-based access control
5. **Data**: Encrypted at rest (provider), encrypted in transit
6. **Monitoring**: Audit logs, error tracking

### OWASP Top 10 Coverage
| Risk | Mitigation |
|------|------------|
| A01: Broken Access Control | RBAC middleware, server-side checks |
| A02: Cryptographic Failures | HTTPS, bcrypt, secure headers |
| A03: Injection | Prisma ORM (parameterized queries), Zod validation |
| A04: Insecure Design | Security-first architecture, threat modeling |
| A05: Security Misconfiguration | Secure defaults, CSP, security headers |
| A06: Vulnerable Components | Dependabot, pinned versions, npm audit |
| A07: Auth Failures | NextAuth.js, rate limiting, strong passwords |
| A08: Software Integrity | Signed commits, CI/CD verification |
| A09: Logging Failures | Comprehensive audit logging |
| A10: SSRF | No server-side requests to user URLs |

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit

# Database validation
npx prisma validate
```

## 📚 API Documentation

### Booking Endpoints
- `POST /api/bookings` - Create booking (auth required)
- `GET /api/bookings` - List user bookings (auth required)
- `GET /api/admin/bookings` - Admin: list all bookings (admin only)
- `PATCH /api/admin/bookings` - Admin: update booking status (admin only)

### Inquiry Endpoints
- `POST /api/inquiries` - Create inquiry (auth required)
- `GET /api/inquiries` - List user inquiries (auth required)
- `POST /api/inquiries/[id]/replies` - Add reply (auth required)
- `GET /api/admin/inquiries` - Admin: list all inquiries (admin only)
- `PATCH /api/admin/inquiries` - Admin: update inquiry status (admin only)

### Time Slots
- `GET /api/time-slots` - Get available slots (public)
- `POST /api/time-slots` - Create/update slots (admin only)

## 🚀 Deployment

See [COMPLETE_DEPLOYMENT_GUIDE.md](./COMPLETE_DEPLOYMENT_GUIDE.md) for the step-by-step owner guide. It covers GitHub, Neon, Netlify, private settings, initial admin setup, and future AI-assisted changes.

Netlify is selected because Vercel's free Hobby plan is restricted to personal, noncommercial use. Netlify Free permits commercial projects within its monthly limits.

Keep separate Neon development and production branches and configure both `DATABASE_URL` (pooled) and `DIRECT_URL` (direct) for each environment.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

## 📞 Contact

**SciX Solutions**  
Email: scixsolutions@gmail.com  
Website: https://scixsolutions.com

---

**Built with precision for scientific excellence.** 🧬
