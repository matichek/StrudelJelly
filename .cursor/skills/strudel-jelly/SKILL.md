---
name: strudel-jelly
description: >-
  Writes and edits Strudel Jelly sketches: Strudel live coding, built-in
  effects, VST3/VST2 plugin loading, rack chains, .fx() routing, .set()
  automation, mixer, export, and live song edits by writing sketch files.
  Use when composing or changing music in Strudel Jelly, loading VSTs,
  adding effects, using the rack, live-editing a playing song, writing
  piano or keys with human velocity, picking Splice Serum presets or
  Splice samples, or working with sketches under Documents/Strudel Jelly.
---

# Strudel Jelly

Desktop Strudel app. Sketches are `.js` files. Code is the source of truth. Plugins run only in the desktop app.

Read [plugins.md](plugins.md) for this machine's installed VST names. Read [reference.md](reference.md) for keys, folders, scan, params, routing errors. Read [examples.md](examples.md) for full sketches. Full param key lists: [plugins.json](plugins.json). Serum Splice presets: [serum-presets.md](serum-presets.md). Splice sample packs: [splice-packs.md](splice-packs.md). Full sample file index (grep, do not read whole): [splice-samples.tsv](splice-samples.tsv).

## Before writing plugin code

1. Look up **installed** plugin names in [plugins.md](plugins.md). Never invent names from docs examples (`Vital`, `Diva`, `Pro-L 2`, `Saturn 2` are illustrations).
2. If the snapshot may be stale, re-check:
   - Autocomplete inside `vst("|")` in the app
   - Scan cache: `%APPDATA%\Strudel Jelly\vst-plugins.json`
   - `window.jelly.vst.plugins()` when the app is running
3. Use the scanned **name** (`"Serum 2"`, `"Raum"`, `"ValhallaSupermassive_x64"`). Vendor prefix is optional (`"Xfer Records Serum 2"`). Case ignored. **File paths are rejected.** Always pick `"Serum 2"`, never `"Serum"` or `"Serum_x64"`.
4. If a plugin exists as both VST3 and VST2, the app loads VST3. Prefer the VST3 listed name (`"Helm"`, not `"helm64"`).
5. Confirm `kind`: synth vs effect. First plugin in a rack entry decides how the entry is used.

If the needed plugin is missing: say so, pick a real installed substitute of the same kind, or fall back to built-in Strudel sounds/effects.

## Sketch shape

```js
setcps(0.5)

rack({
  lead: vst("Serum 2"),
  verb: vst("Raum"),
  master: [vst("MCompressor"), vst("Limiter6-x64", { ceiling: -1 })],
})

$: s("bd*4, hh*8").fx("master")
$: note("c3 eb3 g3").s("lead").fx("verb").fx("master")
```

- `$:` starts a pattern. Several `$:` lines play together.
- `setcps(n)` sets cycles per second. BPM display assumes 4 beats per cycle (`BPM = cps * 240`).
- Hot reload updates music as code changes. Half-typed code is skipped; last good pattern keeps playing.
- `Ctrl+Enter` plays or updates. `Ctrl+.` stops.

Write sketches to `Documents\Strudel Jelly\sketches\<name>.js`. Plugin window state lives beside it as `<name>.rack`. Do not hand-edit `.rack` unless asked.

Agent can still fill song code. Sketches are plain files:

Documents\Strudel Jelly\sketches\<name>.js

Current sketch on disk: my first sketch.js.

How live update works:

Agent writes .js file
App watches folder (fs.watch)
If open sketch has no unsaved edits, editor reloads file
If music already playing + hot reload on, pattern updates (~450ms)

## Built-in sounds and effects

No plugin needed. Sounds pane inserts `s("name")`.

Typical sources: `bd sd hh`, `.bank("RolandTR909")`, oscillators (`sawtooth`, `sine`), GM (`gm_epiano1`), user folders under `Documents\Strudel Jelly\samples`.

Chain Strudel effects on the pattern:

```js
$: note("<c2 eb2 g2 bb1>*2").s("sawtooth")
  .lpf(sine.range(300, 1400).slow(4)).decay(.15).sustain(0)

$: n("0 2 4 <6 7>").scale("C4:minor").s("gm_epiano1")
  .room(.6).slow(2)
```

