const { spawn } = require('node:child_process')
const path = require('node:path')

const projectRoot = path.resolve(__dirname, '..')
const [tool, ...args] = process.argv.slice(2)

const commandPaths = {
  next: path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next'),
  prisma: path.join(projectRoot, 'node_modules', 'prisma', 'build', 'index.js'),
  'prisma-production': path.join(projectRoot, 'node_modules', 'prisma', 'build', 'index.js'),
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

if (tool === 'prisma-production') {
  const productionEnvPath = path.join(projectRoot, '.env.production.db')
  let contents
  try {
    contents = require('node:fs').readFileSync(productionEnvPath, 'utf8')
  } catch {
    console.error('Missing .env.production.db. Add the production DATABASE_URL and DIRECT_URL there first.')
    process.exit(1)
  }

  const productionDatabaseEnv = {}
  for (const [index, line] of contents.split(/\r?\n/).entries()) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const separator = trimmed.indexOf('=')
    if (separator < 1) {
      console.error(`Invalid line ${index + 1} in .env.production.db. Use KEY=value format.`)
      process.exit(1)
    }

    const key = trimmed.slice(0, separator).trim()
    if (!['DATABASE_URL', 'DIRECT_URL'].includes(key)) {
      console.error(`Only DATABASE_URL and DIRECT_URL are allowed in .env.production.db (line ${index + 1}).`)
      process.exit(1)
    }

    let value = trimmed.slice(separator + 1).trim()
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1).replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\"/g, '"').replace(/\\\\/g, '\\')
    } else if (value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1)
    } else {
      value = value.replace(/\s+#.*$/, '').trim()
    }

    productionDatabaseEnv[key] = value
  }

  for (const key of ['DATABASE_URL', 'DIRECT_URL']) {
    if (!productionDatabaseEnv[key]?.startsWith('postgres')) {
      console.error(`.env.production.db must contain a PostgreSQL ${key}.`)
      process.exit(1)
    }
    process.env[key] = productionDatabaseEnv[key]
  }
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
