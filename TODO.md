# TODO

This queue owns the current focus and planned work for V0-V4.
[HISTORY](HISTORY.md) records completed work and its verification.

## Notice

- When the same task ID appears in In Progress and Planned, record the
  verification in HISTORY and link it from both entries in the same update.
  Check both entries together once the evidence satisfies both scopes. If only
  the release scope passes, check the In Progress entry and keep the follow-up
  open with a link to the release evidence.
- Follow [AGENTS.md](AGENTS.md). Take one bounded, authorized increment at a
  time and update In Progress before changing focus.
- Check an item after validating its stated scope and recording the outcome in
  HISTORY. Keep checked steps until the section is complete. Retire a complete
  section only when the owner asks.
- Keep detailed results and per-host evidence in HISTORY or the owning
  acceptance document. Refresh [STATUS](STATUS.md) only when explicitly asked.

[STATUS](STATUS.md) retains its dated evidence snapshot.

Task IDs are scoped to their topic heading. Refer to the repository and topic
when a prefix such as `P1` or `V1` appears under multiple headings.

## Done

See [`HISTORY.md`](HISTORY.md) for the full, dated, reverse-chronological
record of completed work. This section stays empty in `TODO.md` itself. Finished
top-level work moves to `HISTORY.md`; terse checked prerequisite gates may remain
under an active tranche only to make its execution order legible.

