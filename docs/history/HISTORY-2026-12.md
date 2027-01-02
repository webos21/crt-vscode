# CRT for VS Code History: December 2026

[Monthly archive](README.md) · [Original December log, lines 12-476](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L12-L476).
Exact editor, clangd and host input details remain in the original replays.

## VSIX 0.5.0 release and hosted checks

The signed architecture-independent VSIX 0.5.0 was published from `6531d29`.
The public download matched the staged bytes, both detached signatures
verified, and the exact archive installed into an empty profile. It is a
GitHub release, not a Marketplace or Open VSX listing. V4-02 closed the
native installed and hosted packaging gates with separate evidence.
Documentation-only changes now skip the native matrix while still running
the required CI gate. CI packaging is not an installed editor replay and
does not reproduce the published archive identity.
[Release and gate detail](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L353-L475).

## Dev SDK and CLI 0.6.0 replay

The unchanged signed VSIX was exercised on Linux/x86_64, macOS/arm64 and
Windows/x64 using the respective public Dev SDK and CLI 0.6.0, including
the signal-corrected Windows SDK. The installed workflow exercised
C/C++, editor diagnosis and compilation database export. Ctrl-C and Stop
Task cleaned up the owned application tree without changing the lock;
the next Run succeeded. General build/test/port cancellation and debugger
work were outside the recorded acceptance.
[Original Dev replay evidence](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L233-L352).

## Full SDK editor replay

VF06 qualified the same VSIX 0.5.0 with the signed public CLI 0.7.0 and Full
SDK 0.6.0 serial 2 on Linux/x86_64 (Wayland), macOS/arm64 and Windows/x64.
No editor code change or new VSIX was needed. Checks covered trust/consent,
SDK diagnosis, explicit compilation database export, clangd, UI/Web desktop
startup and application Run cancellation with an unchanged Dev control lock.
Linux/aarch64 and Windows/arm64 were not advertised as installed editor hosts.

- [macOS/arm64](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L14-L71):
  104 checks passed with VS Code 1.151.1 and Apple clangd 21.0.0. Local
  release copies matched public bytes. Closing the window by hand and long
  temporary paths were not exercised.
- [Windows/x64](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L72-L131):
  Web was verified with a short temp path. The first diagnosis blamed the
  SDK path, but the harness had also lengthened `USERPROFILE`. CLI 0.7.0
  dropped `TEMP`/`TMP`, and the falling-back temp path overflowed the
  AF_UNIX bound. A separate long `TMPDIR` failure and very long install file
  names were observed. Do not apply the passing short-path result to them.
- [Linux/x86_64](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L132-L166):
  Verified the public CLI and signed SDK on Wayland in an isolated editor
  profile. The earlier source-built CLI replay isolated Wayland environment
  forwarding, not a limitation of the later published CLI.
