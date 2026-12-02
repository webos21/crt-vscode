# HISTORY: CRT for VS Code Completed Work

Dated record of completed work, newest first. [TODO](TODO.md) owns the active
and planned queue. [STATUS](STATUS.md) summarizes the evidence at its review
baseline. Entries link to the source revision and relevant acceptance evidence
and state the scope of the checks performed.

This file keeps the current month's detailed entries.
[November](docs/history/HISTORY-2026-11.md) is summarized in the
[monthly archive](docs/history/README.md), with original Git records.

## 2026-12-02

### Skip the extension build matrix for documentation-only CI

CI classifies the pull-request or push diff before starting the Linux, macOS
and Windows extension jobs. Markdown and `docs/`-only changes skip those
jobs. Code, tests, build inputs, manual dispatches and unclassifiable changes
run the full matrix. The required `CI gate` keeps its name and rejects a
failed classification or an unexpected matrix result. Only newer runs of the
same pull request can cancel older ones; main pushes keep independent checks.

Local checks executed the workflow's shell steps over 11 Git change cases and
48 gate-result combinations. Typecheck, all three protocol tests, packaging
and the 11-entry VSIX check passed on macOS. No hosted workflow or release
was run for this change. A README edit can change packaged bytes: verify it
with a manual full run or local packaging before a new release.

### Publish the 0.5.0 VSIX (R05-06)

The owner's candidate `crt-vscode-0.5.0.vsix` (18,037 bytes, SHA-256 `5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`) was staged as a draft release `v0.5.0` targeting `6531d29` with `SHA256SUMS` and release notes. Before publication the owner attached detached signatures for both files, and
`tools/publisher_signature.py` of `crt-cli` verified them against the pinned publisher key (SPKI `59218576...3fa2`): each verifies over its own file and is refused for the other, and a one-bit-changed copy is refused. The draft assets were byte-identical to the staged files.

