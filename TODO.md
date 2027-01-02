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

[Completed VSIX 0.5.0 release](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L370-L384) ·
[Native replay and hosted gate](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L390-L402).

[Completed installed VSIX 0.5.0 replay with CLI and Dev SDK 0.6.0](STATUS.md#verified-editor-hosts-dev-sdk) ·
[Linux/x86_64](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L308-L352) ·
[macOS/arm64](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L273-L305) ·
[Windows/x64](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L235-L272).

[Completed Full SDK 0.6.0 editor replay (VF06-01 through VF06-03)](STATUS.md#verified-editor-hosts-full-sdk).

## In Progress

No active Full SDK 0.6.0 editor release work. Follow-ups are in [Planned](#planned).

## Planned

### V2 - Project UX

Input baselines:
[D2 installed-SDK acceptance](https://github.com/webos21/crt-cli/blob/main/docs/acceptance/sdk_install_acceptance.md)
for V2-01,
[bounded D3 port command replay](https://github.com/webos21/crt-cli/blob/main/docs/acceptance/sdk_install_acceptance.md#port-command-d3-linuxx86_64-2026-11-09)
for V2-02 and
[the public editor API contract](https://github.com/webos21/crt-cli/blob/3733aeb108bcad5ba45f9feec234330d5c4ddbc4/docs/reference/bootstrap_contract.md#public-editor-api-version-1)
for V2-03 and V2-04. The bounded Full SDK scope passed under
[VF06](STATUS.md#verified-editor-hosts-full-sdk).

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
  release. Keep the existing package-content and installed-VSIX gates.
  [VF06](STATUS.md#verified-editor-hosts-full-sdk) did not require a new VSIX.

- [ ] **V4-04** Publish to Marketplace / Open VSX only when the owner asks.
  The initial 0.5.0 VSIX is already available through GitHub Releases.

### Verification tooling

Use the existing Node protocol tests as a baseline for a future reusable
editor acceptance harness. The release VSIX replay in V4-02 records native
evidence separately.

Repeat the installed Windows Web launch and cancellation checks when a
signed SDK and CLI containing the merged fixes are available
([CRT TMP-03](https://github.com/webos21/crt/blob/main/TODO.md#windows-long-temp-public-replay)).
Keep the [short-path VF06 control](docs/history/HISTORY-2026-12.md#full-sdk-editor-replay)
and include a long temporary directory. The extension does not replace
transport or environment policy. Require a native installed replay before
advertising another editor host.

- [ ] **TEST-01** Add a focused test framework (e.g. `@vscode/test-electron`) and CLI mock for
  envelope/version/exit failures and untrusted-workspace behavior; keep real
  Extension Development Host and native CLI replay as separate gates.

### Long-term standalone Studio

Standalone scope and future gates are owned by the
[Studio staged goals](https://github.com/webos21/crt/blob/main/docs/design/crt_studio.md#5-staged-goals)
.

- [ ] **STUDIO-01** `crt-studio` stays Planned in its own repository. This extension is the
  first editor consumer of generic CLI APIs and does not replace the native IDE.
