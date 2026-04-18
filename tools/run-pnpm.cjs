const { existsSync } = require('node:fs');
const { resolve } = require('node:path');
const { spawnSync } = require('node:child_process');

const localPnpm = resolve(__dirname, 'pnpm.exe');
const command = existsSync(localPnpm) ? localPnpm : 'pnpm';
const result = spawnSync(command, process.argv.slice(2), {
  stdio: 'inherit',
  shell: true
});

process.exit(result.status ?? 1);
