// Fails when src/api/generated.ts is not what the contract generates.
// Compares against the working tree, so it also works before you commit.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const CLIENT = 'src/api/generated.ts';
const current = readFileSync(CLIENT, 'utf8');

// Always check against the committed contract, never a local override.
const { ORVAL_SPEC: _ignored, ...env } = process.env;

let expected;
try {
  execFileSync('pnpm', ['exec', 'orval'], {
    env,
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  expected = readFileSync(CLIENT, 'utf8');
} finally {
  writeFileSync(CLIENT, current);
}

if (expected !== current) {
  console.error(
    `${CLIENT} does not match openapi/spec.yaml. Run "pnpm api:generate" and fix what stops compiling.`,
  );
  process.exit(1);
}

console.log('The API client matches the contract.');
