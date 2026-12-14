# Project Status

Reviewed on **2026-12-14** at extension `8ccdf36`, with CRT-CLI `addba79`
and CRT `638eacb7` as reference checkouts. This snapshot summarizes recorded
evidence for the published VSIX and its verified CLI and SDK combinations.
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

The same signed VSIX 0.5.0 was installed with public CRT-CLI 0.6.0 and signed
Dev SDK 0.6.0 (`dev` at `02-cxx`, Editor API 1).

| Editor host | VS Code | clangd | Dev SDK and workflow evidence |
| --- | --- | --- | --- |
| Linux/x86_64 | 1.150.0 | 21.1.8 | `v0.6.0+linux.x64`, [40/40 checks and Run cancellation](HISTORY.md#replay-the-public-vsix-050-with-cli-and-dev-sdk-060-on-linux-x64) |
| macOS/arm64 | 1.150.0 | Apple 21.0.0 | `v0.6.0+macos.arm64`, [43/43 checks](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#macos-arm64-installed-vsix-050-with-cli-060-2026-12-13) and [Run cancellation](HISTORY.md#replay-installed-vsix-run-cancellation-on-macos-arm64) |
| Windows/x64 | 1.149.0 and 1.150.0 | 22.1.8 | `v0.6.0+windows.x64.2`, [C/C++ workflows and Run cancellation](HISTORY.md#replay-the-installed-vsix-050-with-cli-and-dev-sdk-060-on-windows-x64) |

The installed replays cover the explicit CLI path, Workspace Trust, build
approval, explicit SDK installation, Build/Test/Run/Doctor, the compilation
database and clangd integration. On each host, both rounds of all three
application Run cancellation cases passed. Ctrl-C in the integrated terminal
and CRT Run task terminal cleaned up the owned application tree, as did Stop
Task. The project lock stayed intact and the next Run succeeded.

Exact tool and artifact identities remain in the host records and the
[compatibility ledger](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#windowsx64-installed-vsix-050-with-cli-060-2026-12-14).
The earlier [CLI and SDK 0.5.0 replay](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#vsix-050-identity-and-the-verified-editor-hosts-2026-12-02)
retains its original scope.
[Editor API contract](https://github.com/webos21/crt-cli/blob/main/docs/reference/bootstrap_contract.md#public-editor-api-version-1).

The required hosted CI gate passes typecheck, three protocol tests and VSIX
packaging on Linux, macOS and Windows. Those are packaging checks, not another
installed editor replay; CI archive bytes differ from the published VSIX.
[CI and native verification](HISTORY.md#close-v4-02).

## Limits and Follow-up

- Linux/aarch64 and Windows/arm64 are not qualified installed-VSIX hosts
  for 0.5.0. Earlier source or protocol checks do not extend the release matrix.
- Cancellation coverage is for application Run. Build, Test and port jobs, and
  physical keyboard input and shortcut mapping on Windows, are outside those
  editor cancellation replays.
- Cursor, VSCodium, remote or web editors, debugger workflows and first-build
  SDK acquisition inside the editor are not covered by the release replays.
- No Marketplace or Open VSX listing. Publisher signatures are verified
  separately from VS Code; the editor does not validate them.
- The 0.5.0 queue is closed. The icon, extension metadata and CHANGELOG
  (V4-03) belong to the next candidate. Broader project UX and debugging stay
  [planned](TODO.md#planned).
