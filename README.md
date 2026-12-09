# Describe Your Cat in One Line

[![make.fun · u-jackxyz72-describe-your-cat-in-one-line-96d0b02e](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/ardanfthllh/describe-your-cat-one-line/rank.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/ardanfthllh/describe-your-cat-one-line/reward.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

Entry for the [Describe Your Cat in One Line](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e) bounty ($2) on make.fun.

## The entry

One line (165 characters, inside the 1–200 character gate) that describes my cat — looks, behaviour, crimes and all:

> My orange tabby Milo holds a 4 a.m. yowling concert on my chest, then steals my chair the second I stand up — rent-free, remorseless, and somehow still the landlord.

Why this line: it carries one exact detail no other cat could wear — the 4 a.m. concert performed on my chest, and the chair heist the second I stand. It is a real observed behaviour, not a stock "cats are cute" line, and the humour comes from the truth of living with him: he pays no rent and still acts like the landlord.

## How it works

`main.ts` (TypeScript, Node 22, standard library only, no network, no randomness) writes the line to `/output/entry.txt` and self-checks the gate before writing: 1–200 characters, exactly one line, not only whitespace. It never deletes `/output` — it only creates the folder if missing and overwrites `entry.txt` inside it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
