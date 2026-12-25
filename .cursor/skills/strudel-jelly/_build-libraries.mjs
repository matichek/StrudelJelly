import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = path.dirname(fileURLToPath(import.meta.url));
const SERUM = String.raw`D:\Ableton - original\Samples\Splice\presets\Serum`;
const PACKS = String.raw`D:\Ableton - original\Samples\Splice\Samples\packs`;
const AUDIO = /\.(wav|aif|aiff|flac|mp3|ogg)$/i;

const walk = (dir, test, acc = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, test, acc);
    else if (test(e.name)) acc.push(p);
  }
  return acc;
};

const tokens = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

const roleFromTokens = (t) => {
  const hit = (...xs) => t.some((x) => xs.includes(x) || xs.some((k) => k.length > 3 && x.includes(k)));
  if (hit('bass', 'bs', 'ba', '808', '803', 'reese', 'sub', 'midrangebass')) return 'bass';
  if (hit('lead', 'ld', 'pluck', 'pl', 'pluck')) return 'lead';
  if (hit('pad', 'pd')) return 'pad';
  if (hit('keys', 'key', 'ky', 'piano', 'organ')) return 'keys';
  if (hit('arp', 'arpeggio', 'ar')) return 'arp';
  if (hit('chord', 'chords', 'ch')) return 'chord';
  if (hit('fx', 'sfx', 'noise', 'riser', 'impact', 'atmos')) return 'fx';
  if (hit('drum', 'perc', 'kit')) return 'drum';
  return null;
};

const roleOf = (file, pack) => roleFromTokens(tokens(file)) || roleFromTokens(tokens(pack)) || 'synth';

const packTags = (pack, files) => {
  const blob = tokens(pack + ' ' + files.join(' ')).join(' ');
  const tags = [];
  const add = (tag, re) => { if (re.test(blob)) tags.push(tag); };
  add('drums', /\b(drums?|kicks?|snares?|hats?|hihat|claps?|percs?|kits?)\b/);
  add('vocals', /\b(vocals?|vox|acapellas?|choirs?)\b/);
  add('bass', /\b(bass|808|reese)\b/);
  add('loops', /\b(loops?|bpm)\b/);
  add('oneshots', /\b(oneshots?|hits?|stabs?)\b/);
  add('fx', /\b(fx|sfx|foley|atmos|ambien(?:t|ce)|textures?|drones?)\b/);
  add('keys', /\b(piano|keys?|rhodes|organs?)\b/);
  add('guitar', /\bguitars?\b/);
  add('synth', /\b(synths?|leads?|pads?|arps?)\b/);
  return tags.length ? tags : ['misc'];
};

if (!fs.existsSync(SERUM)) throw new Error('missing Serum presets: ' + SERUM);
if (!fs.existsSync(PACKS)) throw new Error('missing sample packs: ' + PACKS);

const presets = walk(SERUM, (n) => n.toLowerCase().endsWith('.fxp'))
  .map((p) => {
    const rel = path.relative(SERUM, p);
    const pack = rel.split(path.sep)[0];
    const file = path.basename(p);
    return { pack, file, rel, role: roleOf(file, pack), path: p };
  })
  .sort((a, b) => a.pack.localeCompare(b.pack) || a.file.localeCompare(b.file));