The release was then published (not a prerelease; tag `v0.5.0` resolves to `6531d29`) with the four assets `crt-vscode-0.5.0.vsix`, `crt-vscode-0.5.0.vsix.sig`, `SHA256SUMS` and `SHA256SUMS.sig`. A fresh download of the public assets passes `sha256sum -c`, both signatures verify, the file equals the candidate, and VS Code's install CLI installs it into an empty profile.
The ledger section [VSIX 0.5.0 identity and the verified editor hosts](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#vsix-050-identity-and-the-verified-editor-hosts-2026-12-02) records the identity and the three replayed hosts; the README and the notes advertise only those, and say that the file is architecture-independent.

**Closeout and limits.** The 0.5.0 release queue is complete for the three
verified editor hosts. No Marketplace or Open VSX listing; the signature is
checked with the `crt-cli` Python verifier, not with an editor. V4-03 (icon,
metadata, CHANGELOG) moves to Planned for the next release because it changes
the package. It needs a new candidate and installed-VSIX replay; the signed
0.5.0 archive remains unchanged. STATUS is not updated.

### Require the CI gate on `main`

Created the repository ruleset `main requires CI gate` (id 28544796, active) on `refs/heads/main`, the same rules as the one in `crt-cli`: no deletion, no force push (`non_fast_forward`) and the required status check `CI gate` from GitHub Actions (`integration_id` 15368, not strict). Repository admins bypass it always, as in `crt-cli`, so the owner can still push directly. It does not require pull requests or reviews.
Checked by reading the ruleset back through the API; a failing change was **not** pushed to prove the block. The check name is the job name in `ci.yml`: renaming that job would leave the ruleset waiting for a check that never reports.

### Close V4-02

V4-02 is complete for its stated scope. The exact candidate (`crt-vscode-0.5.0.vsix`, 18,037 bytes, SHA-256 `5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`) was installed in a clean VS Code profile and the supported workflow replayed on macOS/arm64 ([record](#verify-the-installed-050-vsix-on-macosarm64-v4-02)),
Linux/x86_64 (recorded in the [CLI ledger](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#linuxx86_64-installed-vsix-050-candidate-2026-12-02)) and Windows/x64 ([record](#verify-the-installed-050-vsix-on-windowsx64-v4-02)), each with the explicit CLI path and no
SDK acquisition on open. Typecheck, the three protocol tests and packaging run in hosted CI on `ubuntu-26.04`, `macos-15` and `windows-2022` ([run on the pull request](https://github.com/webos21/crt-vscode/actions/runs/46822548790), then on `main` after the merge `dd98f8d`:
[run 46824917619](https://github.com/webos21/crt-vscode/actions/runs/46824917619)), and the CI archives have the candidate's payload.

**What the item does not settle.** This gate did not itself publish the VSIX.
[R05-06](#publish-the-050-vsix-r05-06) later published the owner's candidate above,
not a CI or local rebuild (archive bytes differ per host and per run). The gate
became a required check of `main` afterwards (see the next entry); the Marketplace and
Open VSX are untouched, and the editor never downloaded an SDK in these replays. Linux/aarch64, Windows/arm64, Cursor, VSCodium and debugging are not editor hosts of this record. STATUS is not updated.

### Add the hosted CI gate and run it (V4-02)

Added `.github/workflows/ci.yml`, `scripts/check-vsix.cjs` and `.gitattributes`, and extended `.vscodeignore` (`.github/**`, `scripts/**`, `.gitattributes`) so none of them is packaged. The workflow runs on `ubuntu-26.04`, `macos-15` and `windows-2022` with Node 24.22.3 and pinned action revisions: `npm ci --ignore-scripts`,
`npm run typecheck`, the protocol tests (exactly three must run and pass), `npm run package` with the pinned vsce, `scripts/check-vsix.cjs` and the archive digest, then a `CI gate` job that requires every host. The VSIX is a 7-day CI artifact, never a release asset.

The checker reads the zip itself and fails closed: the archive must hold exactly the 11 expected entries, `package.json`, `LICENSE.txt` and every compiled script must equal the working tree byte for byte, the readme must start from the README title (vsce rewrites its relative links), the manifest must carry the package name, publisher and version, and no source map, source or test file may be present.

**Replayed locally, not hosted.** On Windows 11 x64 with Node 24.22.3 (the zip matches `SHASUMS256.txt`) and npm 11.19.1, each workflow step was run from a fresh clone of a repository holding these files (a clone is what the hosted job gets): 120 packages installed with scripts ignored, typecheck, 3 of 3 protocol tests, packaging (11 files, 17,967 bytes, SHA-256 `88147677...f9ef`) and the checker pass. Its 11 payload entries have the same hashes as the macOS candidate
(`5eeaeab4...1fea`); the archive bytes differ, as already recorded, so the candidate stays the artifact to publish. Three negative archives (an extra source file, a changed script, a missing script) are refused.

**Found by that replay.** (1) The index holds LF, but on Windows with `core.autocrlf=true` a checkout or `git archive` produces CRLF, and the VSIX then carries a different `LICENSE.txt`, `package.json` and readme (18,018 bytes, different payload hashes): `.gitattributes` now fixes `eol=lf`. (2) The workflow's own test log, written into the workspace, was packaged as an extra entry; it is written to `RUNNER_TEMP` and the checker would have refused it.
(3) `extension/readme.md` is not equal to `README.md` after packaging, so it is checked for its title rather than byte for byte.

**Hosted run.** The workflow is on branch `ci/hosted-gate-v4-02` (pull request, not yet merged). Its [first run](https://github.com/webos21/crt-vscode/actions/runs/46822348762) passed typecheck, the three tests, packaging and the archive check on all three hosts and failed only at the last step on `windows-2022`: Git Bash there has no `shasum`
(a workflow error, not an extension one). The digest is now computed with Node, and the [second run](https://github.com/webos21/crt-vscode/actions/runs/46822548790) passes on `ubuntu-26.04`, `macos-15` and `windows-2022` and in the `CI gate` job (Node v24.22.3, npm 11.19.1, `i/lf` checkout on every host).
Each host's VSIX is 17,967 bytes with a different archive digest (`54c31013...6869` Linux, `d398674c...b88d` macOS, `273452a5...84b8` Windows), yet all three have the same 11 payload hashes as the macOS candidate (`5eeaeab4...1fea`), which confirms that the archive bytes vary by host and that the candidate file, not a CI rebuild, is what to publish.

**Not done at that point.** The pull request was not merged, no ruleset required the gate (both done in the next entries), and the release workflow is separate. `actionlint` was not available on this host (the workflow ran on GitHub).

### Verify the installed 0.5.0 VSIX on Windows/x64 (V4-02)

The same candidate file (18,037 bytes, SHA-256 `5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`, supplied by the owner) was installed with VS Code's install CLI into an empty private profile (user data, extensions and HOME with a space and Hangul) on Windows 11 Pro 10.0.26100 x64, VS Code 1.147.0, the LLVM clangd extension 0.6.0, clangd and clang 22.1.8 and Windows SDK
`10.0.28000.0`. The window loads the extension from the installed directory (no development path for it; only the harness observer is one), and every `extension/*` file of the archive is in the installed directory with equal bytes, apart from the `__metadata` object the installer adds to `package.json`.

The CLI is the published `v0.5.0+windows.x64` executable (`319c50d9...9414`) behind a recording wrapper; the SDK is the published signed `v0.5.0` Windows Dev SDK, installed by the driver outside the editor after the Restricted Mode stage (`sdk install --publisher-key --signature`, `signature_verified`). **52 recorded checks pass.** Restricted Mode with an empty store runs no CLI;
all seven commands are blocked; the workspace `crt.cliPath` is ignored; trust is granted, revoked and re-granted with the editor's buttons, and granting runs nothing; Build asks first and canceling (command, `tasks.json`, folder-open) runs no build. With the SDK installed, C and C++ pass Doctor, cold Build, Test, Run and warm reuse (3 reused, same lock);
errors and a real warning reach Problems and clear; the exported compilation database equals the executed compile commands; clangd resolves, completes and reports the compiler's error position; with clangd disabled the export offers Find clangd; no `sdk` or `fetch` command was dispatched. The window's input trace holds exactly the driver's 18 clicks. Details and the ledger row:
[CLI compatibility ledger](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#windowsx64-installed-vsix-050-candidate-2026-12-02).

Two assertions were wrong and are retained as superseded: the clangd extension does not load in Restricted Mode (it is installed and loads after trust), and the Find clangd offer can only be seen with that extension disabled. **Limits:** the first-build SDK download inside the editor, Windows/arm64, Cursor, VSCodium and debugging were not exercised; the hosted CI gate is open (above); the driver is a test-host tool under `C:\Users\Lee\s16\`, outside the repository.

### Verify the installed 0.5.0 VSIX on macOS/arm64 (V4-02)

Fresh export of `6531d29`, Node 26.14.0, npm 11.21.3 and pinned
`@vscode/vsce` 4.1.1. Typecheck, the 3 protocol tests and packaging pass.
The retained `crt-vscode-0.5.0.vsix` has 18,037 bytes and SHA-256
`5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`.
The test starts from a private HOME, user-data directory and extension
directory. VS Code's install CLI installs that file before the editor opens.
The observer confirms the active extension loads from the installed
`webos21.crt-vscode-0.5.0` directory. Its nine packaged payloads match the
archive after accounting for the installer's `__metadata` object in
`package.json`. The initial byte comparison included that object and is
retained as a superseded fixture assertion.

Native macOS 27.2.1 (26B131), VS Code 1.148.0, clangd extension 0.6.0
and Apple clang and clangd 21.0.0 (`clang-2100.4.1.1`), Xcode 27.2.
The explicit `crt.cliPath` points to a recording shim that invokes the
unmodified published CLI. Its executable digest is
`4d1164143b146656fdf74061fbeef3298ec78aba31b158a478ad850b902e1f2c`.
The driver installs the exact public SDK from its signed archive outside
the editor workflow. SDK content digest is
`5c46d25618332ebba83af9db462148d28586320c76552330a3d7e990f7e614ef`.
[CLI compatibility ledger](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#cli-050-release-artifacts-with-the-public-dev-sdk-050-on-five-hosts-2026-12-02).

The physical editor replay passes 43 recorded checks. Opening the initial
Restricted Mode workspace with an empty private SDK store starts no CLI.
All seven extension commands refuse Restricted Mode. Granting trust starts
no CLI, and canceling the Build dialog starts no build. Cold and warm C/C++
Build, Test, Run and Doctor pass. Warm builds reuse three steps and preserve
their locks. The C++ compilation database equals the build and test compiler
argv after removing dependency-file options. clangd resolves project and CRT
SDK headers, completes vector methods and matches a compiler error that
clears after the source is restored. Apple clangd accepts all three C sources.
The editor does not dispatch SDK acquisition or installation. The consent
and trust clicks and task exits are retained. clangd has `--log=verbose` with
`--query-driver` unset.

This is the macOS installed-candidate row. Keep the same VSIX digest for the
remaining native hosts. Hosted extension CI, Linux/x86_64, Windows/x64 and
publication remain open. The candidate and logs are retained in the CLI
workspace's `out/acceptance-050-macos-20261202/`. The accepted checks receipt
SHA-256 is
`37c4496a14a501395a89b976f57877f59a1151f40355f9f2403efea070d8e698`.
