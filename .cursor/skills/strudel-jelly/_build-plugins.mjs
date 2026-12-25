import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const cachePath = path.join(process.env.APPDATA, 'Strudel Jelly', 'vst-plugins.json');
const j = require(cachePath);
const outDir = path.dirname(fileURLToPath(import.meta.url));

const records = [];
const skipped = [];
for (const [file, rec] of Object.entries(j.files || {})) {
  if (rec.skipped) skipped.push({ path: file, reason: rec.skipped });
  for (const p of rec.plugins || []) {
    records.push({
      name: p.name,
      vendor: p.vendor || '',
      kind: p.kind || 'effect',
      format: p.format || '',
      category: p.category || '',
      version: p.version || '',
      path: p.path || file,
      params: (p.params || [])
        .map((x) => ({
          key: x.key,
          name: x.name,
          min: x.min,
          max: x.max,
          def: x.def,
          unit: x.unit || '',
          choices: x.choices || undefined,
        }))
        .filter((x) => x.key),
    });
  }
}

const byName = new Map();
for (const p of records) {
  const prev = byName.get(p.name);
  if (!prev || (prev.format !== 'VST3' && p.format === 'VST3')) byName.set(p.name, p);
}
const catalogue = [...byName.values()].sort(
  (a, b) => a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }),
);

function usefulKeys(p) {
  const keys = p.params.map((x) => x.key).filter((k) => k !== 'bypass');
  if (keys.length <= 24) return keys;
  const prefer = keys.filter((k) =>
    /mix|wet|dry|cutoff|cut|gain|drive|freq|time|feed|room|size|decay|thresh|ratio|ceil|out|level|reso/i.test(k),
  );
  return [...new Set([...keys.slice(0, 12), ...prefer])].slice(0, 24);
}

const json = {
  scannedAt: new Date().toISOString().slice(0, 10),
  source: '%APPDATA%/Strudel Jelly/vst-plugins.json',
  note: 'App catalogue prefers VST3 when both formats share a name. Use name with vst(), never path.',
  counts: {
    files: Object.keys(j.files || {}).length,
    records: records.length,
    catalogue: catalogue.length,
    synth: catalogue.filter((p) => p.kind === 'synth').length,
    effect: catalogue.filter((p) => p.kind !== 'synth').length,
    skipped: skipped.length,
  },
  skipped,
  plugins: catalogue.map((p) => ({
    name: p.name,
    vendor: p.vendor,
    kind: p.kind,
    format: p.format,
    category: p.category,
    version: p.version,
    paramCount: p.params.length,
    params: p.params.map((x) => x.key),
  })),
};
fs.writeFileSync(path.join(outDir, 'plugins.json'), JSON.stringify(json, null, 2));

const row = (p) => {
  const cat = (p.category || '').replace(/\|/g, ' / ');
  return `| \`${p.name}\` | ${p.vendor} | ${p.format} | ${cat} | ${p.params.length} |`;
};

const synth = catalogue.filter((p) => p.kind === 'synth');
const fx = catalogue.filter((p) => p.kind !== 'synth');

let md = '';
md += '# Installed VST plugins\n\n';
md += 'Snapshot from the Strudel Jelly scan cache. Re-check `%APPDATA%\\Strudel Jelly\\vst-plugins.json` after installing plugins or Rescan.\n\n';
md += 'Use the **name** column in `vst("...")`. Paths are rejected. If VST3 and VST2 share a name, the app loads VST3.\n\n';
md += '| | |\n| --- | --- |\n';
md += `| Catalogue names | ${catalogue.length} |\n`;
md += `| Synths | ${synth.length} |\n`;
md += `| Effects | ${fx.length} |\n`;
md += `| Scan files | ${Object.keys(j.files || {}).length} |\n`;
md += `| Skipped files | ${skipped.length} |\n\n`;

md += '## Synths — play with `.s("entry")`\n\n';
md += '| Name | Vendor | Format | Category | Params |\n| --- | --- | --- | --- | --- |\n';
md += `${synth.map(row).join('\n')}\n\n`;

md += '## Effects — route with `.fx("entry")` or `.fx(vst("..."))`\n\n';
md += '| Name | Vendor | Format | Category | Params |\n| --- | --- | --- | --- | --- |\n';
md += `${fx.map(row).join('\n')}\n\n`;

