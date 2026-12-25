// Installs the exact locked packages of the main site and all demos, three projects at a time.
import { exec } from 'node:child_process'
import { promisify } from 'node:util'

const run = promisify(exec)

async function install(name) {
  await run('npm ci --no-audit --no-fund', { cwd: new URL(`./${name}/`, import.meta.url) })
  console.log(`installed ${name}`)
}

for (const group of [['suverana-web', 'demo1', 'demo2'], ['demo3', 'demo4', 'demo5']]) {
  await Promise.all(group.map(install))
}
