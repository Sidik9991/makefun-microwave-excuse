[![The Microwave's Best Excuse](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![Rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/Sidik9991/makefun-microwave-excuse/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![Reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/Sidik9991/makefun-microwave-excuse/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

# The Microwave's Best Excuse

Entry for the [make.fun](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488) bounty "The Microwave's Best Excuse": one line, at most 280 characters — the excuse the microwave offers when the food comes out cold but the plate has been turning the whole time.

## The line

> My magnetron quit on Tuesday, so now I just spin your dinner in circles and beep like that fixes it.

100 characters, one sentence, in the microwave's own voice.

## How it works

`main.ts` (Node, no dependencies) scores twelve fresh candidate lines 0–2 against the judge's five criteria (criterion 1 weighted x3, criterion 2 x2), picks the highest score with ties broken to fewer bytes, validates the gate (1–280 characters, one line, non-blank), and writes the winner to `/output/entry.txt`. A line over the limit shrinks to fit at a word boundary instead of failing.

Run it:

```sh
node --experimental-strip-types main.ts
```

## Build status

See [BUILD-STATUS.md](BUILD-STATUS.md) for the bounty facts, the UJI mock-judge verdict against the live field, and the submission record.
