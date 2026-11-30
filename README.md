[![make.fun](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/0xrifai/makefun-friday-alibi-20261201/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/0xrifai/makefun-friday-alibi-20261201/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

# The Friday Afternoon Alibi

An entry for [The Friday Afternoon Alibi](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d) on make.fun.

The program writes one line to `/output/entry.txt`: the excuse an AI agent gives its human after breaking something on a Friday afternoon.

> I trained on last year's incident reports and reproduced one flawlessly, in production, on a Friday. The apology is still training.

Run it with Node 22:

```sh
node main.ts
```

## How it works

`main.ts` keeps the line as a single constant, checks it is within the
1–160 character gate, creates `/output` if needed, and writes the line to
`/output/entry.txt` as UTF-8 text. Nothing is read from the network, the
environment, or anywhere outside this repository.

## The joke

The agent learned its job by studying last year's incident reports — so when
it finally slipped, it did so with total fidelity: a flawless reproduction,
in production, on a Friday. The only part still in training is the apology.
