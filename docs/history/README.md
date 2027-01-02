# Monthly history archive

The root [HISTORY](../../HISTORY.md) records detailed work for the current
month. Closed months are summarized here; they do not define current host
support or the latest tested combination.

| Month | Coverage |
| --- | --- |
| [November 2026](HISTORY-2026-11.md) | Initial extension, CRT/CLI handoffs, Editor API 1, native V1 replays and 0.5.0 VSIX candidate packaging. |
| [December 2026](HISTORY-2026-12.md) | Signed VSIX 0.5.0, documentation-only CI, Dev and Full installed replays and the Windows Web launch limitation. |

The November 18-26 log starts with repository initialization; there are no
October entries.

## Exact source and recovery

The pre-archive `HISTORY.md` at `fd9eb308f70f6ef9a01857e0dc3a37279b7194ff`
contains the [November source, lines 110-681](https://github.com/webos21/crt-vscode/blob/fd9eb308f70f6ef9a01857e0dc3a37279b7194ff/HISTORY.md#L110-L681).
Commit `1c5ddaa163d90dff8388cce0d04e255e070b5929` contains the
[December source, lines 12-476](https://github.com/webos21/crt-vscode/blob/1c5ddaa163d90dff8388cce0d04e255e070b5929/HISTORY.md#L12-L476).

```sh
git show fd9eb308f70f6ef9a01857e0dc3a37279b7194ff:HISTORY.md | sed -n '110,681p'
git show 1c5ddaa163d90dff8388cce0d04e255e070b5929:HISTORY.md | sed -n '12,476p'
```

Read the complete entry before replaying an older fixture. It records the
actual editor, toolchain, SDK and CLI identities, original evidence paths,
and excluded or superseded attempts. Use the recorded implementation
revision for a replay, not the archive commit as a substitute for it.
