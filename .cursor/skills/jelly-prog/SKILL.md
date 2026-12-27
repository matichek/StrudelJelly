---
name: jelly-prog
description: >-
  Prog metal / prog jazz-funk style for Strudel Jelly in the vein of Tool,
  TesseracT and Polyphia: polyrhythm cells, groovy half-time drums, sparse
  syncopated guitar, long bass notes, small reverbs and human feel. Use when the
  user wants prog rock, prog metal, djent, math rock, polyrhythms or odd-meter
  grooves, or a song "like prog-rock.js".
---

# Prog style

Builds on [strudel-jelly](../strudel-jelly/SKILL.md). Full worked song:
`Documents\Strudel Jelly\sketches\prog-rock.js`.

Rule above all: **listenable first, clever second.** Anchor the backbeat; put the
polyrhythm in kick, riff and piano.

## Basics

- 112 BPM (`setcps(0.467)`), D phrygian (`d eb f g a bb c`), pedal on D.
  Colour notes: `eb` (b2), `ab` (tritone, sparingly).
- About 80 bars, 3 minutes.
- Instruments: Kontakt 8 piano, bass, "Funk Kit" (library Band); guitar synth.

## Polyrhythm

`"{...}%16"` plays a cell at 16th speed and lets it cross the barline.

| Cell | Use |
|------|-----|
| 5 notes at `%8` | piano ostinato |
| 5/8 + 7/8 at `%8` / `%4` | walking riff |
| 14 steps at `%16` (7/8) | kick + guitar stabs |
| 10 steps at `%16` (5/8) | heavy drop |

- Snare stays on beat 3 in 4/4. Everything drifts against it.
- Velocity pattern uses the same `{...}%n` structure as its notes.
- Long riffs: `arrange([7, riff], [1, turnaround])`.

## Parts

**Drums (groovy, not busy)**
- Kick hits with the guitar stabs. Half-time snare `~ ~ d2 ~`.
- Two ghost snares, velocity 0.22 to 0.26. Accented 8th hats.
- Short tom fill in the turnaround only. No percussion clutter.
- Map: `c2` kick, `d2 e2` snare, `f2 g2 a2 b2` toms, `fs2` closed hat,
  `cs2 as2` crash / open hat. `c1`–`b1` percussion.

**Guitar (TesseracT: space)**
- Heavy: 3 syncopated stabs per cell, open add9 (`d3 a3 e4`), left ringing.
- Clean: single notes far apart, long `.clip(5)`.
- Fast (Polyphia): one short phrase with a triplet flick, never constant 16ths.

**Bass**
- Quarter notes or longer. Quarter triplets allowed. **No 16ths.**
- `.clip(1)`. Short clips on Kontakt bass sound like scratching.

**Piano**
- 5-note ostinato, rolled chords, one slow melody for the climax.

## Form

| Section | Bars | Idea |
|---------|------|------|
| Spiral | 8 | piano cell, light drums, pedal bass |
| Walk | 12 | 5/8 + 7/8 riff |
| Seven | 16 | full groove, 7/8 against 4 |
| Clean sky | 8 | half time, no weight, melody |
| Flurry | 8 | stop-start, triplets |
| Five drop | 8 | heaviest |
| Convergence | 16 | all layers |
| Outro | 4 | piano cell, one hit |

## Sound

- Drums, piano: very small Raum (`size` 14–20, `decay` 0.4–0.6, `mix` 10–14).
- Guitar: small verb early, bigger from the Flurry on
  (`size` 60, `decay` 2.4, `mix` 28), switched with `.fx("<verb@44 hall@36>")`.
- Master compressor gentle: `threshold` -9, `ratio` 2, `attack` 40,
  `release` 180. Harder settings squash the kick.
- Written ducking follows each section's kick cell, about -9 dB on the hit.

## Human feel

- Strum chords: offset each string by 4 ms, low to high.
- Vary velocity, `.gain`, `.clip` and timing a little (`rand.range`, or a drift
  cell of odd length such as 7 or 11 steps).
- Drums stay tight; loosen guitar and piano.
