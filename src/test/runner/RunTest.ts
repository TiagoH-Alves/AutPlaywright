import { execSync } from 'child_process';

function quoteArg(value: string): string {
  return value.includes(' ') ? `"${value}"` : value;
}

function buildCommand(): string {
  const executable = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const args = [
    'cucumber-js',
    'src/test/resources/features/cadastro.feature',
    '--require', 'src/test/steps/cadastro.steps.ts',
    '--require-module', 'ts-node/register',
    '--format', 'progress-bar'
  ];

  const cliArgs = process.argv.slice(2);
  const tagArgs: string[] = [];

  for (let index = 0; index < cliArgs.length; index += 1) {
    const current = cliArgs[index];

    if (current === '--tags' || current === '--tag') {
      const nextValue = cliArgs[index + 1];
      if (nextValue) {
        tagArgs.push('--tags', nextValue);
        index += 1;
      }
    } else if (current.startsWith('--tags=')) {
      tagArgs.push(current);
    } else if (current.startsWith('--tag=')) {
      tagArgs.push(current.replace('--tag=', '--tags='));
    }
  }

  return [executable, ...args, ...tagArgs].map(quoteArg).join(' ');
}

async function main(): Promise<void> {
  const cwd = process.cwd();
  const command = buildCommand();

  execSync(command, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32' ? 'cmd.exe' : '/bin/bash'
  });
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
