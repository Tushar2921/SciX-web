const { spawn } = require('node:child_process')
const path = require('node:path')

const projectRoot = path.resolve(__dirname, '..')
const [tool, ...args] = process.argv.slice(2)

const commandPaths = {
  next: path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next'),
  prisma: path.join(projectRoot, 'node_modules', 'prisma', 'build', 'index.js'),
}

if (!tool || !commandPaths[tool]) {
  console.error('Usage: node scripts/run-local-command.cjs <next|prisma> [arguments...]')
  process.exit(1)
}

// Local .env is the source of truth for this project. Remove inherited copies
// first so stale PowerShell/VS Code values cannot override it in local commands.
const projectEnvironmentKeys = [
  'DATABASE_URL',
  'DIRECT_URL',
  'NEXTAUTH_URL',
  'NEXTAUTH_SECRET',
  'EMAIL_PROVIDER',
  'RESEND_API_KEY',
  'EMAIL_FROM',
  'ADMIN_NOTIFICATION_EMAIL',
  'GMAIL_USER',
  'GMAIL_APP_PASSWORD',
  'UPSTASH_REDIS_REST_URL',
  'UPSTASH_REDIS_REST_TOKEN',
  'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
  'TURNSTILE_SECRET_KEY',
  'INITIAL_ADMIN_EMAIL',
  'INITIAL_ADMIN_PASSWORD',
  'GOOGLE_CLIENT_ID',
  'GOOGLE_CLIENT_SECRET',
  'GITHUB_CLIENT_ID',
  'GITHUB_CLIENT_SECRET',
]

for (const key of projectEnvironmentKeys) {
  delete process.env[key]
}

const child = spawn(process.execPath, [commandPaths[tool], ...args], {
  cwd: projectRoot,
  env: process.env,
  stdio: 'inherit',
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    if (child.exitCode === null) child.kill(signal)
  })
}

child.on('error', (error) => {
  console.error(`Could not start ${tool}:`, error.message)
  process.exitCode = 1
})

child.on('exit', (code, signal) => {
  process.exitCode = signal ? 1 : (code ?? 1)
})