md += '## Handy picks\n\n';
md += '| Job | Use |\n| --- | --- |\n';
md += '| Main synth | `Serum`, `Serum 2`, `Massive`, `Helm` |\n';
md += '| Sampler / ROMpler | `Kontakt 8`, `LABS`, `DecentSampler`, `BBC Symphony Orchestra`, `Originals - Intimate Strings` |\n';
md += '| Reverb | `Raum`, `MCharmVerb`, `MConvolutionEZ`, `ValhallaSupermassive_x64` |\n';
md += '| Delay | `Replika`, `readelay-standalone`, `ValhallaFreqEcho_x64` |\n';
md += '| EQ / filter | `MEqualizer`, `reaeq-standalone`, `MBandPass`, `MComb` |\n';
md += '| Dynamics | `MCompressor`, `Supercharger`, `MAGC`, `reacomp-standalone`, `Limiter6-x64`, `reagate-standalone` |\n';
md += '| Distortion / colour | `MSaturator`, `MWaveShaper`, `MWaveFolder`, `MBitFun`, `Vinyl`, `Guitar Rig 5` |\n';
md += '| Modulation | `MFlanger`, `MPhaser`, `MTremolo`, `MVibrato`, `MAutopan` |\n';
md += '| Pitch | `Graillon 2`, `MAutoPitch` |\n';
md += '| Stereo | `MStereoExpander`, `MSpectralPan` |\n\n';

md += '## Name aliases (same product, different scan name)\n\n';
md += 'Prefer the catalogue name on the left.\n\n';
md += '| Use this | Also scanned as |\n| --- | --- |\n';
md += '| `Helm` | `helm`, `helm64` (VST2) |\n';
md += '| `Serum` | `Serum_x64` (VST2) |\n';
md += '| `Serum 2 FX` | `SerumFX`, `SerumFX_x64` (VST2) |\n';
md += '| `Kontakt` | VST2 `Kontakt` still listed separately from VST3 |\n';
md += '| `LABS` | `LABS (64 Bit)` |\n';
md += '| `BBC Symphony Orchestra` | `BBC Symphony Orchestra (64 Bit)` |\n';
md += '| `Originals - Intimate Strings` | `Originals - Intimate Strings (64 Bit)` |\n';
md += '| `Alev Lenz - 3` | `Alev Lenz - 3 (64 Bit)` |\n';
md += '| `Graillon 2` | `Graillon 2-64` (VST2 extra name) |\n\n';

md += '## Param keys (for `vst(..., { key: value })` and `.set()`)\n\n';
md += 'Full key lists live in [plugins.json](plugins.json). Short lists below skip `bypass`. Plugins with huge maps (Kontakt, Reaktor, Guitar Rig, Serum) only show a starter slice — hover the plugin in the app for the rest.\n\n';

for (const p of catalogue) {
  const keys = usefulKeys(p);
  if (!keys.length) continue;
  md += `- **${p.name}** (${p.kind}, ${p.params.length}): ${keys.map((k) => `\`${k}\``).join(', ')}`;
  if (p.params.length > keys.length + 1) md += ', …';
  md += '\n';
}

md += '\n## Skipped during scan\n\n';
if (!skipped.length) md += 'None.\n';
else {
  md += '| Reason | File |\n| --- | --- |\n';
  for (const s of skipped) md += `| ${s.reason} | \`${s.path}\` |\n`;
  md += '\n`MSpectralPan` still loaded as VST3. `Helm\\helm.vst3` is a folder helper; `Helm` itself scanned from another file. `BIAS_AMP2_x64.dll` did not load.\n';
}

md += '\n## Tools / not for music racks\n\n';
md += 'Usually skip in sketches: `MAnalyzer`, `MLoudnessAnalyzer`, `MOscilloscope`, `MStereoScope`, `MTuner`, `MMetronome`, `MNotepad`, `MRecorder`, `MRatio`, `MRatioMB`, `MFreeformPhase`, `MChannelMatrix`, `MCCGenerator`, `MNoiseGenerator`, `MOscillator`, `Splice Sounds Listener`, `Splice Bridge`, `Splice Sounds`, `Dubler Midi Capture`, `Klimper Main`, `Klimper Track`, `reacontrolmidi-standalone`, `reastream-standalone`, `Komplete Kontrol`, `Maschine 2`.\n';

fs.writeFileSync(path.join(outDir, 'plugins.md'), md);
console.log('wrote plugins.md and plugins.json');
console.log('catalogue', catalogue.length, 'synth', synth.length, 'fx', fx.length);
console.log('md lines', md.split(/\n/).length);
