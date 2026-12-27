---
name: jelly-vocals
description: >-
  Creates sung vocals with lyrics for Strudel Jelly sketches using the
  ElevenLabs Music API: writes lyrics, generates and separates the vocal,
  slices it to the song's bar map, checks and fixes the key, and wires verse,
  pre-chorus, chorus, bridge and vocal chops into the sketch. Use when the
  user asks for vocals, singing, lyrics, a topline, acapellas or vocal chops
  in a Strudel Jelly song.
---

# Vocals with lyrics for Strudel Jelly

For sketch, rack and sample rules, read [strudel-jelly](../strudel-jelly/SKILL.md).

## Files

In `Documents\Strudel Jelly\vocals\`:

| File | Job |
|------|-----|
| `plan.json` | BPM, key, styles, sections, lyrics, sample names |
| `generate_vocals.py` | compose, separate vocal stem, slice on the bar grid, cut chops |
| `check_key.py` | check sung notes against `key`, `--fix` pitch-shifts |
| `.env` | `ELEVENLABS_API_KEY=...` (never print, read aloud or commit) |
| `out\` | full takes, their lyrics (`*_plan.json`), old takes in `out\takes\` |

Needs `uv`, `ffmpeg` with `rubberband`, and a paid ElevenLabs plan (free accounts get `402 paid_plan_required`).

## Vocal chops from Splice samples

Source vocals can come from `D:\Ableton - original\Samples\Splice\Samples\packs` (free, no ElevenLabs). Chop scripts live in `C:\Users\User\Documents\Strudel Jelly\vocals`.

1. **Never edit anything in the Splice folder.** Copy the chosen file to `Documents\Strudel Jelly\vocals\splice\` and work only on the copy.
2. Prefer dry takes whose filename matches the song's key and BPM.
3. Cut and tune chops from the copy. New suffix per source, so older chops stay:

```powershell
cd "C:\Users\User\Documents\Strudel Jelly\vocals"
uv run tuned_chops.py --source splice\<file>.wav --suffix _<name>
uv run tuned_chops.py --source splice\<file>.wav --suffix _<name> --reject vox_hook_<name>:3   # recut one bad chop
```

This writes `vox_hook_<name>`, `vox_answer_<name>`, `vox_long_<name>`; sample number = chord (Em, D, C, Bm; edit `CHORDS` / `SETS` for another key). Large `error` in the output = recut that chop.

**Hearing the singing:** short note chops sound like stabs. If the user wants to hear the vocal, cut whole phrases from the copy on the bar grid (4 bars = 8 s at 120 BPM) with `ffmpeg -ss <start> -t 8`, short fades, no pitch snapping. Retrigger them every bar, `s("<x:0!4 x:1!4 x:2!4 x:3!4>").begin("<0 .25 .5 .75>").clip(1)`: a single long trigger can be silent (first load "took too long" skips the whole phrase, and starting playback mid-phrase plays nothing).

## Choose the approach first

**Vocal chops (default for future garage, UK garage, ambient, lo-fi).** No lead vocal. Run `uv run tuned_chops.py`: it cuts held notes from takes already in `out\`, tunes each to a chord tone (edit `SETS` per song), and costs nothing. For several near-to-far reverb + echo variants, use [jelly-spaces](../jelly-spaces/SKILL.md). Keep them scarce (verse: one per 8 bars, chorus: two per 4). Blend them: low gain, soft attack, and the song's own reverb. For a long echo, stack `.late()` copies that get quieter and darker and alternate sides:

```js
let echo = (n, gain, pan, cutoff) => chops.late(n * 3/4).gain(gain).pan(pan).lpf(cutoff)
$: stack(chops.gain(0.3), echo(1, 0.19, 0.12, 3800), echo(2, 0.13, 0.88, 3000)).fx("chopfx")
// chopfx: [MEqualizer HP 350 / LP 5500, "verb"]
```

Sample number = chord index, so each `<...>` must follow the chord order.

**Full lead vocal** only when the user asks for sung verses. It costs credits per take and usually needs several. `--guide` (after `uv run make_guide.py`) conditions on the chords, and `check_chords.py` rejects takes that ignore them; matching is still partial. Ask before spending.

If there are no takes at all, ask before generating one short section as chop material.

## Full lead vocal workflow

```
- [ ] Read the sketch: tempo, chords, bar map
- [ ] Write lyrics and plan; show the lyrics to the user
- [ ] Generate (costs credits: only when the user asked for a take)
- [ ] check_key.py, then --fix (mandatory)
- [ ] Wire into the sketch
- [ ] Tell the user what to check by ear
```

### 1. Read the song

- BPM = `setcps * 240`. One bar = `240 / BPM` seconds.
- Key and chords come from the piano / pad / bass notes. Do not guess from the title.
- Section lengths come from `arrange()`. Vocal sections must match them.

### 2. Plan

One `plan.json` per song; for a second song use `--plan <name>.json` with its own sample folder names and `chops_folder`.

- `bpm`, `key` (`"E minor"`, `"Bb major"`).
- `common_positive`: key, scale, BPM, chord loop, one named singer, `dry close-mic vocal, no effects`, `very sparse quiet backing`, `vocal starts on the first beat`.
- `common_negative`: `instrumental intro`, reverb, delay, harmonies, `key change`.
- Each section: `id`, `name`, `bars`, `sample` (`"vox_chorus/1"`), `styles`, `lyrics`.
- Sections are listed in song order, vocal sections only, with no gaps in the audio. Silence between them is added in the sketch.
- `chops_from`: section ids; the loudest bar of each becomes a chop.
- Limits: 3 to 120 s per section, 30 sections, 10 min total.

### 3. Lyrics

- About 2 bars per line: 16 bars = 8 lines, 8 bars = 4 lines. More lines sound rushed.
- 4 to 8 syllables per line; leave room to breathe.
- One concrete theme with real objects and places. Avoid stock filler.
- Verse: detail. Pre-chorus: tension. Chorus: short repeated hook with open vowels. Bridge: the turn.
- Chorus lyrics identical each time, final chorus may vary the last lines.
- `(ooh)` = wordless sound. `{...}` = short direction. Styles go in `styles`, not in lyrics.
- Original words only; no quoted songs or artist names.

### 4. Generate

```powershell
cd "C:\Users\User\Documents\Strudel Jelly\vocals"
uv run generate_vocals.py --force             # new full take
uv run generate_vocals.py --section chorus1   # retake one section
uv run generate_vocals.py                     # re-slice existing audio, free
```

Without `--force`, existing audio is re-sliced, so edited lyrics are not sung. A section retake can sound like a different singer; prefer a full take when the voice matters.

### 5. Key (mandatory after every generate or re-slice)

The model often ignores the requested key. Never report vocals as in key from the prompt alone.

```powershell
uv run check_key.py --fix
uv run check_key.py
```

- Re-slicing restores the original pitch, so run `--fix` again after it.
- `ok` means at least 85% of voiced frames are in the scale. It does not prove each note fits its chord: the user still listens.
- Large shifts (4+ semitones) can sound processed. If so, retake.
- `CHECK by ear` or still off after `--fix`: retake that section.
- Minor key means natural minor. If the song uses a raised note (D# over a B major chord in E minor), a few percent outside is expected.

### 6. Wire into the sketch

```js
rack({
  vox: [vst("MEqualizer", { eQ1Enable1: "On", eQ1Type1: "HighPass", eQ1Frequency1: 150 }), "duck"],
})

$: arrange(
  [8, silence],
  [16, s("vox_verse1").slow(16)],
  [8, s("vox_prechorus:0").slow(8)],
  [16, s("vox_chorus:0").slow(16)]
).clip(1).gain(0.8).fx("vox")
```

- `.slow(n)` = section length in bars. Add `.slice(n / 2, "0 1 2 ...")` before it so the file retriggers every 2 bars and playback can start mid-section.
- The Music API does not reliably follow a chord progression written in the styles. Scale check passing does not mean the chords match; say so.
- Arrange total must equal the other parts' total.
- Chops: `s("<vox_chops:0 ~ vox_chops:1 ~>")` in intro, drop and outro, lower gain, `.fx("verb")`.
- Keep the vocal raw at first. Add effects on the `vox` chain after the user likes the take.
- If new files are not heard, restart Strudel Jelly.
- `--placeholders` writes silent files so a sketch loads before any take exists.
