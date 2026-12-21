# Contributing to n8n-nodes-xquik

Follow the shared [Xquik organization contribution guide](https://github.com/Xquik-dev/.github/blob/main/CONTRIBUTING.md) and [security policy](https://github.com/Xquik-dev/.github/blob/main/SECURITY.md).
Sign off every non-trivial commit with `git commit -s` for the Developer Certificate of Origin.

## Set up and run local checks

Development requires Node.js 24, npm 12.2.0, `uv`, and CodeQL.
Root `package.json` holds zero runtime or development dependencies.
Development tooling lives in `dev/package.json` and `dev/package-lock.json`.

Run the full check suite from the repository root before opening a pull request.

```sh
bin/check-local
```

`bin/check-local` runs these checks in order and stops at the first failure.

1. License metadata check with REUSE 6.2.0 (`uvx --from reuse==6.2.0 reuse lint`).
2. Locked development install (`bash bin/install-dev`).
3. Build, TypeScript check, and tests with 100% line, branch, and function coverage (`npm test`).
4. ESLint with n8n community node rules and 100% strict `type-coverage` (`npm run lint`).
5. Production dependency audit (`npm audit --prefix dev --omit=dev`).
6. Full dependency audit against reviewed exceptions (`node scripts/check-audit.mts`).
7. Registry signature verification (`npm audit --prefix dev signatures`).
8. Reproducible build comparison (`npm run check:reproducible`).
9. Package archive inspection (`npm pack --dry-run`).
10. CodeQL `security-extended` scan (`bash scripts/codeql-security`).

Pass `--no-status` to skip posting the `xquik-local-checks` commit status.
When `git config checklocal.runner` names a command, `bin/check-local` delegates to that runner.
Set `CHECK_LOCAL_HERE=1` to run the checks on the current host.

## Contract and public-safety rules

- Check endpoint paths, headers, and response shapes against the public [Xquik API reference](https://docs.xquik.com/api-reference/overview) and `https://xquik.com/openapi.json`.
- Keep API keys, guest keys, and webhook signing secrets out of code, tests, docs, and exported workflow JSON.
- Public reads and monitors run on Xquik's infrastructure without an X account.
- Connected X accounts serve only posting and write actions.

## Release a version

GitHub Actions in this repository runs only for releases in [.github/workflows/release.yml](.github/workflows/release.yml).
The workflow uses pure npm OIDC Trusted Publishing with provenance and no static `NPM_TOKEN` secret.

### Configure the npm environment and trusted publisher

1. Protect the `npm` GitHub environment with `kriptoburak` as the only required reviewer.
2. Disable administrator bypass on that environment.
3. Restrict deployment branches to tags matching `v*`.
4. Configure npm Trusted Publishing for `n8n-nodes-xquik` with repository `Xquik-dev/n8n-nodes-xquik`, workflow `release.yml`, and environment `npm`.

### Publish with GitHub Actions

1. Bump `version` in `package.json` and merge the change to `main`.
2. Push the matching annotated `vMAJOR.MINOR.PATCH` tag on `main`.
3. The `build` job verifies the tag, deployment environment policy, lint, tests, audits, and reproducible archive.
4. Approve the `npm` deployment so the `publish` job uploads the verified archive with OIDC provenance. Only the `publish` job grants `id-token: write`.

For a manual check, run `workflow_dispatch` on a version tag with `dry_run` enabled to verify the archive without publishing.
Clear `dry_run` on a matching version tag to request deployment approval.

### Local release fallback

Run a local dry run to inspect the build and pack output without publishing or tagging.

```sh
bin/release-local --dry-run
```

Run `bin/release-local` on a clean `main` matching `origin/main` with `NPM_KEYCHAIN_SERVICE` and `NPM_KEYCHAIN_ACCOUNT` set to publish from a local macOS Keychain token.
Use only one release path per version.

Xquik is an independent third-party service. Not affiliated with X Corp. "Twitter" and "X" are trademarks of X Corp.
