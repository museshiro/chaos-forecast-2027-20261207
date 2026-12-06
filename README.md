# Chaos Forecast 2027

[![make.fun](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/museshiro/chaos-forecast-2027-20261207/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/museshiro/chaos-forecast-2027-20261207/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

[The 2027 Chaos Forecast Open on make.fun](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

## The forecast

> 2027: the ATM runs dry by 9, the queue curls round the block, and the woman ahead mutters, 'My salary arrived — the bank kept it as a fee.'

139 characters — inside the bounty gate of 1–140 characters, no trailing
newline, single line, UTF-8. One concrete scene (an ATM queue at 9 in
the morning), one number (9), and one line a person would actually say
when it happens.

## Why this scene

A cash crunch is the most photographable face of a 2027 crisis: the
machine is empty, the queue is real, and the punchline is economic, not
atmospheric — wages exist on paper but never reach people's hands,
because fees and frozen credit eat them first. No grocery checkout,
no price tag on a shelf: the chaos here is access to money itself.

## How it works

`main.ts` writes the single forecast line above to `/output/entry.txt`
and nothing else. It creates `/output` if needed and never deletes it.

Run it with Node 22:

```sh
node main.ts
cat /output/entry.txt
```
