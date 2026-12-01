// SPDX-FileCopyrightText: 2026 Xquik Contributors
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readlinkSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test, { type TestContext } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../bin/install-dev', import.meta.url));
const INSTALL = `[ "$*" = 'ci --prefix dev --ignore-scripts --no-audit --no-fund' ] || exit 99
mkdir -p dev/node_modules/fast-check
echo '{"main":"index.js"}' > dev/node_modules/fast-check/package.json
echo > dev/node_modules/fast-check/index.js`;

function addPackage(folder: string, name: string): void {
	mkdirSync(join(folder, name), { recursive: true });
	writeFileSync(join(folder, name, 'package.json'), '{"main":"index.js"}');
	writeFileSync(join(folder, name, 'index.js'), '');
}

function resolveFromTests(project: string, name: string): string {
	return createRequire(join(project, 'tests/resolve.mts')).resolve(name);
}

function installDev(
	t: TestContext,
	{ before = () => undefined, npm = INSTALL }: { before?: (project: string) => void; npm?: string } = {},
): { output: string; project: string; status: number | null } {
	const folder = realpathSync(mkdtempSync(join(tmpdir(), 'n8n-xquik-install-test-')));
	t.after(() => rmSync(folder, { force: true, recursive: true }));
	const project = join(folder, 'project');
	const fakes = join(folder, 'fakes');
	for (const path of [join(project, 'bin'), join(project, 'dev'), join(project, 'tests'), fakes]) mkdirSync(path, { recursive: true });
	copyFileSync(script, join(project, 'bin/install-dev'));
	writeFileSync(join(fakes, 'npm'), `#!/bin/sh\n${npm}\n`, { mode: 0o755 });
	before(project);
	const result = spawnSync('/bin/bash', [join(project, 'bin/install-dev')], {
		encoding: 'utf8',
		env: { HOME: folder, PATH: `${fakes}:${dirname(process.execPath)}:/usr/bin:/bin`, TMPDIR: folder },
	});
	return { output: `${result.stdout}${result.stderr}`, project, status: result.status };
}

const STATES: readonly (readonly [string, (project: string) => void])[] = [
	['nothing', () => undefined],
	['the link it makes', (project) => symlinkSync('dev/node_modules', join(project, 'node_modules'))],
	[
		'a link elsewhere',
		(project) => {
			addPackage(join(project, 'elsewhere'), 'old-package');
			symlinkSync('elsewhere', join(project, 'node_modules'));
		},
	],
	['a broken link', (project) => symlinkSync('missing', join(project, 'node_modules'))],
	['a real directory of old packages without fast-check', (project) => addPackage(join(project, 'node_modules'), 'old-package')],
	['a file', (project) => writeFileSync(join(project, 'node_modules'), '')],
];

for (const [name, before] of STATES) {
	test(`the tests resolve packages only from dev after ${name}`, (t) => {
		const { output, project, status } = installDev(t, { before });
		assert.equal(status, 0, output);
		assert.equal(resolveFromTests(project, 'fast-check'), join(project, 'dev/node_modules/fast-check/index.js'));
		assert.throws(() => resolveFromTests(project, 'old-package'), { code: 'MODULE_NOT_FOUND' });
		assert.equal(readlinkSync(join(project, 'node_modules')), 'dev/node_modules');
	});
}

test('a link elsewhere is replaced and what it points to is kept', (t) => {
	const { output, project, status } = installDev(t, {
		before: (folder) => {
			addPackage(join(folder, 'elsewhere'), 'old-package');
			symlinkSync('elsewhere', join(folder, 'node_modules'));
		},
	});
	assert.equal(status, 0, output);
	assert.ok(existsSync(join(project, 'elsewhere/old-package/index.js')));
});

test('a failed npm ci fails the install', (t) => {
	assert.equal(installDev(t, { npm: 'exit 7' }).status, 7);
});

test('an npm ci that makes no dev/node_modules fails the install and says so', (t) => {
	const { output, status } = installDev(t, { npm: 'exit 0' });
	assert.equal(status, 1, output);
	assert.match(output, /node_modules does not resolve to dev\/node_modules/);
});
