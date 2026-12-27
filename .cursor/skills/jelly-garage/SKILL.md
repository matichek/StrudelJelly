---
name: jelly-garage
description: >-
  Future garage style for Strudel Jelly (Burial-like, after hours): swung 2-step
  drums, rain and vinyl bed, rolled piano, wide pad, filtered reese, distant
  vocal chops, and pumping from MCompressor on the master. Use when the user
  wants future garage, garage, 2-step, a rainy night-time or after-hours sound,
  or a song "like my first sketch v2".
---

# Future garage style

Builds on [strudel-jelly](../strudel-jelly/SKILL.md). Full worked song:
`Documents\Strudel Jelly\sketches\my first sketch v2.js`.

Rule above all: **space and mood first.** Soft drums, dark filters, long tails.

The worked song ducks by hand (`duck` entry + `.set("duck", ...)`). **Do not copy
that.** Use the compressor setup below.

## Ducking: MCompressor on master

No `duck` entry, no `duckLight` / `duckFull` patterns, no written gain dips.
Everything goes to `master`; the compressor there does the pumping.

```js
master: [
  vst("MCompressor", { threshold: -20, ratio: 4, attack: 15, release: 220 }),
  vst("Limiter6-x64", { ceiling: -1 }),
],
```

This overrides the "Ducking" and gentle-glue advice in `strudel-jelly`.

- Jelly has no sidechain input, so the compressor reacts to the whole mix and
  turns the kick down a little too. Attack lets the kick's front through.
- The kick must be the loudest peak going in. Weak pumping: lower `threshold`
  (to -24) or raise kick `.gain`. Lower pad, reese and bed before that.
- Kick squashed: raise `attack` (25–30). Choking or never recovering: shorter
  `release` or higher `threshold`. At 120 BPM keep `release` 180–260 ms.
- Where the drums drop out, pumping stops by itself. To keep loud pad-only
  sections from being squashed, automate
  `.set("master", { threshold: -14 })` there only if it is audible.
- In [jelly-spaces](../jelly-spaces/SKILL.md) and
  [jelly-vocals](../jelly-vocals/SKILL.md) code, replace every `"duck"` route and
  `.fx("duck")` with `master`.

## Basics

- 120 BPM (`setcps(0.5)`, as the worked song). 130–140 also fits the genre.
- E minor. `Em D C Bm`, one chord per bar.
- 128 bars, about 4 minutes.

## Rack

| Entry | Chain |
|-------|-------|
| `piano` | Kontakt 8, Noire Pure → `verb` |
| `pad` | Serum 2 `ESM_AHFG_pad_background_character`, EQ 600–9000 → `verb` |
| `reese` | Serum 2 `ESM_AHFG_bass_reese_bassment` → `reesefx` |
| `reesefx` | MEqualizer low-pass, Q 1, → `master` |
| `verb` | ValhallaSupermassive SeaBeams (Gemini, 600 ms, feedback 75) → `master` |
| `room` | Raum, size 25, decay 0.7 → `master` |
| `vinyl` | MEqualizer low-pass, Q 1.4, → `master` |

Superdough sounds have 7 effect routes: `master`, `room`, `vinyl` plus three
chop spaces leaves one spare.

## Drums

16 steps per bar, 2-step: kick skips beat 3.

```js
let kickFull = "<[fg_kick ~ ~ ~ ~ ~ ~ ~ ~ ~ fg_kick ~ ~ ~ ~ ~] [fg_kick ~ ~ ~ ~ ~ ~ fg_kick ~ ~ fg_kick ~ ~ ~ ~ ~]>"
stack(
  s(kickFull).gain(0.44).velocity(rand.range(0.8, 0.94)).hpf(20).lpf(500).fx("master"),
  s("[~ fg_snare]*2").gain(0.2).late(rand.range(0.003, 0.01)).hpf(180).lpf(2800).fx("room"),
  s("[~ fg_hat]*4").swingBy(1/6, 4).gain(0.12).degradeBy(0.1).hpf(400).lpf(3400)
    .pan(sine.range(0.2, 0.8).slow(3)).fx("room"),
  s("~ ~ ~ fg_rim ~ ~ ~ ~ ~ fg_rim ~ ~ ~ ~ ~ ~").gain(0.07).degradeBy(0.3)
    .hpf(400).lpf(2400).fx("room")
)
```

- Shuffled hats, late snare, random velocity, dropped hits (`degradeBy`).
- Sparse extras: open hat every other bar, one quiet perc, triplet hat flick.
- Light kit: kick, rim on 2 and 4, hats. Pre-chorus adds a quiet snare.
- Everything muffled: nothing above about 3.5 kHz on drums.

## Parts

- **Piano:** rolled chords (see "Human piano"). Melody only in intro and bridge.
  Open voicings under vocals.
- **Pad:** silent → one note → two notes → wide chords, raising `mainVol`.
- **Reese:** held roots in verses, small steps into the next bar in choruses.
  Out of intro, bridge drop and outro. Filter 350–900 Hz dark, up to 1400 Hz in
  the last chorus.
- **Bed:** rain, vinyl, crackle all song, retriggered before each file ends,
  `.clip(1).attack(0.2).release(0.4)`. Rain → `master`, vinyl/crackle → `vinyl`,
  opening 500 → 1000 Hz over the first 24 bars.
- **Vocal chops:** few, one or two per 4–8 bars, chord-matched. Change space per
  section (`far`, `horizon`, `sea`, `ghost`, `deep`).

## Form

| Section | Bars | Drums |
|---------|------|-------|
| Intro | 8 | none, piano melody |
| Verse 1 | 16 | none for 8, then light |
| Pre-chorus 1 | 8 | pre |
| Chorus 1 | 16 | full |
| Verse 2 | 16 | light |
| Pre-chorus 2 | 8 | pre |
| Chorus 2 | 16 | full |
| Bridge | 16 | drop (kick, few hats), then light |
| Final chorus | 16 | full |
| Outro | 8 | none, soft piano |
