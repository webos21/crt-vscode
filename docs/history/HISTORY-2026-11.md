# CRT for VS Code history: November 2026

This retrospective covers November 18-26. The
[original log](https://github.com/webos21/crt-vscode/blob/fd9eb308f70f6ef9a01857e0dc3a37279b7194ff/HISTORY.md#L110-L681)
keeps exact receipts; the [archive index](README.md#exact-source-and-recovery)
explains how to recover it. These are source-checkout and candidate records,
not the later installed 0.5.0 release matrix.

## Initial extension and PAL prerequisites (November 18-24)

- Initialized the Apache-2.0 repository and TypeScript scaffold. Added
  `crt.json` activation, a `crt` task provider, Build/Test/Run/Doctor,
  a status bar item and a provisional compilation database command.
  Initial typecheck and compile were not live editor acceptance.
- SDK/CLI prerequisite replays exposed Windows/x64 C shared-provider
  behavior and a Windows/arm64 port-store contention race. The producer
  corrected pure C linkage, and CLI store pressure moved from the directory
  lock to an OS file lock with takeover fixes. Retained failing baselines
  were not turned into passes. Successful macOS/Windows replays and hosted
  Integration closed those prerequisites; Linux/Windows PAL package checks
  and Unicode/stdio probes were not evidence of editor execution.

Evidence: [producer SDK split and provider replays](https://github.com/webos21/crt/blob/main/docs/acceptance/sdk_split_acceptance.md)
and [CLI compatibility](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md).

## Editor API 1 and trust (November 25)

- Replaced provisional help-text discovery with versioned capabilities,
  read-only project inspection and compiler-plan export. The parser
  validates the final envelope and the command exit status, preserving
  errors and child diagnostics. The Linux bridge audit matched four
  exported C++ argv arrays against real app and test compilation; omission
  of the test invocation invalidated the earlier comparison. Typecheck and
  all three protocol tests passed. This bridge was not a live editor run.
- The trusted workspace must select an absolute CLI path. Restricted Mode
  blocks commands and workspace overrides; opening a folder cannot acquire
  an SDK. Starting Build has separate approval, and granting trust itself
  does not start a task. Build may acquire an already pinned SDK only when
  explicitly allowed; a cancellation or open-folder control is not proof
  of a successful acquisition.

Evidence: [Editor API 1](https://github.com/webos21/crt-cli/blob/main/docs/reference/bootstrap_contract.md#public-editor-api-version-1)
and [CLI-side command acceptance](https://github.com/webos21/crt-cli/blob/main/docs/acceptance/editor_api_acceptance.md).

## Native V1 workflow and VSIX candidate (November 26)

- Linux/x86_64 live Development Host verified Build/Test/Run/Doctor, bound
  project inspection, compilation database export, Problems and real
  clangd completion/navigation. Compilation uses the CLI's SDK/LLVM policy;
  the editor adds no host include-path guess. The scoped checks closed the
  Linux V1 MVP.
- macOS/arm64 passed 54/54 and Windows/x64 passed 47/47 (14 controls
  repeated with a saved input trace) with RC setup and native clangd.
  Windows/arm64 separately exercised Restricted Mode, trusted C++ tasks,
  database export and clangd navigation. That source-checkout replay did
  not extend the installed release VSIX matrix. Linux/aarch64 ran typecheck
  and protocol tests only in the recorded editor-related handoff.
- V4-01 pinned `@vscode/vsce` 4.1.1, compiled before packaging and set
  manifest version 0.5.0. A candidate could be generated and inspected;
  clean installed profiles, the hosted packaging gate and publication
  are distinct December evidence. Do not infer Marketplace, debugging,
  alternative editor, or first-build SDK download acceptance from V1.

See the [December release closeout](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L370-L384)
and [installed host evidence](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#vsix-050-identity-and-the-verified-editor-hosts-2026-12-02)
for the published artifact.
