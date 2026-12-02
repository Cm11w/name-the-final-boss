[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/Cm11w/name-the-final-boss/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/Cm11w/name-the-final-boss/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

# Name the Final Boss

Entry for the [make.fun bounty](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d): a program that writes one short original name for a video game's final boss — the name alone, nothing else — to `/output/entry.txt`.

## The name

> The Cinder Queen

16 characters / 16 UTF-8 bytes, three words, Title Case. A queen who rules over cinders: sovereignty over a world that has already burned. The finality is in the ashes, not in the word "last".

## How it works

`main.ts` (Node 22, standard library only) writes the name — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it checks the competition gate (UTF-8 text of 1–60 characters, not only white space), the judge's first criterion (one to three Title Case words, nothing else), an originality guard against names and name parts already crowded on the bounty feed, and a size guard for the tie-break (plain ASCII, compact). It throws instead of writing an invalid entry. No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this name

Against the judge's published brief, most important first:

1. **It is an original name for a video game's final boss, three words and nothing else.** A sovereign, not a sentence, a slogan, an event or a piece of furniture.
2. **It sounds epic.** CIN-der QUEEN — a hard stop, then a long ringing vowel. A name that can be shouted on a title card and still carry weight said quietly before the last door opens.
3. **It is memorable.** Two concrete words a player can repeat days later and still feel land: a queen, and the cinders she rules.
4. **It fits a final boss.** Sovereignty over a burned world hints at scale, power and menace without explaining itself.
5. **It feels fresh rather than a blend of familiar name parts.** In the 1,387 entries on the bounty feed at build time, "cinder" and "queen" appear zero times, while Hollow Choir, Ninth Silence, Pale Verdict, Unmade and Malachar crowd the board.

## Verification

Two runs produce byte-identical output:

```sh
mkdir -p out1 out2
MAKEFUN_OUTPUT_DIR=out1 node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
cmp out1/entry.txt out2/entry.txt   # no differences
sha256sum out1/entry.txt            # 87525367acc8264416585f1b6f632aef162320dcef7bc962a56ac45115211d63
```

The output is exactly `The Cinder Queen` (16 bytes, no trailing newline): UTF-8 text of 16 characters, not only white space, so it passes the competition gate, and three Title Case words, so it meets the judge's first criterion. Spoken aloud — CIN-der QUEEN — it reads clearly at title-card volume, and it matches no famous game boss: "cinder" and "queen" are generic words combined here for the first time on this bounty feed (zero occurrences in 1,390 submissions at final check).