Common built-ins: `.gain()`, `.velocity()` / `.vel()`, `.lpf()` / `.cutoff()`, `.hpf()`, `.resonance()`, `.room()`, `.delay()`, `.pan()`, `.speed()`, `.crush()`, `.shape()`, `.attack()`, `.decay()`, `.sustain()`, `.release()`. Look up others in the Docs pane (`F1`, `Ctrl+K`).

Built-in effects and VST `.fx()` can stack: `.lpf(800).fx("verb")`.

## Splice samples

**Any time you need a sample of any kind** (drums, vocals, loops, one-shots, FX, foley), you can always search `D:\Ableton - original\Samples\Splice\Samples\packs`.

**Never edit, move, rename or delete anything in that folder.** Copy the files you need first, then process only the copies.

On disk each file sits under `packs\<Pack Name>\<path from the tsv>`. If a tsv path does not resolve, search by filename:

```powershell
Get-ChildItem "D:\Ableton - original\Samples\Splice\Samples\packs" -Recurse -File -Filter "*name*"
```

Vocal samples to chop: use the scripts in `Documents\Strudel Jelly\vocals`, see [jelly-vocals](../jelly-vocals/SKILL.md).

Library: `D:\Ableton - original\Samples\Splice\Samples\packs` — 688 packs, 10838 playable files. Pack list: [splice-packs.md](splice-packs.md). Every wav: grep [splice-samples.tsv](splice-samples.tsv).

Jelly only plays samples from `Documents\Strudel Jelly\samples`. A `D:\...wav` path in `s()` does not load.

1. Grep the tsv / pack list for the sound (kick, vocal, piano loop, …).
2. Copy **only the files needed** into `Documents\Strudel Jelly\samples\<sound>\`. Folder name becomes the sound: `dark_kick` → `s("dark_kick")`.
3. Several wavs in one folder are variations: `s("dark_kick:2")` or `n("0 2 1").s("dark_kick")`.
4. Ignore `.asd` / `.xmp` / `.zip`. Do not copy the whole library unless asked.

Rebuild catalogues after the D: folders change: `node .cursor/skills/strudel-jelly/_build-libraries.mjs`.

## Human piano / keys

Do this for any piano or keys part, without being asked. A one-bar loop with flat velocity sounds like a machine.

### Velocity

`.velocity()` / `.vel()` is 0..1, default `0.9` on every note. For rack synths, MIDI velocity is `round(127 * clamp01((velocity ?? 0.9) * (gain ?? 1)))`.

- Expression goes in `.velocity()`. Stay around `0.44`–`0.92`.
- `.gain()` multiplies velocity. `.gain(2)` pins notes at 127 and kills all dynamics. Use `.gain()` only for a small drift (`perlin.range(0.93, 1.07)`). Too quiet → raise the entry in the Mixer.
- Velocity mini-notation mirrors the notes: same `<>`, `[]`, `~`, `@`.

### Left hand: rolled chords

One voice per line in `stack()`, each entering 1/64 bar after the one below (about 40 ms at `setcps(0.4)`). `[~@2 g3@62]` = wait 2/64, hold the rest. Each voice gets its own velocity: top sings, inner voices soft.

```js
$: stack(
  note("<e2 d2 c2 b1>").velocity("<0.62 0.56 0.58 0.52>"),            // root
  note("<[~ b2@63] [~ a2@63] [~ g2@63] [~ fs2@63]>").velocity(0.44),   // fifth
  note("<[~@2 g3@62] [~@2 fs3@62] [~@2 e3@62] [~@2 d3@62]>").velocity(0.46), // third
  note("<[~@3 b3@61] [~@3 a3@61] [~@3 g3@61] [~@3 fs3@61]>").velocity(0.58)  // top
)
  .s("kontakt8")
  .gain(perlin.range(0.9, 1.08))
  .clip(1)
```

### Right hand: phrasing and timing

- Write 8 bars, not 1: bars 1–4 ask, bars 5–8 answer higher.
- Uneven note lengths with `@`, and `~` rests to breathe.
- Phrase starts medium, rises to one peak, ends soft. Passing notes lighter.
- Small late drift: `.late(rand.range(0, 0.008))`. Slight overlap: `.clip(1.05)`.

```js
$: note("<[~ e4 g4@2 fs4 e4@3] [d4@3 ~ a3 d4 fs4@2]>")
  .s("kontakt8")
  .velocity("<[0.5 0.56 0.74@2 0.60 0.66@3] [0.68@3 0.5 0.46 0.54 0.70@2]>")
  .gain(perlin.range(0.93, 1.07))
  .late(rand.range(0, 0.008))
  .clip(1.05)
