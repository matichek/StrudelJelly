# Strudel Jelly reference

Usage details for the skill. App docs: README.md, in-app Docs (`F1`), `src/docs/vst-docs.js`. Engine contract: `src/vst/CONTRACT.md`.

## Files

| What | Where |
| --- | --- |
| Sketches | `Documents\Strudel Jelly\sketches\<name>.js` |
| Current sketch | `Documents\Strudel Jelly\sketches\my first sketch.js` |
| Plugin state | same folder, `<name>.rack` |
| User samples | `Documents\Strudel Jelly\samples` (folder = one sound) |
| Splice sample packs | `D:\Ableton - original\Samples\Splice\Samples\packs` |
| Splice Serum presets | `D:\Ableton - original\Samples\Splice\presets\Serum` |
| Plugin scan cache | `%APPDATA%\Strudel Jelly\vst-plugins.json` |
| Sound download cache | app userData `sound-cache` |

Each sample folder name becomes the sound: `my_kick` → `s("my_kick")`. Loose files land in `my_sounds`.

Splice wavs on D: are not auto-loaded. Copy chosen files into `Documents\Strudel Jelly\samples\<sound>\`, then reload / play. Pack index: [splice-packs.md](splice-packs.md). File index: [splice-samples.tsv](splice-samples.tsv).

Always `vst("Serum 2")`. Serum presets (`.SerumPreset` or S1 `.fxp`) are not loaded by `vst()`. Load them in the Serum 2 window, then Save state. Catalogue: [serum-presets.md](serum-presets.md).

## Keys

| Key | Action |
| --- | --- |
| `Ctrl+Enter` | Play / update |
| `Ctrl+.` | Stop |
| `Ctrl+K` | Search functions, sounds, sketches, commands |
| `Ctrl+N` / `Ctrl+S` | New sketch / save |
| `F1` | Docs for function under cursor |
| Ctrl+click plugin name | Open plugin window |

Vim (Settings): `:w` plays, `:q` stops.

## App panes

- **Sketches** — list, new, duplicate, rename, open folder
- **Sounds** — Mine / Drums / Samples / Synths; click inserts code; drop files/folders to add
- **Mixer** — one card per rack entry; add/reorder/bypass/remove plugins; edits `rack({...})`
- **Docs** — every Strudel function + VST group (`rack`, `vst`, `fx`, `set`, `cc`)
- **Export** — WAV from cycle A to B, plugins included, tail for reverb/delay
- **Settings** — audio device/buffer, plugin folders, Rescan, “Plugin knobs update code”, offline sounds

Status pills on rack lines: `loaded`, `N routes`, `bypassed`, `loading`, `not installed`, `crashed` (click reload).

## Plugin scan

Default Windows folders:

- `C:\Program Files\Common Files\VST3`
- `C:\Program Files\VSTPlugins`
- `C:\Program Files\Steinberg\VSTPlugins`
- `C:\Program Files\Common Files\VST2`
- `C:\Program Files\Common Files\Steinberg\VST2`

Plus folders added in **Settings → Plugins**. After installing a plugin: Rescan.

32-bit VST2 runs in `jelly-bridge32.exe`. A crashing plugin is quarantined; the app stays up. Reload from the pill.

`vst()` / autocomplete use names without requiring the vendor. VST2 copies of a VST3 plugin are hidden from the catalogue.

## `vst()` names and params

Accepted: `"Serum"`, `"serum"`, `"Xfer Records Serum"`.

Rejected: `"C:\\...\\Serum.vst3"`, `"Serum.vst3"`, empty string.

Params object:

- Keys: camelCase of the plugin parameter, or the original name in quotes
- Values in `rack` / `vst()`: number, string, or boolean only
- `bypass: true` — skip processing, keep the slot
- Unknown plugin: entry stays in the rack as missing; saved `.rack` state is kept

Hover a `vst("...")` call for the plugin card: Open editor, Parameters, Save state, and “Update code” when the plugin value differs from code.

Settings → **Plugin knobs update code**: turning a knob rewrites a value **already written** in the rack. Unwritten keys stay out of the code.

## Rack routing

```
rack entry chain:  [vst("A"), vst("B"), "otherEntry"]
                                         ^ default next (effects only)
