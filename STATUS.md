# Project Status

Reviewed on **2026-12-31** at extension `9620198`, with CRT-CLI `9bac4ad`
and CRT `526acbf4` as reference checkouts. This snapshot summarizes recorded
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

## Verified Editor Hosts: Full SDK

The signed VSIX 0.5.0 was installed with public CRT-CLI 0.7.0 and the signed
Full SDK 0.6.0 serial 2, next to a Dev SDK 0.6.0 control project. VF06-01
through VF06-03 are complete for the three advertised editor hosts. No
extension change or new VSIX was needed.

| Editor host | VS Code | clangd | Full SDK content and evidence |
| --- | --- | --- | --- |
| Linux/x86_64 (Wayland) | 1.151.1 | 21.1.8 | `5e6b230d7347...`, [UI/Web replay](HISTORY.md#replay-the-installed-vsix-050-with-public-cli-070-and-full-sdk-on-linux-x64) |
| macOS/arm64 | 1.151.1 | Apple 21.0.0 | `11157cc67de5...`, [104/104 checks](HISTORY.md#replay-the-installed-vsix-050-with-public-cli-070-and-full-sdk-on-macos-arm64) |
| Windows/x64 | 1.151.1 | 22.1.8 | `fac090110384...`, [UI/Web replay (short temp path)](HISTORY.md#replay-the-installed-vsix-050-with-public-cli-070-and-full-sdk-on-windows-x64) |

On each host the replay covered Workspace Trust, missing and mismatched SDK
diagnosis, Build/Test/Run/Doctor for UI and Web applications, the compilation
database, clangd against the selected SDK, and application Run cancellation
with Ctrl-C and Stop Task. The Dev control kept its own selection and lock.
Each record states its own inputs, check scope and harness. Receipts are local
to the replay hosts and are not committed.

## Verified Editor Hosts: Dev SDK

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
- On Windows the Full SDK Web application fails to load, without naming the
  cause, when its temporary directory is too long for an AF_UNIX socket path.
  CRT owns the [transport](https://github.com/webos21/crt/blob/main/TODO.md#consumer-driven-crtpal-extensions)
  and [Web diagnostics](https://github.com/webos21/crt/blob/main/TODO.md#upper-runtime-extensions);
  CRT-CLI owns [passing `TEMP`/`TMP`](https://github.com/webos21/crt-cli/blob/main/TODO.md#d5---application-workflow).
  Long temporary directories were not exercised on macOS.
- The Linux CRT-CLI 0.7.0 replay observed that Build does not say how to
  recover when `.crt/local.json` remains and `crt.lock` is `unresolved`.
- The compilation database is refreshed by an explicit export command, not
  automatically.
- On macOS, closing the application window by hand was not exercised.
- Cancellation coverage is for application Run. Build, Test and port jobs, and
  physical keyboard input and shortcut mapping on Windows, are outside those
  editor cancellation replays.
- Cursor, VSCodium, remote or web editors, debugger workflows and first-build
  SDK acquisition inside the editor are not covered by the release replays.
- No Marketplace or Open VSX listing. Publisher signatures are verified
  separately from VS Code; the editor does not validate them.
- The 0.5.0 release queue and the VF06 Full SDK replay are complete. The icon,
  extension metadata and CHANGELOG (V4-03) belong to the next candidate.
  Broader project UX and debugging stay
  [planned](TODO.md#planned).
