# HISTORY: CRT for VS Code Completed Work

Dated record of completed work, newest first. [TODO](TODO.md) owns the active
and planned queue. [STATUS](STATUS.md) summarizes the evidence at its review
baseline. Entries link to the source revision and relevant acceptance evidence
and state the scope of the checks performed.

This file keeps the current month's detailed entries.
[November](docs/history/HISTORY-2026-11.md) is summarized in the
[monthly archive](docs/history/README.md), with original Git records.

## 2026-12-31

### Replay the installed VSIX 0.5.0 with public CLI 0.7.0 and Full SDK on macOS arm64

The signed public VSIX 0.5.0
(`5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`) was
installed into an isolated VS Code 1.151.1 arm64 profile on macOS 27.2.1
(26B131) with Xcode 27.3 (27C47), Apple clangd 21.0.0 and clangd extension
0.6.0. Extension source revision `4dd80ac` was checked out; the replay used the
published archive, not a rebuild. `crt.cliPath` pointed to the public
[CLI 0.7.0](https://github.com/webos21/crt-cli/releases/tag/v0.7.0%2Bmacos.arm64)
executable (`b726c19dce5306520b4ceeb7993b609a519cdc0f215cf84cfaa5b206ec5f90e0`,
archive `1e0b5a68aa02c51ea191c1b372a0c45f90918597b62eb01443ed3eadd253f687`).
The inputs were retained local copies whose digests match the public release
assets; nothing was downloaded. The VSIX, CLI archive and Full SDK serial 2
publisher signatures verified. The Full SDK (content `11157cc67de5...`) and
Dev SDK 0.6.0 (`0a60afc9e65b...`) were installed with `sdk install`, not
`sdk acquire`. The Dev SDK install checked the manifest digest only, because no
local signature copy was available. Both SDKs verified again afterwards.

All 104 recorded checks passed.

- Trust and consent: in Restricted Mode the seven CRT commands started no task
  or CLI process and changed nothing. Canceling the Build approval started no
  process.
- Diagnosis: an unknown SDK identity and a Dev SDK selected for a Full project
  each failed Build with the lock unresolved, and export wrote no database.
  With the locked Full SDK removed, Project Info reported `incompatible` and
  Build failed with an unchanged lock. Build passed after restoring it.
  Failure messages were read by running the same CLI command directly.
- UI and Web: cold Build, Doctor, Test and a warm Build that reused every
  action passed. The UI test presented 24 frames with pixel and scripted input
  checks; the Web test passed HTML load, pixel and JavaScript checks. Export
  after adding a source added one database entry (explicit command), only the
  Full SDK appeared in the arguments, and clangd resolved SDK headers there
  with no error on `main`.
- Cancellation: for both apps, integrated-terminal Ctrl-C, CRT Run task terminal
  Ctrl-C and Stop Task passed twice each with a visible window. The Web tree
  included `crtweb_host`, `WebProcess` and `NetworkProcess`. Ctrl-C returned
  130; Stop Task gave no numeric exit code. No owned process survived, an
  unrelated process stayed alive, the lock was unchanged and the next Run
  exited 0. Ctrl-C was injected through the workbench debugging protocol.
- Dev control: Build, Doctor, Test, Run and warm Build passed, the database used
  only the Dev SDK, and clangd resolved `<stdio.h>` in it.

Fixtures wrap the SDK `ui-basic` and `web-browser` examples. A marker file makes
Run use their scripted mode, so the recovery Run exits by itself. Exiting after
a user closes the window was not exercised. The Web application ran with the
host's 49-character `TMPDIR` passed to VS Code and a 105-character SDK
directory. Long temporary directories, the Windows limit recorded below, were
not exercised here. A first attempt stopped when the harness listed tasks in
Restricted Mode and VS Code raised its own trust prompt; the replay was rerun
with that probe removed.

Receipts and the harness are under `out/vf06-public-cli-070-macos-arm64/`
(local, not committed; checks SHA-256
`5c311a21f68e07281e7089737fa14f58f8259e5efd750d598496864cdc496e25`). This covers
macOS arm64. With the Linux x64 and Windows x64 entries below, the three hosts
verified for 0.5.0 have passed VF06.

### Replay the installed VSIX 0.5.0 with public CLI 0.7.0 and Full SDK on Windows x64

Extension source was not involved: the signed public VSIX 0.5.0
(`5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`) was
installed into isolated VS Code 1.151.1 x64 profiles on Windows 11 (build
26100) with LLVM and clangd 22.1.8 and clangd extension 0.6.0. The CLI is the
signature-verified public
[CLI 0.7.0](https://github.com/webos21/crt-cli/releases/tag/v0.7.0%2Bwindows.x64)
archive (`04672dceba2840a089787b0f9040017cb12a84e0a201e84665b4dd99191fa404`,
executable `fdfb3d58652e803027477961fde58b56c9ee3bf270855ae31d4f176f75387aac`).
The signed public Full SDK 0.6.0 serial 2 (content `fac090110384...`) and Dev
SDK 0.6.0 (`0f6e1a9c8fc4...`) were installed with `sdk install` from
downloaded archives with publisher signature verification; this replay did
not use `sdk acquire`. Both SDKs verified again afterwards. A helper extension
issued the CRT commands; the Workspace Trust and Build approval buttons were
clicked in the workbench.

- Trust and consent: in Restricted Mode all seven CRT commands launched no
  task and changed nothing. Canceling the Build approval started no process.
- Diagnosis: an unknown SDK identity and a Dev SDK selected for a Full
  project each failed Build with a specific message and left the lock
  unresolved; export produced no database. With the locked Full SDK removed
  from the store, Project Info reported `incompatible` and Build failed with
  an unchanged lock. Build passed after restoring it.
- UI: Build, Doctor, Test (24 presented frames, pixel and scripted input
  checks) and a warm Build passed. Run opened the application window and
  exited 0 when it was closed. Export after adding a source refreshed the
  database from two to three entries (explicit command, not automatic), and
  clangd resolved headers in the Full SDK.
- Web: Build, Doctor, Test, a warm Build and Run passed with a visible window
  and `crtweb_host`, `WebProcess` and `NetworkProcess`; clangd used the Full
  SDK. These Web results use a short `USERPROFILE` (see the limit below).
- Cancellation: for both apps, integrated-terminal Ctrl-C, CRT Run task
  terminal Ctrl-C and Stop Task passed twice each. Ctrl-C returned 130; Stop
  Task gave Windows exit 1 and no editor exit code. No owned process survived,
  an unrelated process stayed alive, the lock was unchanged and the next Run
  exited 0. Ctrl-C was sent with VS Code's terminal sequence command, not a
  physical key.
- Dev control: Build, Doctor, Test and Run passed, the database used only the
  Dev SDK, and clangd resolved `<stdio.h>` in it.

Observed limit (corrected 2026-12-31): the first record blamed the length of
the SDK directory. That was wrong: the harness set `USERPROFILE` to the SDK
store, so both paths grew together. With a short `USERPROFILE`, `crt-cli test`
passed from the 106-character SDK directory. The limit is the Windows temporary
directory. CLI 0.7.0 does not pass `TEMP`/`TMP` to the application, so
`GetTempPath` falls back to `USERPROFILE`, and the CRT `socketpair()` cannot
create its socket there once the path exceeds the 108-byte AF_UNIX limit. A
probe succeeded with a 64-character temporary directory and failed with 76 and
100 characters. The Web Test then reports `load=FAIL pixels=FAIL script=FAIL`
with no cause. Adding `TEMP`/`TMP` to a direct run made it pass under a long
`USERPROFILE`. Separately, `crtweb/webview.h` returns failure when `TMPDIR` is
93 characters or longer. An ordinary user profile is much shorter than either
limit. A considerably longer SDK directory did fail during `sdk install`
because a file name was too long.

Receipts and the harness are under `out/vf06-public-cli-070-windows-x64/`
(local, not committed); the short-path stores are under `C:\crt-replay\vf06a`.
This covers Windows x64. Other native hosts remain under VF06-03.

### Replay the installed VSIX 0.5.0 with public CLI 0.7.0 and Full SDK on Linux x64

The signed public VSIX 0.5.0
(`5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`) ran in a
private VS Code 1.151.1 x64 profile on Ubuntu 26.04.1 Wayland with clangd
21.1.8. It used the signature-verified public
[CLI 0.7.0](https://github.com/webos21/crt-cli/releases/tag/v0.7.0%2Blinux.x64)
archive (`1eca8a5859b4f0839a27618d8ede07bb40db41fbeaa3e9bebeb0d27afeae736f`,
executable `ec777a947fc9220ed83c0122eb3e05e7a6f48d277874abaa802aa4185e4ffc9d`).
The CLI acquired the signed public Full SDK 0.6.0 serial 2 (content
`5e6b230d7347...`) into an empty store, beside Dev SDK 0.6.0
(`7c6ee50d6d2e...`). Both SDKs verified again after the replay.

- Diagnosis: an unknown SDK identity and a Dev SDK selected for a Full
  project each failed Build with a specific message and left the lock
  unresolved; export produced no database. Removing the locked Full SDK from
  the store gave Project Info state `incompatible`, a failing Build and an
  unchanged lock. Build passed again after restoring it.
- Compilation database: export after the first lock binding and again after a
  source was added both used the Full SDK (4, then 5 entries). Export is an
  explicit command; nothing refreshes it automatically.
- UI and Web: Workspace Trust, Doctor, Build, Test and Run passed. Ctrl-C
  returned 130 and Stop Task ended each app; app, child and Web worker
  processes exited and the next Run succeeded with the same lock. Warm Build
  passed and clangd loaded the database with the installed SDK.
- Dev control: Doctor, Build, Test, Run and warm Build passed with its own
  lock unchanged, and clangd used the Dev SDK.

Observed CLI limit: with `.crt/local.json` present and `crt.lock` returned to
`unresolved`, Build reports only `unsupported/unresolved project lock`. The
message does not say how to recover.

Receipts and the harness are under `out/vf06-public-cli-070-linux-x64/`. This
covers Linux x64. The other native hosts remain under VF06-03.

## 2026-12-29

### Replay Full SDK 0.6.0 serial 2 with the installed VSIX on Linux x64

Installed the signed public [VSIX 0.5.0](https://github.com/webos21/crt-vscode/releases/tag/v0.5.0)
in a private VS Code 1.151.1 x64 profile on Ubuntu 26.04.1 LTS with GNOME
Wayland, LLVM and clangd 21.1.8, and the clangd extension 0.6.0. The
archive SHA-256 is `5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`.
The installed extension files matched the archive after removing VS Code's
package metadata.
The profile pointed directly to the Full-capable
[CLI stage-2 candidate](https://github.com/webos21/crt-cli/actions/runs/52191300191),
build commit `1bca6b8cf05994039431fad5ea5d3f55ec78e366`, executable SHA-256
`fb99c236aeb7408b8f9a26fd41570575004cd35e5194b0970ee4c054d8415708`.
The [public Linux x64 Full SDK serial 2](https://github.com/webos21/crt/releases/tag/v0.6.0%2Bfull.linux.x64.2)
was installed explicitly through the CLI. The
[CLI replay](https://github.com/webos21/crt-cli/blob/75dccc370696e8f9581700455772ccf1154436f0/docs/acceptance/sdk_install_acceptance.md#public-full-sdk-060-serial-2-on-linux-x64-p2-03)
owns the signed installation and exact SDK pins.

Both projects built in the installed VSIX after Workspace Trust and Build
approval. Their default visible launches failed because the CLI child
environment omitted `XDG_RUNTIME_DIR` and `WAYLAND_DISPLAY`. A control
added the two variables and ran the same binaries successfully. The
subsequent editor replay supplied the variables from test fixtures.

- UI Build, Test and Run passed with 24 presented frames and successful
  pixel and scripted input checks. Web Build, Test and Run passed with
  a visible window and successful HTML load, pixel and JavaScript checks.
- Ctrl-C in each CRT Run task terminal returned 130. Stop Task ended both
  tasks. The CLI and applications exited, including the Web host,
  WebProcess and NetworkProcess. Each subsequent Run exited 0 with the
  same project lock.
- The VSIX exported two compilation database entries per Full project.
  clangd used the installed Full SDK. Warm Build reused both actions
  for each project. The Dev control passed Doctor, Build, Test and Run
  with the Dev selection and unchanged lock.

Local reports are under `out/vf06-full-060-2-linux-x64/results/`.
This candidate replay covers the tested Linux x64 profile and fixtures.
The follow-up below records normal visible launch with the source-built CLI.

### Replay Linux x64 UI and Web launch with the Wayland app-run fix

The signed public VSIX 0.5.0 ran in a fresh VS Code 1.151.1 x64 profile
on the same Ubuntu 26.04.1 Wayland host with clangd 21.1.8. The modified
CLI was built locally from `057ca3cce04e46dd4656750da17b6df558a67a6d` with
executable SHA-256
`b6b0f170c6a3224ddd5c224ce86c5611086a09c5cbe14f4f88ef477949e6127d`.
The CLI acquired the same signed public Full SDK 0.6.0 serial 2 in an
empty store. Both applications ran with the normal editor task environment.
The CLI supplied the Wayland variables to the child processes.

- UI presented 24 frames and passed pixel and scripted input checks.
  Web displayed a native window and passed HTML load, pixel and JavaScript
  checks. Both Build and Test tasks passed.
- Ctrl-C returned 130 for both apps. Stop Task ended both tasks.
  The CLI, apps and Web workers exited. Each subsequent Run succeeded
  and each warm Build reused two actions with the same lock.
- The VSIX exported the compilation databases and clangd used the
  installed Full SDK. The Dev control retained its lock and task results.

The [CLI acceptance record](https://github.com/webos21/crt-cli/blob/75dccc370696e8f9581700455772ccf1154436f0/docs/acceptance/sdk_install_acceptance.md#linux-wayland-app-run-follow-up)
owns the app-run contract and candidate identity. Editor receipts are in
`out/vf06-full-060-2-wayland-linux-x64/results/`. The final public
CLI/VSIX replay is tracked in VF06.

## 2026-12-14

### Replay the installed VSIX 0.5.0 with CLI and Dev SDK 0.6.0 on Windows x64

The signed public [VSIX 0.5.0](https://github.com/webos21/crt-vscode/releases/tag/v0.5.0)
(`5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea`) was installed in
an isolated Windows 11 24H2 x64 profile. All nine installed payload files matched the
archive after removing the installer's package metadata. The extension used the public
[CLI 0.6.0](https://github.com/webos21/crt-cli/releases/tag/v0.6.0%2Bwindows.x64) executable
(`9545ea4350bbca7a026aaf6b378f506a243dac88d57c2ff64f76aa318680c2a8`) directly with Editor API 1.
The private SDK store held signed Dev SDK `v0.6.0+windows.x64.2` from CRT `3d051f66`,
with content `0f6e1a9c8fc4ebd256aaa2db30fe3840b4acb32e404bc265dbb2a80215035bf0`.

In VS Code 1.149.0, Restricted Mode blocked all seven CRT commands without a task launch
or lock change. Trusting the workspace and canceling Build left the SDK store empty.
After explicit signed SDK installation, the C project passed Build, Doctor, Test, Run and
a warm Test that reused all build steps. In VS Code 1.150.0, a fresh C++ project passed
approved cold and warm Build, Doctor, Test and Run. Warm Build reused all three steps.
Both compilation databases matched four compiler argument arrays from editor tasks.
LLVM clangd extension 0.6.0 with clangd 22.1.8 resolved the installed SDK's `<stdio.h>`
on both fixtures and the C++ project definition.

On VS Code 1.150.0 x64, both rounds of each application Run cancellation path passed.

| Cancellation path | Result in both rounds |
| --- | --- |
| Integrated terminal running the pinned CLI | VS Code and the CLI reported exit `130`. |
| Integrated terminal of the installed extension's CRT Run task | The CLI exited `130`, and VS Code recorded task exit `130`. |
| VS Code Stop Task on the sole active CRT Run task | Windows reported process exit `1`. The editor reported task end with no numeric exit code. |

The test sent `U+0003` through the [VS Code terminal input command](https://code.visualstudio.com/docs/terminal/advanced#_custom-sequence-keyboard-shortcuts).
This exercises the integrated terminal input and native process cancellation. A physical
key press and the desktop shortcut mapping were outside this replay. Every case observed the
CLI and three nested application processes before cancellation and zero owned survivors
afterward. An unrelated process survived, `crt.lock` was unchanged, and the next CRT Run
exited `0`. The check covers application Run cancellation.

Raw results are in the CLI workspace under `out/w6e/logs/`. The `cancellation-150.json`
index SHA-256 is `ed8c342253730df796ef065d9d70f9992525771f1959d0024d8c9c017f24c726`.

### Replay installed VSIX Run cancellation on macOS arm64

Reinstalled the signed public [VSIX 0.5.0](https://github.com/webos21/crt-vscode/releases/tag/v0.5.0)
(`5eeaeab4...1fea`) in a clean VS Code 1.150.0 arm64 profile on macOS 27.2.1
(26B131), Xcode 27.2 (27B52). The nine installed VSIX payload files matched the
archive apart from VS Code's install metadata. `crt.cliPath` pointed directly
to the verified [CLI 0.6.0](https://github.com/webos21/crt-cli/releases/tag/v0.6.0%2Bmacos.arm64)
executable (`1ab879a5...4f33`), without a recording wrapper. The
[Dev SDK 0.6.0](https://github.com/webos21/crt/releases/tag/v0.6.0%2Bmacos.arm64)
installed with `signature_verified`; the project lock selected SDK content
`0a60afc9...ff32` and contract `4996fc76...361e` from that private SDK store.

Two rounds passed all three actions in the real VS Code workbench:

| Action during Run | Result in both rounds |
| --- | --- |
| Ctrl-C in the integrated Bash terminal | The shell received CLI exit code 130. |
| Ctrl-C in the CRT Run task terminal | VS Code reported process exit code 130 and ended the task. |
| Stop Task via the Terminate Task picker | Selecting `crt: run` ended and removed the task. VS Code supplied no numeric exit code. |

Before each action, the CLI, C program and its forked child were verified live.
After each action, all three were gone, an unrelated `sleep` survived,
`crt.lock` was byte-identical, and a new VS Code Run exited 0. This covers
application Run, not editor cancellation during a build, test or port execution.
Cold Build, Doctor, Test, Run and warm Build passed for both C and C++ in the
fresh editor profile. Each warm build reused three steps, executed none and
preserved its SDK lock. Each exported compilation database contained four
entries. The [earlier installed-VSIX workflow](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#macos-arm64-installed-vsix-050-with-cli-060-2026-12-13)
separately passed 43/43, including Workspace Trust and clangd. Local cancellation
receipts and the driver are in CRT's ignored `out/vsix-macos-cancel-20261214.fxH64F/`
(`logs/cancellation.jsonl`, SHA-256 `98e066d6052af08974f48e52cd648eea1145c4271f22a3a089189f9c638e85c8`;
workflow receipts in `logs/workflow-r2.jsonl`).

## 2026-12-13

### Replay the public VSIX 0.5.0 with CLI and Dev SDK 0.6.0 on Linux x64

Installed the signed public `webos21.crt-vscode` 0.5.0 in a clean VS Code
1.150.0 x64 profile on Ubuntu 26.04.1 LTS (glibc 2.43). The installed
extension files match the archive after removing the installer's
`package.json` metadata. The replay used Ubuntu LLVM and clangd 21.1.8
and the LLVM clangd extension 0.6.0.

| Input | Verified identity |
| --- | --- |
| [VSIX 0.5.0](https://github.com/webos21/crt-vscode/releases/tag/v0.5.0) | Tag commit `6531d298744cdebb67cffcf7a593b23e4b89bb6a`, archive SHA-256 `5eeaeab448fd305e1d4279a392726635dd4bafaac14055c6737017e91c971fea` |
| [CLI 0.6.0 Linux x64](https://github.com/webos21/crt-cli/releases/tag/v0.6.0%2Blinux.x64) | Producer `09dc4bc0ac8b0c635758aad5505108cfefc95473`, executable SHA-256 `1125a89f27830582bf24f6e7c66112eee7b6686cf97e295223aca7f721e8c164`, Editor API 1 |
| [Dev SDK 0.6.0 Linux x64](https://github.com/webos21/crt/releases/tag/v0.6.0%2Blinux.x64) | Producer `18efe628a15da038da3ed28c91944693001b223f`, content SHA-256 `7c6ee50d6d2ea9005830d4a45a1311ed6230ee2e46b93f893479e40088ab3ad3`, contract SHA-256 `1c9c92233979ebebf0a6d8ef4bc9b604c7f07a1da00e7dc21150782c1cfeae3a` |

All 40 workflow checks passed in paths containing spaces and Hangul. With
an empty SDK store, Restricted Mode launched no CLI and opening or
trusting the workspace acquired no SDK. Canceling the build consent
dialog launched only the version probe. CLI Info and Project Info used
read-only commands. The driver then installed the signed SDK explicitly
with `crt-cli sdk install` and recorded `signature_verified`. C and C++
passed Doctor, cold Build, Test, Run and warm Build with three commands
reused and unchanged resolved locks. The exported compilation arguments
matched the executed arguments after removing dependency-file options.
clangd passed C parsing and C++ completion, definition, diagnostic
parity and diagnostic clearing after repair.

The cancellation replay ran the public executable directly with a C
program that forks a long-lived child. Both rounds passed all three
actions in the real VS Code window.

| Action during Run | Result in both rounds |
| --- | --- |
| Ctrl-C in the integrated Bash terminal | Shell received CLI exit code 130. |
| Ctrl-C in the CRT Run task terminal | VS Code reported task process exit code 130 and ended the task. |
| Stop Task through VS Code's Terminate Task picker | Selecting `crt: run` ended and removed the task. VS Code supplied no numeric exit code. |

In each case the CLI, program and forked child disappeared from
`/proc`, the unrelated control process survived, `crt.lock` was
byte-identical and the subsequent Run exited 0. Scope is Linux x64
application Run. Editor cancellation during build, test or port
execution was outside this replay. Local receipts and the harness are
in `crt-vsix-050-cli-060-linux-x64.wfDDzU/` beside the checkouts.
The [CLI compatibility ledger](https://github.com/webos21/crt-cli/blob/main/docs/compatibility.md#macos-arm64-installed-vsix-050-with-cli-060-2026-12-13)
records the separate macOS arm64 workflow.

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
