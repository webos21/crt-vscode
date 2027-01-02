# CRT for VS Code (`crt-vscode`)

A TypeScript extension for building, testing and running CRT C/C++ projects
from VS Code. The CRT SDK supplies runtime and compiler policy. The extension
delegates builds, SDK selection and project state to `crt-cli`.
[CRT](https://github.com/webos21/crt) · [CRT-CLI](https://github.com/webos21/crt-cli).

## Install 0.5.0

Download `crt-vscode-0.5.0.vsix` from the signed
[0.5.0 GitHub release](https://github.com/webos21/crt-vscode/releases/tag/v0.5.0).
This is a regular release, not a Marketplace or Open VSX listing.
Verify the VSIX and `SHA256SUMS` with their separate detached signatures and
the independently trusted
[publisher key](https://github.com/webos21/crt/blob/main/docs/security/publisher_signing.md).
Install the verified file with **Extensions: Install from VSIX...** in VS Code
or, if the `code` command is on your PATH:

```sh
code --install-extension crt-vscode-0.5.0.vsix
```

Install [CRT-CLI 0.7.0](https://github.com/webos21/crt-cli#download-crt-cli-070)
and select Dev SDK 0.6.0 or Full SDK 0.6.0 serial 2 for your project. Full is
opt-in and requires CLI 0.7.0 for this verified combination. Use the
`v0.6.0+windows.x64.2` Dev SDK when selecting Dev on Windows/x64.
Open a trusted folder containing `crt.json` and set `crt.cliPath` to the absolute
path of that CLI. The extension uses Editor API 1. The manifest requires
VS Code `^1.90.0`; the exact tested versions are in [STATUS](STATUS.md).

The signed VSIX 0.5.0 is verified with CLI 0.7.0 and Full SDK on
**Linux/x86_64 (Wayland), macOS/arm64 and Windows/x64**. The Windows Web
replay used a short temporary path. Linux/aarch64 and Windows/arm64 are
not qualified editor hosts for this release.
[Full replay](STATUS.md#verified-editor-hosts-full-sdk) ·
[Earlier CLI/Dev SDK 0.6.0 replay](STATUS.md#verified-editor-hosts-dev-sdk).
The later Windows SDK/CLI fixes are not in this tested public combination.
[Status](STATUS.md) · [Work queue](TODO.md) · [History](HISTORY.md) ·
[Monthly archive](docs/history/README.md).

## Works Today

The extension provides:

- Workspace activation for `crt.json` and a `crt` task provider.
- `CRT: CLI Info`, also available from the CRT status bar item, shows the
  selected executable's absolute path, version and editor API 1 compatibility
  in the CRT output channel. The status bar shows the last verified version
  and its tooltip shows the executable path.
- `CRT: Build`, `CRT: Test`, `CRT: Run` and `CRT: Doctor` commands verify the
  selected executable before launching a task. Doctor uses project scope.
  Clang source errors and warnings from Build, Test and Run appear in Problems.
- `CRT: Project Info` summarizes the SDK, target, lock and missing
  prerequisites alongside the read-only CLI report in the CRT output
  channel. `CRT: Export compile_commands.json` writes the compilation
  database through the CLI. Both commands require editor API 1.
- Workspace Trust checks and separate approval for starting Build. Opening a
  folder does not acquire an SDK.

The installed VSIX passed Build, Test, Run and Doctor with C and C++ projects,
as well as with Full SDK UI and Web applications.
The editor replays also passed application Run cancellation using Ctrl-C in the
integrated terminal and CRT Run task terminal, and VS Code Stop Task.
[Verified workflows](STATUS.md#verified-editor-hosts-full-sdk).

## clangd

Use CRT-CLI 0.7.0 or another CLI verified to provide Editor API 1. `CRT: Project Info` can
diagnose an unresolved project. Configure its SDK and LLVM tools explicitly
before exporting a database. Run `CRT: Export compile_commands.json` again
to refresh it after changing the build inputs. clangd discovers the default
file in the project root. For a custom directory, retain the filename
`compile_commands.json` and choose **Configure clangd** after export. CRT can
create `.clangd` with the database directory or tell you which entry to set
in an existing configuration. The export offers **Find clangd** when the
clangd extension is absent.
[Public CLI contract](https://github.com/webos21/crt-cli/blob/3733aeb108bcad5ba45f9feec234330d5c4ddbc4/docs/reference/bootstrap_contract.md#public-editor-api-version-1).

The installed-VSIX replays verified the compilation database and clangd
integration on the three listed hosts with their recorded tools. Debugging,
Cursor and VSCodium are not part of the release scope.
[Editor evidence](STATUS.md#verified-editor-hosts-full-sdk) · [Planned work](TODO.md#planned).

## Development

```bash
npm ci
npm run typecheck
npm test
```

`npm run package` builds a VSIX for local testing. A rebuild can produce
different archive bytes; install the signed release file when testing 0.5.0.

In VS Code, press F5 using **Run Extension** to start the Extension
Development Host. Open a trusted folder containing `crt.json` and set
`crt.cliPath` to the absolute path of your chosen CLI. Configure the project
with its selected Dev or Full SDK and LLVM tools using the CLI guide. With a pinned
`sdk_source` in `.sdk.json`, the first build can download and install that SDK.
CRT asks for Build approval at launch, including for a `crt` build task from
`tasks.json`. Build approval is separate from Workspace Trust and VS Code's
permission to run automatic tasks. CRT commands and tasks require a trusted
workspace.
[CLI releases](https://github.com/webos21/crt-cli#download-crt-cli-070) ·
[CLI project setup](https://github.com/webos21/crt-cli#try-the-local-workflow).

## Related Repositories

| Repository | Role |
| --- | --- |
| [crt](https://github.com/webos21/crt) | Runtime and SDK production |
| [crt-cli](https://github.com/webos21/crt-cli) | SDK, build and port engine and public command contracts |
| [crt-examples](https://github.com/webos21/crt-examples) | Standalone Dev/Full projects and Showcase to open in the editor |
| [crt-studio](https://github.com/webos21/crt-studio) | Long-term standalone CRT-native IDE |

License: Apache-2.0 ([LICENSE](LICENSE)).
