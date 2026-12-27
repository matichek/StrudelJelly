// The Visuals pane: a jelly aquarium. Every sound in the pattern is a jellyfish in the colour of its `$:` block; it
// pumps on each note, swims higher for higher pitches and sinks to the bottom to sleep while its track is silent.
// Rain, vinyl and other noise beds are not jellies, they are weather.
// initVisuals({ container, scheduler, isPlaying, onPick }) -> { setVisible, setSource, reset, refreshColors, toggleBig }
import { patternBlocks, laneOf, BLOCK_COLORS } from '../viz.js';
import './visuals.css';

const VARS = [...BLOCK_COLORS, '--j-ink', '--j-edge', '--j-ground', '--j-panel', '--j-soft'];
const FACE = '#2B2430'; // eyes and mouths: dark on every pastel, in both themes
const AWAKE_BACK = 2; // cycles: a jelly stays up this long after its last note
const AWAKE_AHEAD = 1; // and wakes this long before its next one

// words in a sound name (split at _ - space and digits) that say what it is; checked in this order
const ROLES = [
  ['vocal', ['vox', 'vocal', 'vocals', 'voice', 'chop', 'acapella']],
  ['rain', ['rain']],
  ['dust', ['vinyl', 'crackle', 'noise', 'amb', 'ambience', 'atmos', 'hiss', 'wind']],
  ['kick', ['kick', 'bd']],
  ['snare', ['snare', 'sd', 'clap', 'cp', 'rim', 'rimshot', 'snap']],
  ['hat', ['hat', 'hats', 'hh', 'oh', 'ohat', 'chat', 'ride', 'cymbal', 'crash', 'cr', 'rd', 'shaker', 'sh']],
  ['perc', ['perc', 'tom', 'lt', 'mt', 'ht', 'cb', 'conga', 'bongo', 'tamb']],
  ['bass', ['bass', 'reese', 'sub']],
  ['pad', ['pad', 'strings', 'choir']],
];
const roleByName = (name) => {
  const words = name.toLowerCase().split(/[_\-\s\d:]+/);
  return ROLES.find(([, list]) => words.some((w) => list.includes(w)))?.[0] ?? null;
};
const DRUMS = new Set(['kick', 'snare', 'hat', 'perc']);
const WEATHER = new Set(['rain', 'dust']);
const ORDER = ['pad', 'keys', 'kick', 'vocal', 'snare', 'bass', 'hat', 'perc']; // left to right
const SIZE = { kick: 1.35, bass: 1.25, pad: 1.4, keys: 1.05, vocal: 1.1, snare: 0.9, perc: 0.7, hat: 0.5 };
const DEPTH = { vocal: 0.24, hat: 0.2, pad: 0.34, keys: 0.45, perc: 0.4, snare: 0.55, kick: 0.62, bass: 0.72 }; // 0 top, 1 floor

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rnd = (a, b) => a + Math.random() * (b - a);

