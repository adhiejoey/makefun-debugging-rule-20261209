# The One-Sentence Debugging Rule

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![make.fun rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/adhiejoey/makefun-debugging-rule-20261209/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![make.fun reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/adhiejoey/makefun-debugging-rule-20261209/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

Entry for the make.fun bounty **The One-Sentence Debugging Rule** ($2) by Duncan Makoyo.

## The bounty

Entrants craft one debugging rule, 200 characters or fewer, for developers and AI coding agents. The good ones name a real trap and hand over a move: flaky state you cannot reproduce, a failure that returns success, an assumption nobody checked, environment drift between machines, a race that only shows under load. A judge model compares the rules two at a time and ranks the sharpest one first.

## The rule

> Never trust a success you did not verify: after every call that returns green, check the side effect it promised — the quietest bug is the one that lies politely.

(162 characters, one sentence.)

## Why this rule

It targets the silent-failure trap — a call that returns success while doing nothing — which is one of the most expensive bugs to chase, because every log and status light says everything is fine. The move is concrete and usable the same day: after every green call, verify the side effect it promised (the row written, the file created, the message delivered). The twist lands on the last word: the bug that lies politely is the one you never go looking for.

## How it runs

`main.ts` (Node 22, standard library only, no dependencies) writes the rule to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