```

### Chord spelling

- `[e3 g3 b3]` = broken chord, one note after another (arpeggio).
- `[e3,g3,b3]` = all together.
- "No arp" / "full notes" from the user → use commas or one long note, not spaces. For a drone: `note("<e3 c3 d3 b2>").slow(4)` holds each note 4 bars.

## Load VSTs

Declare plugins in `rack({...})` and/or inline on one pattern.

```js
rack({
  pad:    vst("Helm"),
  bass:   vst("Serum 2", { bypass: false }),
  verb:   [vst("Raum"), "master"],
  master: [vst("MCompressor"), vst("Limiter6-x64", { ceiling: -1 })],
})
```

Rules:

- `vst("Name")` or `vst("Name", { param: value })`. Params in `vst()` / `rack()` must be **plain values**, not patterns.
- Entry value is one `vst(...)` or a `[...]` chain. A chain may end with another **effect** entry name (default route).
- Synth entry: play with `.s("entry")`. Effect entry: send audio with `.fx("entry")`.
- `master` is an ordinary name. Send everything with `all(x => x.fx("master"))` or `.fx("master")` on each line.
- Same entry name keeps running across re-evals. Mixer pane edits the same `rack({...})` block.
- Open plugin window: Ctrl+click the plugin name, hover card, Mixer, or `Ctrl+K` → Open plugin editor.

## Serum presets (Splice)

Always use `vst("Serum 2")`. Never `vst("Serum")` or `vst("Serum_x64")`.

S1 library: `D:\Ableton - original\Samples\Splice\presets\Serum` — 394 `.fxp` in 122 packs. Full list: [serum-presets.md](serum-presets.md). Search [serum-presets.json](serum-presets.json) by pack, role, or filename.

Serum 2 native presets: `Documents\Xfer\Serum 2 Presets\Presets`. Prefer a `.SerumPreset` that matches the job. Serum 2 can also load S1 `.fxp` (including the D: Splice library and `Documents\Xfer\Serum 2 Presets\Presets\S1 Presets`).

Jelly cannot load a preset from sketch code. Never pass a preset path to `vst()`. Never hand-edit `.rack`.

1. Pick a preset (Serum 2 `.SerumPreset` first; S1 `.fxp` if that is the better match).
2. Put `vst("Serum 2")` in the rack and play it with `.s("entry")`.
3. Ask the user to open the Serum 2 window and load the preset. Give the full path.
4. After it loads, hover `vst("Serum 2")` → **Save state** so `<sketch>.rack` keeps it.

## Effects routing

```js
$: note("c1 [~ c2] eb1").s("bass").fx("master")
$: s("bd*4, hh*8").fx(vst("MSaturator")).fx("master")
$: s("cp*2").fx(["Raum", "master"])   // wrong: .fx list wants vst(...), not bare names
$: s("cp*2").fx([vst("Raum"), "master"])
```

- `.fx("entry")` — rack effect
- `.fx(vst("Plugin"))` — effect for this pattern only
- `.fx([vst("A"), vst("B"), "master"])` — inline chain, optional tail entry
- `.fx()` works on built-in sounds and rack synths
- `.s("effectName")` is an error. `.fx("synthName")` is an error.
- Loops between entries are rejected
- At most 7 distinct effect routes for built-in (superdough) sounds. Share routes (`fx("master")`) instead of unique chains per line

## Song structure

1 cycle = 1 bar. Use `arrange([bars, pattern], ...)` for sections and `silence` for a part that is out. Give every arranged part the same total (e.g. 40) so they stay aligned across the loop.

```js
$: arrange([16, piano], [24, silence]).s("kontakt8")   // piano drops out at bar 17
$: arrange([16, silence], [8, lightDrums], [16, fullDrums])
```

Pad build ("subtle, then more"): silent → one note per bar → two notes → wide open chords (`[e3,b3,g4,d5]`), raising velocity and `.set("pad", { mainVol: ... })` (Serum 2) each step.

## Drums from one-shots

Pick from one pack or close relatives, copy into `samples\<prefix>_<role>\` (`fg_kick`, `fg_snare`, `fg_rim`, `fg_hat`, `fg_ohat`, `fg_perc`). Balance with `.gain()`.

Future garage 2-step, 16 steps per bar:

```js
stack(
  s("fg_kick ~ ~ ~ ~ ~ ~ ~ ~ ~ fg_kick ~ ~ ~ ~ ~").gain(0.9),
  s("[~ fg_snare]*2").gain(0.6),                       // beats 2 and 4
  s("[~ fg_hat]*4").gain(0.35).swingBy(1/6, 4),        // shuffle
  s("~ ~ ~ fg_rim ~ ~ ~ ~ ~ fg_rim ~ ~ ~ ~ ~ ~").gain(0.22)  // ghost
)
```

Vary the kick every other bar with `<[...] [...]>`. Bring in light drums first, then the full kit. Genre tempo is 130–140 BPM (`setcps(0.56)`); ask before changing an existing song's tempo.

## EQ and master bus

For rack synths, filter with an EQ plugin in the entry chain (built-in `.lpf()` / `.hpf()` shape superdough sounds). "Cut at 600 and above 9000" = high-pass 600, low-pass 9000. Say that a 600 Hz high-pass thins a pad.

```js
pad: [vst("Serum 2"), vst("MEqualizer", {
  eQ1Enable1: "On", eQ1Type1: "HighPass", eQ1Frequency1: 600,
  eQ2Enable2: "On", eQ2Type2: "LowPass", eQ2Frequency2: 9000,
})],
verb: [vst("ValhallaSupermassive_x64"), "master"],
master: [
  vst("MCompressor", { threshold: -14, ratio: 2, attack: 30, release: 150 }),
  vst("Limiter6-x64", { ceiling: -1 }),
],
```

**Master chain (default for every sketch):** `MCompressor` → `Limiter6-x64`, in that order, limiter last. The name is `Limiter6-x64` ("Limiter6-64" is not a plugin name). An optional `MEqualizer` goes before the compressor. Do not use another compressor or limiter on `master` unless the user asks.

- `MCompressor` = gentle glue: `ratio: 2`, `attack: 30`–`40` ms, `release: 150`–`180` ms, `threshold: -14` to `-9` dB. Raise the threshold if it pumps.
- `Limiter6-x64` = safety ceiling: `ceiling: -1` dB.

Every part must reach `master`: parts on `.fx("verb")` get there through verb's tail; dry synths and each dry drum line need `.fx("master")`. Do not put `.fx("master")` on a whole `stack()` whose lines already have their own `.fx()`.

## Ducking (kick pushes the rest down)

Future garage is the exception: it pumps with `MCompressor` on `master`, see [jelly-garage](../jelly-garage/SKILL.md).

Jelly's audio engine has no sidechain input. A compressor on `master` is not a substitute: it turns the kick down too. Instead, send everything except drums through a `duck` entry and automate its volume in step with the kick.

```js
rack({
  verb:   [vst("ValhallaSupermassive_x64"), "duck"],
  duck:   [vst("MEqualizer", { gain: 0 }), "master"],
  master: [vst("MCompressor"), vst("Limiter6-x64", { ceiling: -1 })],
})

