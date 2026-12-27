# Strudel Jelly examples

Plugin names below are from [plugins.md](plugins.md). Re-check that list before reuse; installs change.

Built-in docs examples (`Vital`, `Diva`, `Pro-L 2`) are **not** installed here.

## Default starter (no plugins)

```js
setcps(0.5)

$: s("bd*2, ~ sd, [~ hh]*4").bank("RolandTR909")

$: note("<c2 eb2 g2 bb1>*2").s("sawtooth")
  .lpf(sine.range(300, 1400).slow(4)).decay(.15).sustain(0)

$: n("0 2 4 <6 7>").scale("C4:minor").s("gm_epiano1")
  .room(.6).slow(2)
```

## Built-in effects only

```js
setcps(0.5)

$: s("bd*4, [~ sd]*2, hh*8").bank("RolandTR909")
  .gain(.9).room(.15)

$: note("c2 [~ c2] eb2 g1").s("sawtooth")
  .lpf(sine.range(200, 1200).slow(8)).resonance(8)
  .decay(.2).sustain(0).delay(.25).delaytime(.125)
```

## One VST synth

```js
setcps(0.5)

rack({
  keys: vst("Helm"),
})

$: s("bd*4, hh*8")
$: note("<c3 eb3 g3 bb3>").s("keys").slow(2)
```

## Synth + rack effects + master

```js
setcps(0.5)

rack({
  lead:   vst("Serum 2"),
  verb:   [vst("Raum"), "master"],
  delay:  [vst("Replika"), "master"],
  master: [vst("MCompressor"), vst("Limiter6-x64", { ceiling: -1 })],
})

$: s("bd*4, [~ sd]*2, hh*8").fx("master")

$: note("<c3 eb3 g3>/2").s("lead")
  .fx("verb")
```

`verb` already routes to `master`, so `.fx("verb")` is enough. `.fx("verb").fx("master")` would loop and fail.

## Inline effect on drums only

```js
$: s("bd*4, hh*8")
  .fx(vst("MSaturator"))
  .fx("master")
```

## Inline chain ending in a rack entry

```js
$: note("c2*4").s("lead")
  .fx([vst("Graillon 2"), vst("Raum"), "master"])
```

## Patterned knobs (not saved)

```js
rack({
  bass: vst("Massive"),
  verb: vst("ValhallaSupermassive_x64"),
})

$: note("c1 [~ c2] eb1").s("bass")
  .set("bass", { cutoff: sine.range(.2, .6).slow(8) })

$: s("cp*2").fx("verb")
  .set("verb", { mix: "<.2 .6>" })
```

Param keys must match that plugin. If `cutoff` / `mix` are wrong, hover `vst("Massive")` or autocomplete inside `{ }`.

## Piano velocity (human playing)

Match `.velocity()` structure to the notes. `.gain()` stays the mix level.

```js
$: note("<[e3 g3 b3] [d3 fs3 a3] [c3 e3 g3] [b2 d3 fs3]>")
  .s("kontakt8")
  .velocity("<[0.86 0.58 0.72] [0.80 0.54 0.68] [0.78 0.52 0.66] [0.74 0.50 0.64]>")
  .gain(0.55)
  .fx("verb")

$: note("e4 ~ g4 fs4  e4 d4 ~ b3  e4 ~ g4 a4  fs4 ~ e4 ~")
  .s("kontakt8")
  .velocity("0.90 ~ 0.72 0.62  0.78 0.56 ~ 0.48  0.86 ~ 0.70 0.82  0.60 ~ 0.74 ~")
  .gain(0.8)
  .fx("verb")
```

Broken chords: downbeat sits, middle softer, top lifts. Melody: phrase start strong, passing notes lighter, peak lifted, cadence home.

## MIDI CC on a synth

```js
$: note("c3 e3 g3").s("lead").cc(1, sine.range(0, 1).slow(4))
```

## Bypass without removing

```js
rack({
  master: [vst("MCompressor", { bypass: true }), vst("Limiter6-x64", { ceiling: -1 })],
})
```

Mixer bypass writes the same `bypass: true`.

## Send every pattern through master

```js
all(x => x.fx("master"))
```

Place after `rack({ master: ... })`. `master` must be an effect entry.

## User sample

Drop a folder `Documents\Strudel Jelly\samples\my_kick` with wavs, then:

```js
$: s("my_kick*4")
```

## Splice sample from D:

Grep `splice-samples.tsv`, copy one wav into `Documents\Strudel Jelly\samples\dark_kick\kick.wav`, then:

```js
$: s("dark_kick*4")
```

## Serum Splice preset

Always `vst("Serum 2")`. Prefer a Serum 2 `.SerumPreset`. S1 `.fxp` from `serum-presets.md` also loads in Serum 2. Code only names the plugin:

```js
rack({ bass: vst("Serum 2") })
$: note("c1 [~ c2] eb1").s("bass")
```

User loads the preset in the Serum 2 window. Then Save state. Do not write the preset path into `vst()`.

## Wrong vs right

```js
// wrong: path
vst("C:/Program Files/Common Files/VST3/Serum.vst3")

// wrong: preset path
vst("D:/Ableton - original/Samples/Splice/presets/Serum/Ambient Keys/BS Fatty.fxp")

// right
vst("Serum 2")

// wrong: D: sample path
$: s("D:/Ableton - original/Samples/Splice/Samples/packs/...")

// right: after copy into Documents\Strudel Jelly\samples\dark_kick
$: s("dark_kick")

// wrong: pattern inside vst()
vst("Serum 2", { mainVol: sine.range(.2, .8) })

// right
vst("Serum 2")
$: note("c3").s("lead").set("lead", { filter1Freq: sine.range(.2, .8) })

// wrong: play an effect
$: s("verb")

// right
$: s("bd*4").fx("verb")
```