[Completed V0 editor API adoption](https://github.com/webos21/crt-vscode/blob/fd9eb308f70f6ef9a01857e0dc3a37279b7194ff/HISTORY.md#L457-L480).

[Completed Linux V1 editor workflow](https://github.com/webos21/crt-vscode/blob/fd9eb308f70f6ef9a01857e0dc3a37279b7194ff/HISTORY.md#L282-L294).

[Completed VSIX 0.5.0 release](HISTORY.md#publish-the-050-vsix-r05-06) ·
[Native replay and hosted gate](HISTORY.md#close-v4-02).

[Completed installed VSIX 0.5.0 replay with CLI and Dev SDK 0.6.0](STATUS.md#verified-editor-hosts) ·
[Linux/x86_64](HISTORY.md#replay-the-public-vsix-050-with-cli-and-dev-sdk-060-on-linux-x64) ·
[macOS/arm64](HISTORY.md#replay-installed-vsix-run-cancellation-on-macos-arm64) ·
[Windows/x64](HISTORY.md#replay-the-installed-vsix-050-with-cli-and-dev-sdk-060-on-windows-x64).

## In Progress

### VF06 — Full SDK 0.6.0 editor replay

[CRT producer SDK-02](https://github.com/webos21/crt/blob/main/TODO.md#sdk-02--full-sdk-060) ·
[CLI consumer P2](https://github.com/webos21/crt-cli/blob/main/TODO.md#p2--full-sdk-060-consumer)

The extension owns editor behavior, not SDK installation or build policy.
Start on the reviewed macOS SDK/CLI candidate; final replay uses the published
SDK and Full-capable CLI after P2-04.

[Linux x64 Wayland replay](HISTORY.md#replay-linux-x64-ui-and-web-launch-with-the-wayland-app-run-fix)
passed normal UI and Web launch and Run cancellation with the source-built
CLI and the signed Full SDK serial 2.

[Public CLI 0.7.0 replay on Linux x64](HISTORY.md#replay-the-installed-vsix-050-with-public-cli-070-and-full-sdk-on-linux-x64)
passed VF06-01 and VF06-02. The other hosts are VF06-03.

[Public CLI 0.7.0 replay on Windows x64](HISTORY.md#replay-the-installed-vsix-050-with-public-cli-070-and-full-sdk-on-windows-x64)
passed the same scope, with the Web application run under a short
`USERPROFILE`.

[Public CLI 0.7.0 replay on macOS arm64](HISTORY.md#replay-the-installed-vsix-050-with-public-cli-070-and-full-sdk-on-macos-arm64)
passed the same scope. VF06-03 is complete for the three hosts verified for
0.5.0; no editor code change or new VSIX was needed. Linux/aarch64 and
Windows/arm64 are not advertised.

Requirements for CRT/CLI: on Windows the Full SDK Web application fails to load
without naming the cause when its temporary directory is too long for an
AF_UNIX socket path. `crt-cli` should pass `TEMP`/`TMP` to `app-run`; CRT
`socketpair()` should cope with a long temporary directory; and
`crtweb/webview.h` should report why launching failed. The extension does not
work around this.

- [x] **VF06-01** Install VSIX 0.5.0 in a fresh profile with the reviewed CLI
  candidate and immutable Full SDK. Through Editor API 1, verify the
  installed/selected Dev vs Full state and missing or incompatible SDK diagnosis.
  Verify compilation database refresh after a Full project lock change, clangd
  using the selected SDK, and Build/Test/Run and UI/Web startup. Require
  Workspace Trust and explicit user action before acquisition. This is the
  Full scope of V2-01, V2-03 and V2-04.
- [x] **VF06-02** Replay integrated-terminal Ctrl-C and Stop Task for Full UI/Web
  Run. Verify the CLI, app, children and Web workers are gone, the next Run
  succeeds, and a separate Dev project keeps its lock, diagnostics and tasks.
- [x] **VF06-03** Repeat the installed workflow on each native editor host to
  be advertised. Record the exact VSIX, editor, clangd, CLI and SDK identities
  with the results. If editor code changes are required, qualify and publish a
  new VSIX with release metadata, CI package checks and installed public replay
  (Full release scope of V4-03). Keep the signed VSIX 0.5.0 unchanged.

## Planned

### V2 - Project UX

Input baselines:
[D2 installed-SDK acceptance](https://github.com/webos21/crt-cli/blob/main/docs/acceptance/sdk_install_acceptance.md)
for V2-01,
[bounded D3 port command replay](https://github.com/webos21/crt-cli/blob/main/docs/acceptance/sdk_install_acceptance.md#port-command-d3-linuxx86_64-2026-11-09)
for V2-02 and
[the public editor API contract](https://github.com/webos21/crt-cli/blob/3733aeb108bcad5ba45f9feec234330d5c4ddbc4/docs/reference/bootstrap_contract.md#public-editor-api-version-1)
for V2-03 and V2-04. The Full SDK scope moved to [VF06](#vf06--full-sdk-060-editor-replay).

- [ ] **V2-01** General installed SDK inventory and selection view from
  `sdk list --json`; validate the envelope for workflows beyond VF06.
- [ ] **V2-02** Port list from implemented `port list --json`; represent the current bounded
  D3 scope honestly. SQLite/libpng resolution remains CLI D4 work.
- [ ] **V2-03** Add general workspace-wide lock watching and refresh prompts
  beyond the Full project selection changes exercised in VF06.
- [ ] **V2-04** Improve recovery for structured CLI failures beyond Full
  installation and selection. Build on Project Info and the Clang problem matcher.
- Principle: SDK downloads and port builds only with user consent; honor Workspace Trust.
- Acceptance: displayed state matches actual CLI state and exact project pins.

### V3 - Debugging

Coordinate executable/debug-tool discovery with
[crt-cli D7-01](https://github.com/webos21/crt-cli/blob/main/TODO.md#d7---developer-tool-integration)
. Use the
[CRT C++ runtime ABI](https://github.com/webos21/crt/blob/main/docs/design/cxx_runtime.md)
for Windows fixture requirements. Passing runtime tests are prior evidence. Verify the
actual debugger and editor session on each advertised host. Verify any formatter or
linter scope separately under V3-04.

- [ ] **V3-01** Debugger selection (Linux: LLDB/GDB, macOS: LLDB).
- [ ] **V3-02** Executable discovery and Debug Configuration provider via a reviewed CLI
  contract; do not infer output paths from `crt.json`.
- [ ] **V3-03** Windows: choose a debugger that passes CRT ABI validation (DWARF
  exceptions, emutls, own runtime); validate before claiming support.
- [ ] **V3-04** Decide clang-format / clang-tidy integration scope.
- Acceptance: native debug acceptance per OS, with the exercised tool/runtime identities.

### Follow-up VSIX distribution

- [ ] **V4-03** Prepare the icon, extension metadata and CHANGELOG for a general
  release. Keep the existing package-content and installed-VSIX gates; a
  package required for Full compatibility is covered by [VF06](#vf06--full-sdk-060-editor-replay).

- [ ] **V4-04** Publish to Marketplace / Open VSX only when the owner asks.
  The initial 0.5.0 VSIX is already available through GitHub Releases.

### Verification tooling

Use the existing Node protocol tests as a baseline for a future reusable
editor acceptance harness. The release VSIX replay in V4-02 records native
evidence separately.

- [ ] **TEST-01** Add a focused test framework (e.g. `@vscode/test-electron`) and CLI mock for
  envelope/version/exit failures and untrusted-workspace behavior; keep real
  Extension Development Host and native CLI replay as separate gates.

### Long-term standalone Studio

Standalone scope and future gates are owned by the
[Studio staged goals](https://github.com/webos21/crt/blob/main/docs/design/crt_studio.md#5-staged-goals)
.

- [ ] **STUDIO-01** `crt-studio` stays Planned in its own repository. This extension is the
  first editor consumer of generic CLI APIs and does not replace the native IDE.
