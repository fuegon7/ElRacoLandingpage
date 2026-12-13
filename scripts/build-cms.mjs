import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { build } from 'astro';

const require = createRequire(import.meta.url);
const cliPackage = require.resolve('@tinacms/cli/package.json');
const cli = join(dirname(cliPackage), require(cliPackage).bin.tinacms);
const result = spawnSync(process.execPath, [cli, 'build'], { stdio: 'inherit' });

if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

process.env.RACO_BUILD_ADMIN = '1';
await build();
