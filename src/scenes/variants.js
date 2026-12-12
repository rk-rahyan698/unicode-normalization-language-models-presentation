/**
 * Slide 8 — one sentence becomes five canonically equivalent encodings,
 * which then enter three tokenizer front-ends.
 * Every number (code points, bytes, distinct inputs) is computed here with
 * String.prototype.normalize and TextEncoder; nothing is typed in by hand.
 */

// "তোমার বাড়ি কোথায়?" ("Where is your home?") as typically stored: precomposed ো, ড়, য়
const ORIGINAL = '\u09A4\u09CB\u09AE\u09BE\u09B0 \u09AC\u09BE\u09DC\u09BF \u0995\u09CB\u09A5\u09BE\u09DF?';

export const FORMS = [
  { n: 1, name: 'Original', how: 'as found in the corpus', text: ORIGINAL },
  { n: 2, name: 'NFC', how: 'canonical composition', text: ORIGINAL.normalize('NFC') },
  { n: 3, name: 'NFD', how: 'canonical decomposition', text: ORIGINAL.normalize('NFD') },
  // rarer natural spelling: য় written as য + nukta (330 vs 13,323 news uses in the pilot)
  { n: 4, name: 'Rarer Form', how: 'য় → য + ় (rarer in news)', text: ORIGINAL.replace('\u09DF', '\u09AF\u09BC') },
  // stray zero-width non-joiner after a word: invisible, but a real code point
  { n: 5, name: 'Zero-Width', how: 'stray U+200C inserted', text: ORIGINAL.replace('\u09AC\u09BE\u09DC\u09BF', '\u09AC\u09BE\u09DC\u09BF\u200C') }
];

const PIPES = [
  { name: 'Byte-level BPE', sub: 'no normalizer', norm: (s) => s },
  { name: 'SentencePiece', sub: 'NFKC normalizer', norm: (s) => s.normalize('NFKC') },
  { name: 'NFC-enabled tokenizer', sub: 'NFC before BPE', norm: (s) => s.normalize('NFC') }
];

const bytes = (s) => new TextEncoder().encode(s).length;