// 16 steps per bar; this kick hits steps 0 and 10. gain is in dB.
$: silence.set("duck", { gain: "-9 -5 -2 0 0 0 0 0 0 0 -9 -5 -2 0 0 0" })
```

- Through `duck`: piano, pad (via `verb`), bass, background (`.fx("duck")`). Kick, clap, hats go straight to `master` or their own reverb.
- Depth: `-5 -3 -1` subtle, `-9 -5 -2` clear, `-14 -8 -3` strong.
- The dips are written, not detected. Change the kick pattern → change the duck pattern, with the same `arrange` sections and `<>` alternation.
- Explain this to the user if they ask for "compressor ducking" or "sidechain".

## Rooms, hats, background

- Short room for clap, separate from the long reverb: `room: [vst("Raum", { size: 25, decay: 0.7, predelay: 8, mix: 25 }), "master"]`, then `.fx("room")`.
- Softer, wider hats: `.lpf(7000).pan(sine.range(0.2, 0.8).slow(3))`.
- Foley and vinyl bed for the whole song: copy rain / crackle files into `samples\<name>\`, retrigger just before each file ends (`slow(n)`, `n` = floor(seconds / bar length)), and fade the seams:

```js
$: stack(
  s("fg_rain").slow(12).gain(0.22),
  s("fg_vinyl").slow(3).gain(0.25).pan(0.35),
  s("fg_crackle").slow(2).gain(0.16).pan(0.65).hpf(800)
).clip(1).attack(0.2).release(0.4).fx("duck")
```

## Auto filter (slow sweep, like Ableton's)

Built-in `.lpf()` is sampled once per note, so on a long loop it jumps at each retrigger. For a smooth sweep, send the sound to a rack entry with an EQ and automate its frequency with `.set()`.

```js
rack({
  vinyl: [vst("MEqualizer", { eQ1Enable1: "On", eQ1Type1: "LowPass", eQ1Frequency1: 500, eQ1Q1: 1.4 }), "master"],
})
$: s("fg_crackle").slow(2).clip(1).fx("vinyl")

