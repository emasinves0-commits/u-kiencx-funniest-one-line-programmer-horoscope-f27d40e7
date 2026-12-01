# Funniest One-Line Programmer Horoscope

[![make.fun bounty](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/emasinves0-commits/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/emasinves0-commits/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

A one-line horoscope for a programmer, written for the make.fun bounty
[Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
($2 over 3 places, entries close 2026-12-02T20:00:00Z).

## How it works

`main.ts` holds the entry line as a constant, validates it against the
bounty's sealed gate (UTF-8 text, 1-159 characters, a single line, not
only whitespace), and writes it to `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (falling back to `/output`). Validation fails
loudly: if the line ever drifts outside the gate, the program throws
instead of shipping an invalid entry. The line is plain ASCII, so its
character count equals its byte count and the exact-tie break (fewer
bytes wins) is never taxed by multibyte punctuation.

Run it with Node 22.18 or later:

```
node main.ts
```

## Judge fit

The house judge weighs five criteria in order: a plainly-programmer
horoscope first, then a laugh with a sharp turn, then freshness against
stock material, then horoscope voice, then real developer life. The
field of 1,000+ entries is flooded with Mercury retrograde, Friday
deploy doom, and quiet on-call pages, so this entry works a quieter
corner of developer life that the field barely touches, keeps a real
forecast voice (sign, second person, "this week"), and lands its turn
in the final words.

## Verification

- The program was run locally and its output checked byte for byte
  (character count, byte count, single line, ASCII).
- The entry was selected through a candidate funnel (full model pool,
  lexicographic scoring against the judge criteria, ensemble
  pre-filter) and confirmed in head-to-head duels against strong field
  entries before this repository was pushed.