/** Longest-common-subsequence mask: which code points of b are not shared with a. */
function changedMask(a, b) {
  const A = [...a], B = [...b];
  const dp = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--)
    for (let j = B.length - 1; j >= 0; j--)
      dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const keep = new Array(B.length).fill(false);
  let i = 0, j = 0;
  while (i < A.length && j < B.length) {
    if (A[i] === B[j]) { keep[j] = true; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return keep.map((k) => !k);
}

const COLORS = ['#141414', '#3b6c9e', '#6f8fb3', '#b0503a', '#c98a3a'];

export function variantsScene(section) {
  const host = section.querySelector('#variants-stage');
  const cardW = 316, gap = 22, cardY = 150, cardH = 236;
  const cardX = (i) => i * (cardW + gap);

  const card = (f, i) => {
    const mask = changedMask(ORIGINAL, f.text);
    const cps = [...f.text];
    const bw = Math.min(14, (cardW - 40) / cps.length - 2);
    const dark = i === 4;
    return `
    <g data-s="${i + 1}" class="up form-card">
      <rect x="${cardX(i)}" y="${cardY}" width="${cardW}" height="${cardH}" rx="10" class="${dark ? 'box-dark' : 'box'}"/>
      <text x="${cardX(i) + 20}" y="${cardY + 34}" class="t-mono" ${dark ? 'fill="#aaa"' : 'fill="#6e6d69"'} style="font-size:16px">Form ${f.n}</text>
      <text x="${cardX(i) + 20}" y="${cardY + 66}" class="${dark ? 't-white' : ''}" style="font-size:26px;font-weight:600">${f.name}</text>
      <text x="${cardX(i) + 20}" y="${cardY + 92}" ${dark ? 'fill="#bbb"' : 'fill="#6e6d69"'} style="font-size:16px">${f.how}</text>
      <text x="${cardX(i) + 20}" y="${cardY + 140}" class="t-bn ${dark ? 't-white' : ''}" style="font-size:28px">${f.text}</text>
      ${cps.map((c, k) => `<rect x="${cardX(i) + 20 + k * (bw + 2)}" y="${cardY + 162}" width="${bw}" height="22" rx="2" fill="${mask[k] ? 'var(--red)' : dark ? '#555' : '#c9c7bf'}"><title>U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}</title></rect>`).join('')}
      <text x="${cardX(i) + 20}" y="${cardY + 214}" class="t-mono" ${dark ? 'fill="#bbb"' : 'fill="#6e6d69"'} style="font-size:16px">${cps.length} code points · ${bytes(f.text)} bytes</text>
      <circle cx="${cardX(i) + cardW - 28}" cy="${cardY + 30}" r="9" fill="${COLORS[i]}" stroke="#fff" stroke-width="2"/>
    </g>
    ${i < 4 ? `<path d="M${cardX(i) + cardW + 3} ${cardY + cardH / 2} h${gap - 6}" class="wire" data-s="${i + 2}"/>` : ''}`;
  };

  const laneY = (p) => 470 + p * 100;
  const inX = (k) => 330 + k * 38;
  const outX = (k) => 720 + k * 44;

  const lanes = PIPES.map((p, pi) => {
    const outs = FORMS.map((f) => p.norm(f.text));
    const uniq = [...new Set(outs)];
    p.outIndex = outs.map((o) => uniq.indexOf(o));
    p.distinct = uniq.length;
    const y = laneY(pi);
    return `
    <g data-s="6" class="left" style="transition-delay:${pi * 120}ms">
      <rect x="0" y="${y}" width="290" height="76" rx="8" class="${pi === 0 ? 'box-red' : 'box-blue'}"/>
      <text x="18" y="${y + 33}" style="font-size:21px;font-weight:600">${p.name}</text>
      <text x="18" y="${y + 59}" class="t-muted" style="font-size:16px">${p.sub}</text>
      <path d="M300 ${y + 38} H940" class="wire-muted"/>
      <rect x="${outX(0) - 40}" y="${y + 10}" width="6" height="56" fill="var(--ink)"/>
      <text x="${outX(0) - 50}" y="${y + 6}" text-anchor="end" class="t-mono t-muted" style="font-size:13px">${pi === 0 ? 'tokenizer sees' : ''}</text>
      <text x="954" y="${y + 46}" class="t-mono ${p.distinct > 1 && pi === 0 ? 't-red' : 't-blue'}" style="font-size:22px;font-weight:600">${p.distinct} distinct input${p.distinct > 1 ? 's' : ''}</text>
    </g>`;
  }).join('');

  const dots = PIPES.map((p, pi) => FORMS.map((f, k) =>
    `<circle class="mover vdot" data-p="${pi}" data-k="${k}" r="11" cx="0" cy="0" fill="${COLORS[k]}" stroke="#fff" stroke-width="2.5"/>`).join('')).join('');

  host.innerHTML = `
  <svg viewBox="0 0 1728 780" role="img" aria-label="Five encoding variants entering three tokenizer pipelines">
    <g class="hero-sentence">
      <text x="0" y="58" class="t-bn" style="font-size:52px">${ORIGINAL}</text>
      <text x="0" y="104" class="t-muted" style="font-size:20px">“Where is your home?” — one benchmark sentence, ${[...ORIGINAL].length} code points</text>
    </g>
    ${FORMS.map(card).join('')}
    ${lanes}
    ${dots}
    <text x="0" y="770" class="t-mono t-muted" style="font-size:15px" data-s="1">red cells = code points that differ from the original · all counts computed live in the browser</text>
  </svg>`;

  const dotEls = [...host.querySelectorAll('.vdot')];

  return {
    set(step) {
      dotEls.forEach((d) => {
        const pi = +d.dataset.p, k = +d.dataset.k;
        const p = PIPES[pi];
        let x, y, o;
        if (step < 6) { x = cardX(k) + cardW / 2; y = cardY + cardH - 10; o = 0; }
        else if (step === 6) { x = inX(k); y = laneY(pi) + 38; o = 1; }
        else { x = outX(p.outIndex[k]); y = laneY(pi) + 38; o = 1; }
        d.style.transitionDelay = step === 6 ? `${pi * 70 + k * 35}ms` : `${k * 40}ms`;
        d.style.transform = `translate(${x}px, ${y}px)`;
        d.style.opacity = o;
      });
    }
  };
}

export const variantsSummary = () => PIPES.map((p) => ({ name: p.name, distinct: p.distinct }));
