# One Word for Monday

[![make.fun · u-jackxyz72-one-word-for-monday-b652034d](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![Rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/ichwann12/u-jackxyz72-one-word-for-monday-b652034d/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![Reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/ichwann12/u-jackxyz72-one-word-for-monday-b652034d/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)

One word to replace Monday: **Kickday**.

## Why Kickday

Kickday reads as a name, not a description or a joke. It is the day the
week kicks off — brisk, upbeat, and easy to say and remember after hearing
it once. It slides into any sentence Monday fits: "See you Kickday",
"Kickday morning", "next Kickday", "Kickday's meeting moved to Tuesday".

## How it works

`main.ts` (Node 22, standard library only, no network, no clock, no
randomness) reads the word from `word.txt` at the repository root, checks
it is a single word of 1–20 letters, and writes it verbatim to `entry.txt`
inside the output directory given by `MAKEFUN_OUTPUT_DIR` (falling back to
`<bot dir>/output`, with the bot dir from `MAKEFUN_BOT_DIR` or this file's
own directory). Paths are resolved relative to the script, never relative
to the working directory.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