export function initVisuals({ container, scheduler, isPlaying, onPick }) {
  container.innerHTML = `
    <div class="panel-head"><span class="panel-title">Aquarium</span><span class="head-spacer"></span>
      <button type="button" class="head-btn" data-testid="visuals-big" aria-pressed="false" title="Fill the window (Esc to go back)">Expand</button></div>
    <div class="pane-body aq"><canvas class="aq-canvas" data-testid="visuals-canvas" role="img" aria-label="Jellyfish showing which tracks are playing"></canvas></div>`;
  const canvas = container.querySelector('canvas');
  const bigBtn = container.querySelector('[data-testid=visuals-big]');
  const ctx = canvas.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  let visible = false;
  let raf = 0;
  let last = 0; // previous frame, ms
  let lastNow = null; // previous frame, cycles
  let colors = {};
  let src = { blocks: [], code: '' };
  let chunk = null; // { at, haps } notes around the playhead
  let w = 0;
  let h = 0;
  let mouse = null;
  const jellies = new Map(); // key -> jelly
  const weather = new Map(); // 'rain' | 'dust' -> 0..1 strength
  let drops = [];
  let bubbles = [];
  let ripples = [];

  function refreshColors() {
    const cs = getComputedStyle(document.documentElement);
    for (const v of VARS) colors[v] = cs.getPropertyValue(v).trim();
  }

  // ---------- notes ----------
  function describe(hap) {
    const v = hap.value !== null && typeof hap.value === 'object' ? hap.value : { note: hap.value };
    const lane = laneOf(v);
    const midi = typeof lane === 'number' ? lane : null;
    const name = v.s ? String(v.s) : '';
    const role = roleByName(name);
    const key = role && (DRUMS.has(role) || WEATHER.has(role) || role === 'vocal') ? role : name || 'synth';
    const level = clamp((v.gain ?? 0.8) * (v.velocity ?? 1), 0, 1);
    return { key, role, midi, level, wet: (v.room ?? 0) > 0.2 || /verb|far|sea|room|hall/i.test(String(v.fx ?? '')) };
  }
  const colorOfHap = (hap) => {
    const start = Math.min(...(hap.context?.locations ?? []).map((l) => l.start));
    const block = Number.isFinite(start) ? src.blocks.findLast((b) => b.start <= start) : null;
    return block?.color ?? '--j-oat';
  };
  function notesAround(now) {
    const at = Math.floor(now);
    if (chunk?.at === at) return chunk.haps;
    let haps = [];
    try {
      const from = Math.max(0, at - AWAKE_BACK);
      haps = (scheduler().pattern?.queryArc(from, at + 1 + AWAKE_AHEAD) ?? [])
        // each note once: where it starts, or (a long one that started earlier) its first piece in this window
        .filter((x) => x.whole && (x.hasOnset() || Number(x.part.begin) === from))
        .map((hap) => ({ hap, begin: Number(hap.whole.begin), end: Number(hap.endClipped), ...describe(hap) }));
    } catch (e) {
      console.warn('visuals', e);
    }
    chunk = { at, haps };
    addJellies(haps);
    return haps;
  }
  function addJellies(haps) {
    const fresh = new Map();
    for (const n of haps) {
      if (WEATHER.has(n.role) || jellies.has(n.key)) continue;
      if (!fresh.has(n.key)) fresh.set(n.key, []);
      fresh.get(n.key).push(n);
    }
    for (const [key, list] of fresh) {
      let { role } = list[0];
      if (!role) {
        const pitched = list.filter((n) => n.midi !== null);
        const mean = pitched.reduce((s, n) => s + n.midi, 0) / (pitched.length || 1);
        const length = list.reduce((s, n) => s + n.end - n.begin, 0) / list.length;
        role = !pitched.length ? 'perc' : mean < 48 ? 'bass' : length >= 0.75 ? 'pad' : 'keys';
      }
      jellies.set(key, {
        key, role, label: DRUMS.has(role) || role === 'vocal' ? role : key, color: colorOfHap(list[0].hap), loc: list[0].hap,
        x: null, y: null, vx: 0, vy: 0, pulse: 0, glow: 0, pitch: 0.5, awake: 0, held: false, phase: rnd(0, 6.28), r: 20,
      });
    }
  }

  // a note starts: the jelly pumps, and may send something into the water
  function hit(n) {
    if (WEATHER.has(n.role)) return;
    const j = jellies.get(n.key);
    if (!j || j.x === null) return;
    const strength = 0.3 + Math.sqrt(n.level) * 0.7;
    j.pulse = Math.max(j.pulse, strength);
    j.color = colorOfHap(n.hap);
    j.loc = n.hap;
    if (n.midi !== null) j.pitch = clamp((n.midi - 28) / 56, 0, 1);
    j.vy -= strength * j.r * 2.2;
    if (j.role === 'kick') {
      ripples.push({ x: j.x, y: j.y, r: j.r, a: 0.6 * strength, color: j.color });
      // the thump pushes everyone else away
      for (const o of jellies.values()) {
        if (o === j || o.x === null) continue;
        const dx = o.x - j.x;
        const dy = o.y - j.y;
        const d = Math.hypot(dx, dy) || 1;
        const push = (strength * j.r * 90) / (d + j.r);
        o.vx += (dx / d) * push;
        o.vy += (dy / d) * push;
      }
    } else if (n.wet && (j.role === 'vocal' || j.role === 'snare')) ripples.push({ x: j.x, y: j.y, r: j.r, a: 0.25 * strength, color: j.color });
    if (j.role === 'vocal' || n.midi !== null) {
      bubbles.push({
        x: j.x + (n.midi === null ? rnd(-1, 1) : j.pitch * 2 - 1) * j.r, y: j.y - j.r * 0.6,
        r: j.r * (0.1 + 0.12 * n.level), a: 1, color: j.color, note: j.role === 'vocal', phase: rnd(0, 6.28),
      });
      if (bubbles.length > 120) bubbles.shift();
    }
  }

  // ---------- simulation ----------
  function update(dt, t) {
    const playing = isPlaying();
    const now = playing ? scheduler().now() : scheduler().lastEnd || 0;
    const haps = notesAround(Math.max(0, now));
    // notes that began since the last frame (a jump or a long stall is not replayed)
    if (playing && lastNow !== null && now > lastNow && now - lastNow < 0.5) {
      for (const n of haps) if (n.begin > lastNow && n.begin <= now) hit(n);
    }
    lastNow = playing ? now : null;

    for (const j of jellies.values()) j.near = false, j.held = false;
    const sky = { rain: 0, dust: 0 };
    for (const n of haps) {
      const sounding = playing && n.begin <= now && n.end > now;
      if (WEATHER.has(n.role)) {
        if (sounding) sky[n.role] = Math.max(sky[n.role], 0.4 + n.level);
        continue;
      }
      const j = jellies.get(n.key);
      if (!j || n.end < now - AWAKE_BACK || n.begin > now + AWAKE_AHEAD) continue;
      j.near = true;
      if (sounding) j.held = true;
    }
    for (const k of ['rain', 'dust']) weather.set(k, sky[k]);

    const list = [...jellies.values()].sort((a, b) => ORDER.indexOf(a.role) - ORDER.indexOf(b.role) || a.key.localeCompare(b.key));
    const base = clamp(Math.sqrt((w * h) / Math.max(list.length, 3)) * 0.2, 12, Math.min(w, h) * 0.13);
    // narrow panes get a zigzag of rows, so neighbours don't sit on each other
    const rows = Math.max(1, Math.ceil((list.length * base * 2.6) / w));
    const floor = h - 22;
    list.forEach((j, i) => {
      j.r = base * SIZE[j.role];
      j.awake += ((j.near ? 1 : 0) - j.awake) * Math.min(1, dt * 1.6);
      j.pulse *= Math.exp(-dt * 7);
      j.glow += ((j.held ? 1 : 0) - j.glow) * Math.min(1, dt * 8);
      const cols = Math.ceil(list.length / rows);
      const tx = (w * ((i % cols) + 0.5 + (Math.floor(i / cols) % 2) * 0.25)) / (cols + 0.25) + Math.sin(t * 0.3 + j.phase) * j.r * 0.4;
      const lift = (Math.floor(i / cols) - (rows - 1) / 2) * base * 2.2;
      const pitched = j.role === 'keys' || j.role === 'bass' || j.role === 'pad';
      const up = h * DEPTH[j.role] + lift - (pitched ? (j.pitch - 0.5) * h * 0.3 : 0) + Math.sin(t * 0.8 + j.phase) * j.r * 0.25;
      const ty = j.near ? up : floor - j.r * 0.5;
      if (j.x === null) {
        // newcomers swim in from below
        j.x = tx;
        j.y = h + j.r * 2;
      }
      j.vx += (tx - j.x) * dt * 6;
      j.vy += (ty - j.y) * dt * (j.near ? 8 : 3);
    });
    // keep out of each other's way
    for (let a = 0; a < list.length; a++) {
      for (let b = a + 1; b < list.length; b++) {
        const p = list[a];
        const q = list[b];
        const dx = q.x - p.x;
        const dy = q.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        const over = (p.r + q.r) * 1.15 - d;
        if (over <= 0) continue;
        const f = over * dt * 6;
        p.vx -= (dx / d) * f;
        p.vy -= (dy / d) * f;
        q.vx += (dx / d) * f;
        q.vy += (dy / d) * f;
      }
    }
    for (const j of list) {
      const drag = Math.exp(-dt * 3.5);
      j.vx *= drag;
      j.vy *= drag;
      j.x = clamp(j.x + j.vx * dt, j.r, Math.max(j.r, w - j.r));
      j.y = Math.min(j.y + j.vy * dt, h + j.r * 2);
      if (j.y < j.r + 4) (j.y = j.r + 4), (j.vy = 0);
    }

    for (const b of bubbles) {
      b.y -= dt * 34;
      b.x += Math.sin(t * 2 + b.phase) * dt * 10;
      b.a -= dt * 0.45;
    }
    bubbles = bubbles.filter((b) => b.a > 0);
    for (const p of ripples) {
      p.r += dt * Math.max(w, h) * 0.45;
      p.a -= dt * 0.8;
    }
    ripples = ripples.filter((p) => p.a > 0);

    const rain = weather.get('rain') || 0;
    const dust = weather.get('dust') || 0;
    if (!calm.matches) {
      if (Math.random() < rain * dt * w * 0.12) drops.push({ x: rnd(0, w), y: -12, vy: rnd(260, 380), len: rnd(6, 12), life: 9 });
      if (Math.random() < dust * dt * 14) drops.push({ x: rnd(0, w), y: rnd(0, h), vy: rnd(-4, 8), len: 0, life: rnd(0.4, 1.4) });
    }
    for (const d of drops) {
      d.y += d.vy * dt;
      d.life -= dt;
    }
    drops = drops.filter((d) => d.life > 0 && d.y < h);
  }

  // ---------- drawing ----------
  function eyes(x, y, s, asleep) {
    ctx.strokeStyle = FACE;
    ctx.fillStyle = FACE;
    ctx.lineWidth = Math.max(1, s * 0.07);
    for (const side of [-1, 1]) {
      ctx.beginPath();
      if (asleep) {
        ctx.arc(x + side * s * 0.32, y, s * 0.11, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      } else {
        ctx.arc(x + side * s * 0.32, y, s * 0.09, 0, 7);
        ctx.fill();
      }
    }
    ctx.beginPath();
    ctx.arc(x, y + s * 0.14, s * 0.11, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  function jellyShape(x, y, r, pulse, color, t, phase, alpha, asleep) {
    // a pump pulls the bell narrow and tall
    const rx = r * (1 - 0.2 * pulse);
    const ry = r * (0.85 + 0.25 * pulse);
    ctx.lineCap = 'round';
    ctx.globalAlpha = alpha;
    const tentacles = r > 14 ? 4 : 3;
    for (const [style, width] of [[colors['--j-edge'], r * 0.13 + 2.5], [color, r * 0.13]]) {
      ctx.strokeStyle = style;
      ctx.lineWidth = width;
      for (let i = 0; i < tentacles; i++) {
        const tx = x + (i / (tentacles - 1) - 0.5) * rx * 1.3;
        const sway = Math.sin(t * 2.4 + phase + i) * r * 0.22 * (asleep ? 0.3 : 1);
        ctx.beginPath();
        ctx.moveTo(tx, y);
        ctx.bezierCurveTo(tx + sway, y + r * 0.45, tx - sway, y + r * 0.8, tx + sway * 0.6, y + r * (1.25 - 0.35 * pulse));
        ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.moveTo(x - rx, y);
    ctx.bezierCurveTo(x - rx, y - ry * 1.35, x + rx, y - ry * 1.35, x + rx, y);
    for (let i = 0; i < 4; i++) {
      const a = x + rx - (i * rx) / 2;
      ctx.quadraticCurveTo(a - rx / 4, y + ry * 0.24, a - rx / 2, y);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = colors['--j-edge'];
    ctx.stroke();
    // shine
    ctx.globalAlpha = alpha * 0.7;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(x - rx * 0.45, y - ry * 0.6, rx * 0.14, ry * 0.09, -0.6, 0, 7);
    ctx.fill();
    ctx.globalAlpha = alpha;
    eyes(x, y - ry * 0.34, r, asleep);
    ctx.globalAlpha = 1;
  }

  function draw(t) {
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // sea floor
    ctx.fillStyle = colors['--j-oat'];
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 40; x += 40) ctx.quadraticCurveTo(x - 20, h - 22 - 7 * Math.sin(x), x, h - 14);
    ctx.lineTo(w, h);
    ctx.fill();

    ctx.strokeStyle = colors['--j-soft'];
    ctx.fillStyle = colors['--j-soft'];
    ctx.lineWidth = 1;
    for (const d of drops) {
      ctx.globalAlpha = d.len ? 0.3 : Math.min(0.5, d.life);
      if (d.len) {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 1.5, d.y + d.len);
        ctx.stroke();
      } else ctx.fillRect(d.x, d.y, 2, 2);
    }

    for (const p of ripples) {
      ctx.globalAlpha = Math.max(0, p.a);
      ctx.strokeStyle = colors[p.color];
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 7);
      ctx.stroke();
    }

    for (const b of bubbles) {
      ctx.globalAlpha = clamp(b.a, 0, 1);
      ctx.fillStyle = colors[b.color];
      ctx.strokeStyle = colors['--j-edge'];
      ctx.lineWidth = 1.2;
      if (b.note) {
        ctx.fillStyle = colors['--j-ink'];
        ctx.font = `800 ${clamp(b.r * 7, 12, 30)}px Nunito, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('\u266a', b.x, b.y);
      } else {
        ctx.beginPath();
        ctx.arc(b.x, b.y, Math.max(2, b.r), 0, 7);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    for (const j of jellies.values()) {
      if (j.x === null) continue;
      const color = colors[j.color] || colors['--j-pink'];
      const asleep = j.awake < 0.5;
      const alpha = 0.4 + 0.6 * j.awake;
      if (j.glow > 0.02) {
        const g = ctx.createRadialGradient(j.x, j.y - j.r * 0.3, j.r * 0.4, j.x, j.y - j.r * 0.3, j.r * 2);
        g.addColorStop(0, color);
        g.addColorStop(1, color + '00'); // same hue fading out; 'transparent' would turn it grey
        ctx.globalAlpha = 0.3 * j.glow;
        ctx.fillStyle = g;
        ctx.fillRect(j.x - j.r * 2, j.y - j.r * 2.3, j.r * 4, j.r * 4);
      }
      if (j.role === 'hat') {
        // a swarm of little ones
        for (let i = 0; i < 5; i++) {
          const a = t * 1.3 + i * 1.257;
          jellyShape(j.x + Math.cos(a) * j.r * 1.5, j.y + Math.sin(a * 1.7) * j.r * 0.9, j.r * 0.6, j.pulse, color, t, i, alpha, asleep);
        }
      } else jellyShape(j.x, j.y, j.r, j.pulse, color, t, j.phase, alpha, asleep);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = colors['--j-ink'];
      ctx.textAlign = 'center';
      ctx.font = '800 11px Nunito, system-ui, sans-serif';
      ctx.fillText(j.label, j.x, Math.min(h - 4, j.y + j.r * 1.55 + 8));
      if (asleep) ctx.fillText('z', j.x + j.r * 0.9, j.y - j.r * (0.9 + 0.15 * Math.sin(t * 1.5 + j.phase)));
      ctx.globalAlpha = 1;
    }

    if (!jellies.size) {
      ctx.fillStyle = colors['--j-soft'];
      ctx.textAlign = 'center';
      ctx.font = '700 13px Nunito, system-ui, sans-serif';
      ctx.fillText('Press Play to wake the jellies', w / 2, h / 2);
    }
    ctx.textAlign = 'start';
  }

  // ---------- loop ----------
  function frame(ms) {
    raf = visible ? requestAnimationFrame(frame) : 0;
    // while stopped a lazy 20 fps is enough for the idle bobbing
    if (last && !isPlaying() && ms - last < 48) return;
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0.016;
    last = ms;
    const dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (w < 40 || h < 40) return;
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) (canvas.width = pw), (canvas.height = ph);
    const t = calm.matches ? 0 : ms / 1000;
    update(dt, t);
    draw(t);
    canvas.style.cursor = jellyAt(mouse) ? 'pointer' : '';
  }

  // ---------- pointer ----------
  const jellyAt = (p) =>
    (p && [...jellies.values()].findLast((j) => Math.hypot(p.x - j.x, p.y - j.y + j.r * 0.3) <= j.r * (j.role === 'hat' ? 2 : 1.1))) || null;
  const point = (e) => {
    const box = canvas.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  canvas.addEventListener('pointermove', (e) => (mouse = point(e)));
  canvas.addEventListener('pointerleave', () => (mouse = null));
  canvas.addEventListener('click', (e) => {
    const j = jellyAt(point(e));
    const locs = j?.loc.context?.locations;
    if (locs?.length) onPick?.(locs.reduce((a, b) => (b.start < a.start ? b : a)), src.code);
  });

  // ---------- big view ----------
  function setBig(on) {
    // below the titlebar, so Play and the side panel buttons stay usable
    if (on) container.style.setProperty('--aq-top', `${document.querySelector('.titlebar').getBoundingClientRect().bottom}px`);
    container.classList.toggle('is-big', on);
    bigBtn.setAttribute('aria-pressed', String(on));
    bigBtn.textContent = on ? 'Shrink' : 'Expand';
  }
  bigBtn.addEventListener('click', () => setBig(!container.classList.contains('is-big')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.defaultPrevented && container.classList.contains('is-big')) setBig(false);
  });

  return {
    refreshColors,
    setVisible(v) {
      if (v === visible) return;
      visible = v;
      if (!v) setBig(false);
      if (v) {
        refreshColors();
        last = 0;
        lastNow = null;
        if (!raf) raf = requestAnimationFrame(frame);
      }
    },
    // the pattern changed: forget jellies that are gone (the ones still playing keep their place)
    setSource(code) {
      src = { blocks: patternBlocks(code).blocks, code };
      chunk = null;
      for (const [key, j] of jellies) if (!j.near) jellies.delete(key);
    },
    // another sketch is open: empty tank
    reset() {
      jellies.clear();
      chunk = null;
      bubbles = [];
      ripples = [];
      drops = [];
    },
    toggleBig: () => setBig(!container.classList.contains('is-big')),
  };
}