```

- First plugin `kind` sets entry kind
- Route into a synth entry is an error
- Missing `next` name is an error
- Cycles (`a → b → a`) are an error
- Entries with the same name keep their running instances on re-eval
- Deleted mixer entries can be restored for 10 minutes

Inline `.fx(vst(...))` chains are not mixer cards. They still load and can be opened from the hover card / Ctrl+click.

## `.fx()` targets

| Form | Meaning |
| --- | --- |
| `.fx("verb")` | rack effect entry |
| `.fx(vst("Raum"))` | this pattern only |
| `.fx([vst("Raum"), vst("Replika")])` | inline chain |
| `.fx([vst("Raum"), "master"])` | inline chain then rack entry |

`.fx("verb")` can take a pattern of names. Wrong kind or unknown name → `line N: ...` in the error pill.

Built-in sounds that enter plugins are captured on extra streams. Stream 0 is the dry mix. Max 8 streams → **7** distinct effect routes for superdough sounds. Extra unique routes play dry and report an error. Rack synths are MIDI and do not consume those streams.

## `.set()` vs Strudel `.set()`

Jelly: `.set("entry", { key: valueOrPattern })` — string + object literal.

Anything else is `@strudel/core` `.set()` (alignment). Continuous `.set` patterns are segmented internally.

`.set` values never write `.rack`. `base` in the rack file is the return-to value from code / plugin state.

## `.cc()`

`.cc(n, v)` on a pattern aimed at a synth entry. `v` in 0..1 scales to MIDI 0..127. Hap with CC and no note sends only CC.

## `.velocity()`

`.velocity()` / `.vel()` is 0..1. Unset haps use `0.9`.

Rack synth MIDI note-on velocity:

```
round(127 * clamp01((velocity ?? 0.9) * (gain ?? 1)))
```

Minimum MIDI velocity is 1. `.gain()` therefore changes both mix and how hard a VST is hit. For human dynamics, pattern `.velocity()` and leave `.gain()` as the part level.

Align velocity mini-notation with the notes (`<>` per cycle, `[]` groups, `~` rests). See SKILL.md **Velocity (human playing)** and examples.md.

## Built-in effects (short list)

Use these before reaching for a plugin:

`gain`, `velocity`, `pan`, `speed`, `lpf`/`cutoff`, `hpf`/`hcutoff`, `bpf`, `resonance`/`lpq`, `attack`, `decay`, `sustain`, `release`, `room`, `roomsize`, `delay`, `delaytime`, `delayfeedback`, `crush`, `shape`, `distort`, `coarse`, `cut`, `clip`, `legato`, `jux`, `off`, `sometimes`

Confirm names and ranges in Docs. Mini-notation lives in double-quoted strings (`"bd*4"`). Plugin names and `.set` keys are plain strings (the transpiler protects them).

## List installed plugins (agent)

Start with [plugins.md](plugins.md) and [plugins.json](plugins.json). Refresh after Rescan:

```
node .cursor/skills/strudel-jelly/_build-plugins.mjs
```

Or read the scan cache:

```js
const j = require(process.env.APPDATA + '/Strudel Jelly/vst-plugins.json');
for (const f of Object.values(j.files || {}))
  for (const p of f.plugins || [])
    console.log([p.kind, p.format, p.name, p.vendor].join('\t'));
```

Deduplicate by name. Prefer VST3 when both formats exist. `kind` is `synth` or `effect`.

Param keys for one plugin: read that plugin’s `params[].key` in the same cache, or hover / autocomplete in the app.

## Errors worth recognising

- `vst() needs the name of an installed plugin`
- `vst() takes an installed plugin's name, not a path`
- `"x" needs a plain value here; use .set("entry", { x: pattern })`
- `.s("x"): "x" is an effect; route audio into it with .fx("x")`
- `.fx("x"): "x" is a synth; play it with .s("x")`
- `.fx("x"): there is no rack entry "x"`
- `rack routes loop: ...`
- `too many different effect routes for superdough sounds (at most 7)`
- pill `not installed` / `crashed`

## Live edit

Agent writes `Documents\Strudel Jelly\sketches\<name>.js`. The app watches that folder. Reload happens only when the open sketch has no unsaved edits. If music is playing and hot reload is on, the pattern updates after ~450ms. Half-typed or invalid code is skipped; the last good pattern keeps playing.

If the editor shows **Edited**, the file write stays on disk but the editor keeps the user's buffer. Ask them to save (`Ctrl+S`) or wait until autosave finishes, then write again.

Watch ignores `.rack` and other non-`.js` files. Do not edit `.rack` to change the song.

## Runtime names (eval scope)

`rack`, `vst`, `Pattern.fx`, `Pattern.set` (Jelly form), `Pattern.cc`, plus the full Strudel scope (`note`, `s`, `n`, `stack`, `all`, `setcps`, mini-notation, tonal, webaudio).
