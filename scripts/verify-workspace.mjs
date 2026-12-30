import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const rootPkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const errors = []

for (const pattern of rootPkg.workspaces) {
  if (pattern.includes('*')) {
    const dir = join(root, pattern.slice(0, pattern.indexOf('*') - 1))
    if (!existsSync(dir)) errors.push(`Missing workspace directory: ${dir}`)
    continue
  }
  const pkgPath = join(root, pattern, 'package.json')
  if (!existsSync(pkgPath)) errors.push(`Missing workspace manifest: ${pkgPath}`)
}

for (const required of ['.env.example', '.gitignore', 'README.md', 'SECURITY.md', 'apps/api/prisma/schema.prisma', 'apps/mobile/app.json']) {
  if (!existsSync(join(root, required))) errors.push(`Missing required file: ${required}`)
}

if (existsSync(join(root, 'pnpm-workspace.yaml'))) {
  errors.push('pnpm-workspace.yaml should not exist in the npm workspace setup')
}

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log('Workspace configuration verified.')
