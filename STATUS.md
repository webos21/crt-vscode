# Project Status

Reviewed on **2026-12-02** at extension `fd9eb30`, with CRT-CLI `f5e466c`
and CRT `9ab11eda` as reference checkouts. This reviews existing evidence,
not a new editor or native run.
[Work queue](TODO.md) · [Completed work](HISTORY.md).

## Released: CRT for VS Code 0.5.0

The regular [GitHub release `v0.5.0`](https://github.com/webos21/crt-vscode/releases/tag/v0.5.0)
was published on 2026-12-02 from `6531d29`. The single architecture-independent
`crt-vscode-0.5.0.vsix` is 18,037 bytes, with SHA-256
`5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`.
The downloaded VSIX and `SHA256SUMS` matched the staged files, their detached
publisher signatures verified, and VS Code installed the exact file into an
empty profile. The downloaded archive is the verified candidate, not a
repackaging of it.
[Publication record](HISTORY.md#publish-the-050-vsix-r05-06).

## Verified Editor Hosts

The same installed VSIX was exercised with the released native CRT-CLI 0.5.0
and signed Dev SDK 0.5.0 (Editor API 1, SDK `dev` at `02-cxx`).

| Editor host | VS Code | clangd | Recorded checks |
| --- | --- | --- | --- |
| Linux/x86_64 | 1.148.0 | 21.1.8 | 40 |
| macOS/arm64 | 1.148.0 | Apple 21.0.0 | 43 |
| Windows/x64 | 1.147.0 | 22.1.8 | 52 |

The [compatibility ledger](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#vsix-050-identity-and-the-verified-editor-hosts-2026-12-02)
owns the exact VSIX, CLI, SDK, OS and tool identities. The installed replays
cover the explicit CLI path, Workspace Trust, build approval, no SDK
acquisition on open, Build/Test/Run/Doctor, the compilation database and
clangd integration. Editor API 1 uses the CLI's versioned capabilities,
project information and compilation-database export rather than inferring
the build configuration.
[Editor API contract](https://github.com/webos21/crt-cli/blob/main/docs/reference/bootstrap_contract.md#public-editor-api-version-1).

The required hosted CI gate passes typecheck, three protocol tests and VSIX
packaging on Linux, macOS and Windows. Those are packaging checks, not another
installed editor replay; CI archive bytes differ from the published VSIX.
[CI and native verification](HISTORY.md#close-v4-02).

## Limits and Follow-up

- Linux/aarch64 and Windows/arm64 are not qualified installed-VSIX hosts
  for 0.5.0. Earlier source or protocol checks do not extend the release matrix.
- Cursor, VSCodium, remote or web editors, debugger workflows and first-build
  SDK acquisition inside the editor are not covered by the release replays.
- No Marketplace or Open VSX listing. Publisher signatures are verified
  separately from VS Code; the editor does not validate them.
- The 0.5.0 queue is closed. The icon, extension metadata and CHANGELOG
  (V4-03) belong to the next candidate. Broader project UX and debugging stay
  [planned](TODO.md#planned).