const packs = fs.readdirSync(PACKS, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort((a, b) => a.localeCompare(b));

const samples = [];
for (const pack of packs) {
  const root = path.join(PACKS, pack);
  for (const p of walk(root, (n) => AUDIO.test(n))) {
    samples.push({
      pack,
      rel: path.relative(root, p).split(path.sep).join('/'),
      file: path.basename(p),
      path: p,
    });
  }
}
samples.sort((a, b) => a.pack.localeCompare(b.pack) || a.rel.localeCompare(b.rel));

const byPack = new Map();
for (const s of samples) {
  if (!byPack.has(s.pack)) byPack.set(s.pack, []);
  byPack.get(s.pack).push(s);
}

const serumByPack = new Map();
for (const p of presets) {
  if (!serumByPack.has(p.pack)) serumByPack.set(p.pack, []);
  serumByPack.get(p.pack).push(p);
}

const roles = {};
for (const p of presets) roles[p.role] = (roles[p.role] || 0) + 1;

const serumMd = [
  '# Serum presets (Splice)',
  '',
  'Source of truth: `D:\\Ableton - original\\Samples\\Splice\\presets\\Serum`',
  '',
  `Snapshot: ${new Date().toISOString().slice(0, 10)}. Rebuild: \`node .cursor/skills/strudel-jelly/_build-libraries.mjs\`.`,
  '',
  '| | |',
  '| --- | --- |',
  `| Presets | ${presets.length} \`.fxp\` |`,
  `| Packs | ${serumByPack.size} |`,
  `| Roles (from names) | ${Object.entries(roles).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ')} |`,
  '',
  'These are Serum 1 `.fxp` files. Always play them with `vst("Serum 2")`. Serum 2 loads S1 `.fxp`. Do not use `vst("Serum")`.',
  '',
  'Prefer a native Serum 2 `.SerumPreset` from `Documents\\Xfer\\Serum 2 Presets\\Presets` when one fits. Use this S1 list when the S1 sound is the better match.',
  '',
  'Jelly cannot load a preset from sketch code. `vst()` takes the plugin name only. Do not pass a preset path to `vst()`. Do not hand-edit `.rack`.',
  '',
  'Use:',
  '',
  '1. Pick a preset from this list (search by pack, role, or filename), or a Serum 2 `.SerumPreset`.',
  '2. Put `vst("Serum 2")` in the rack.',
  '3. Ask the user to open the Serum 2 window and load the preset (drag onto Serum 2, or Serum menu → Load). Give the full path.',
  '4. After it is loaded, hover `vst("Serum 2")` → **Save state** so `<sketch>.rack` keeps it.',
  '',
  'A copy of many Splice Serum presets also lives under `Documents\\Xfer\\Serum Presets\\Presets\\Splice`. Prefer the D: path above when picking.',
  '',
];

for (const [pack, list] of serumByPack) {
  serumMd.push(`## ${pack} (${list.length})`, '');
  for (const p of list) serumMd.push(`- \`${p.file}\` — ${p.role}`);
  serumMd.push('');
}

const packsMd = [
  '# Splice sample packs',
  '',
  'Source of truth: `D:\\Ableton - original\\Samples\\Splice\\Samples\\packs`',
  '',
  `Snapshot: ${new Date().toISOString().slice(0, 10)}. Rebuild: \`node .cursor/skills/strudel-jelly/_build-libraries.mjs\`.`,
  '',
  '| | |',
  '| --- | --- |',
  `| Packs | ${packs.length} |`,
  `| Playable files | ${samples.length} |`,
  '',
  'Full file index (grep this, do not read whole): [splice-samples.tsv](splice-samples.tsv). Columns: `pack`, `rel`, `file`.',
  '',
  'Jelly only plays samples from `Documents\\Strudel Jelly\\samples`. A D: path in `s()` will not load.',
  '',
  'Use:',
  '',
  '1. Grep [splice-samples.tsv](splice-samples.tsv) or search pack folders for the sound you need.',
  '2. Copy **only the files you need** into `Documents\\Strudel Jelly\\samples\\<sound>\\`. Folder name becomes the sound: `dark_kick` → `s("dark_kick")`.',
  '3. Several wavs in one folder are variations: `s("dark_kick:2")` or `n("0 2 1").s("dark_kick")`.',
  '4. Ignore `.asd`, `.xmp`, `.zip`. Play `.wav` (and the rare `.aif`).',
  '5. Do not copy the whole 10k-file library unless the user asks.',
  '',
  '| Count | Pack | Tags |',
  '| ---: | --- | --- |',
];

for (const pack of packs) {
  const list = byPack.get(pack) || [];
  const tags = packTags(pack, list.map((s) => s.rel)).join(', ');
  packsMd.push(`| ${list.length} | ${pack.replace(/\|/g, '/')} | ${tags} |`);
}
packsMd.push('');

const tsv = ['pack\trel\tfile', ...samples.map((s) => `${s.pack}\t${s.rel}\t${s.file}`)].join('\n') + '\n';

const serumJson = {
  scannedAt: new Date().toISOString().slice(0, 10),
  root: SERUM,
  count: presets.length,
  packs: serumByPack.size,
  presets: presets.map(({ pack, file, rel, role }) => ({ pack, file, rel, role })),
};

fs.writeFileSync(path.join(outDir, 'serum-presets.md'), serumMd.join('\n'));
fs.writeFileSync(path.join(outDir, 'serum-presets.json'), JSON.stringify(serumJson, null, 2));
fs.writeFileSync(path.join(outDir, 'splice-packs.md'), packsMd.join('\n'));
fs.writeFileSync(path.join(outDir, 'splice-samples.tsv'), tsv);

console.log(`serum presets: ${presets.length} in ${serumByPack.size} packs`);
console.log(`samples: ${samples.length} in ${packs.length} packs`);