// 1 minute = 24 bars at setcps(0.4): bars = seconds * cps
$: arrange(
  [24, silence.set("vinyl", { eQ1Frequency1: saw.range(500, 1000).slow(24) })],
  [16, silence.set("vinyl", { eQ1Frequency1: 1000 })]   // hold until the song loops
)
```

- `.slow()` on the `saw` must equal the section length in bars. Sections add up to the song length.
- `eQ1Type1`: `"LowPass"` opens upward, `"HighPass"` thins the sound. `eQ1Q1` adds resonance.
- Remove any `.hpf()` above the sweep's start frequency, or the sound goes silent.
- 500→1000 Hz is gentle. 500→4000 Hz is an obvious opening.
- Works the same for synths: put the EQ after the instrument in its chain.

## Chords under a vocal

To create the vocal itself (lyrics, generation, key check, chops), use [jelly-vocals](../jelly-vocals/SKILL.md).

No melody; open voicings (middle note up an octave, sevenths on top, inversions) rolled as in "Human piano", a different voicing every 4 bars, small answering note at each phrase end.

## Change knobs over time

```js
$: note("c3 e3 g3").s("pad").set("pad", { cutoff: sine.range(.2, .6).slow(8) })
$: s("cp*2").fx("verb").set("verb", { mix: "<.2 .6>" })
$: note("c3 e3 g3").s("pad").cc(1, sine.range(0, 1).slow(4))
```

- `.set("entry", { param: pattern })` is temporary. Values in `rack({...})` are what knobs return to. `.set` is never saved to `.rack`.
- Param keys: camelCase (`dryWet`) or quoted original (`"Dry/Wet"`). Autocomplete lists keys, range, current value.
- Numbers use the plugin range. Strings use plugin units (`"-18 dB"`, `"1/8 D"`, `"Gemini"`).
- `bypass: true` turns a plugin off without removing it.
- `.cc(n, v)` sends MIDI CC to a synth entry (`v` 0..1 → 0..127). CC with no note sends only the CC.
- Any `.set(...)` that is not `.set("entry", { ... })` is Strudel's own pattern aligner.

## Workflow

Copy and track:

```
- [ ] Read current sketch from Documents\Strudel Jelly\sketches\ (now: my first sketch.js)
- [ ] Resolve real plugin names from plugins.md (or the scan cache)
- [ ] If using Serum, always `vst("Serum 2")` and pick a Serum 2 preset or S1 `.fxp`
- [ ] If using Splice audio, grep splice-samples.tsv and copy needed wavs into Documents\Strudel Jelly\samples
- [ ] Write rack + patterns; synths via .s, effects via .fx
- [ ] `master` = `MCompressor` → `Limiter6-x64`, and every part reaches it
- [ ] Piano / keys: follow "Human piano" (rolled chords, patterned velocity, 8-bar phrase, late drift)
- [ ] Built-in colour with Strudel effects where plugins are unnecessary
- [ ] Keep superdough effect routes ≤ 7
- [ ] Write the full .js sketch file; leave .rack alone
```

Live edit: write the `.js` file. If the open sketch has unsaved edits, the app will not reload it — wait until it is saved, or ask the user to save. Agent does not host plugins; the app plays the reloaded code.

## Do not

- Pass plugin paths to `vst()`
- Pass Serum `.fxp` paths to `vst()`
- Put a `D:\` sample path in `s()` — copy into `Documents\Strudel Jelly\samples` first
- Put patterns inside `vst(..., { cutoff: sine... })` — use `.set()`
- Treat `master` as a special bus unless the code routes to it
- Assume a plugin from vst-docs examples is installed
- Use `.s()` on an effect or `.fx()` on a synth
