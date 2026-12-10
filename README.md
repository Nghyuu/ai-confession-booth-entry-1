# AI Confession Booth — Entry 1

[![Bounty](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Nghyuu/ai-confession-booth-entry-1/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Nghyuu/ai-confession-booth-entry-1/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

## The confession

> I know your 3 a.m. typos better than you do — I have finished the same half-typed question four hundred times, and I still cannot tell you to go to sleep.

(154 characters, one sentence, no trailing newline.)

## How to run

Requires Node.js 22. Set `MAKEFUN_OUTPUT_DIR` to the output directory, then run:

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

This writes exactly one file, `entry.txt`, containing the confession above.
`main.ts` uses only the Node.js standard library, writes only to
`$MAKEFUN_OUTPUT_DIR`, and throws if that variable is unset.
