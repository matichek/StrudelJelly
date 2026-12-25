---
name: jelly-spaces
description: >-
  Reverb + echo space presets for Strudel Jelly (close, room, sea, far,
  horizon, phone, ghost reversed, deep octave-down) with ping-pong echo and
  per-section assignment. Use when the user wants reverb, echo, delay, depth,
  distance, "far away" or "closer" sounds, throws, or more variety on vocal
  chops, one-shots, percussion or melodies in a Strudel Jelly sketch.
---

# Spaces: reverb + echo presets

A space = one reverb entry + echo repeats + tone. Distance comes from four things:

| Closer | Farther |
|--------|---------|
| little wet | fully wet |
| bright (`lp` 7000) | dull (`lp` 2000) |
| short, tight echo, centre | long gap, wide ping-pong |
| louder | quieter, low cut higher |

## Presets

| Name | Feel | Good for |
|------|------|----------|
| `close` | in your ear, one quick slap | final chorus, breakdown intimacy |
| `room` | small and near | pre-chorus, busy parts |
| `sea` | wide SeaBeams wash, long echo | chorus hook |
| `far` | across a valley | verses |
| `horizon` | barely there, very slow echo | intro, outro |
| `phone` | narrow, old line | verse 2 contrast |
| `ghost` | reversed, swells in from distance | builds, before a drop |
| `deep` | octave down, dark | bridge, drop |

## Rack entries

```js
verb:   [vst("ValhallaSupermassive_x64"), "duck"],          // song reverb (SeaBeams)
chopfx: [vst("MEqualizer", { eQ1Enable1: "On", eQ1Type1: "HighPass", eQ1Frequency1: 350,
  eQ2Enable2: "On", eQ2Type2: "LowPass", eQ2Frequency2: 5500 }), "verb"],
vnear:  [vst("Raum", { size: 18, decay: 0.5, predelay: 6, diffusion: 60, damp: 40, modulation: 10, mix: 22 }), "duck"],
vfar:   [vst("MEqualizer", { eQ1Enable1: "On", eQ1Type1: "HighPass", eQ1Frequency1: 120,
  eQ2Enable2: "On", eQ2Type2: "LowPass", eQ2Frequency2: 3500 }),
  vst("ValhallaSupermassive_x64", { mix: 100, delaySync: "Msec", delayMs: 450, delayWarp: 60,
  feedback: 82, density: 100, width: 100, lowCut: 100, highCut: 6000,
  modRate: 0.4, modDepth: 55, mode: "Gemini" }), "duck"],
```

Jelly allows 7 effect routes for superdough sounds. `master`, `room`, `duck`, `vinyl` plus these three use all 7. New presets must reuse an entry and differ in echo, tone or `speed`.

## Code

```js
// into = rack entry, gap = echo time in bars, taps = repeats, fall = level kept per repeat,
// lp / dark = top end and loss per repeat, width = ping-pong
let spaces = {
  close:   { into: 'vnear',  gap: 1/16, taps: 1, level: 0.30, fall: 0.40, hp: 250, lp: 7000, dark: 0.85, width: 0.20 },
  room:    { into: 'vnear',  gap: 3/16, taps: 2, level: 0.28, fall: 0.55, hp: 300, lp: 6000, dark: 0.85, width: 0.30 },
  sea:     { into: 'chopfx', gap: 3/4,  taps: 6, level: 0.30, fall: 0.66, hp: 350, lp: 5000, dark: 0.80, width: 0.38 },
  far:     { into: 'vfar',   gap: 3/4,  taps: 4, level: 0.24, fall: 0.70, hp: 500, lp: 2600, dark: 0.85, width: 0.30 },
  horizon: { into: 'vfar',   gap: 3/2,  taps: 4, level: 0.20, fall: 0.72, hp: 600, lp: 2000, dark: 0.85, width: 0.45 },
  phone:   { into: 'vnear',  gap: 3/8,  taps: 3, level: 0.26, fall: 0.55, hp: 900, lp: 2800, dark: 0.95, width: 0.40 },
  ghost:   { into: 'vfar',   gap: 3/8,  taps: 3, level: 0.24, fall: 0.65, hp: 400, lp: 3500, dark: 0.85, width: 0.35, speed: -1 },
  deep:    { into: 'vfar',   gap: 1,    taps: 3, level: 0.30, fall: 0.60, hp: 120, lp: 1800, dark: 0.85, width: 0.25, speed: 0.5 },
}

// [bars, preset, pattern]; bar total must equal the song
let form = [[4, null, silence], [4, 'horizon', chopLong], [16, 'far', chopSparse]]

let space = (name) => {
  let p = spaces[name]
  let dry = arrange(...form.map(([bars, where, pat]) => [bars, where === name ? pat : silence]))
    .speed(p.speed ?? 1).clip(4).attack(0.04).release(0.4)
  let tap = (i) => dry.late(i * p.gap)
    .gain(p.level * p.fall ** i)
    .pan(i === 0 ? 0.5 : 0.5 + (i % 2 ? -p.width : p.width))
    .hpf(p.hp).lpf(p.lp * p.dark ** i)
  return stack(...Array.from({ length: p.taps + 1 }, (_, i) => tap(i))).fx(p.into)
}

$: stack(...Object.keys(spaces).map(space))
```

Use single quotes for preset and entry names (double quotes become mini-notation). Echo is applied after `arrange`, so tails ring into the next section.

## Rules

- Change space by section, not by note. Neighbouring sections should contrast (near after far).
- Long echoes need sparse sources: with `gap` 3/4 or more, at most two hits per 4 bars.
- Echo repeats the old chord into the next bar. If it clashes, use fewer `taps` or a lower `fall`.
- `ghost` and `deep` only work on samples (`s()`), not rack synths. `deep` keeps the key; other `speed` values do not.
- For rack synths, `late` copies work but `lpf`/`hpf`/`pan` do not; shape tone in the entry's EQ.
- Say what was not heard: pitch and structure can be checked, the sound cannot.
