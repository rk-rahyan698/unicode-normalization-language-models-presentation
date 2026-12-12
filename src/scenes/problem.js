import { cps, utf8 } from '../slides/helpers.js';

/**
 * Slide 2 — one visible word, two code-point sequences.
 * Everything shown (code points, UTF-8 bytes, byte counts, NFC output) is
 * computed in the browser from the strings below, so the figure cannot drift
 * from what Unicode actually specifies.
 */
const FORM_A = '\u09B9\u09DF';           // হ + য় (precomposed)
const FORM_B = '\u09B9\u09AF\u09BC';     // হ + য + ় (decomposed)

const glyph = (c) => (/\p{M}/u.test(c) ? '◌' + c : c); // show combining marks on a dotted circle

function chips(str, x0, y, { stepIn, highlightFrom = 1 }) {
  const list = [...str];
  const cp = cps(str);
  let x = x0;
  return list.map((c, i) => {
    const w = 132;
    const isDiff = i >= highlightFrom;
    const g = `
      <g data-s="${stepIn}" class="pop" style="transition-delay:${i * 110}ms">
        <rect x="${x}" y="${y}" width="${w}" height="112" rx="8" class="box"/>
        <rect x="${x}" y="${y}" width="${w}" height="112" rx="8" class="diff-ring" fill="none" stroke="var(--red)" stroke-width="4" data-s="3" style="${isDiff ? '' : 'display:none'}"/>
        <text x="${x + w / 2}" y="${y + 64}" text-anchor="middle" class="t-bn" style="font-size:50px">${glyph(c)}</text>
        <text x="${x + w / 2}" y="${y + 96}" text-anchor="middle" class="t-mono t-muted" style="font-size:18px">${cp[i]}</text>
      </g>`;
    x += w + 14;
    return g;
  }).join('');
}

function byteLine(str, x, y, step) {
  const groups = [...str].map((c) => utf8(c).join(' '));
  const n = utf8(str).length;
  return `<g data-s="${step}" class="up">
    <text x="${x}" y="${y}" class="t-mono" style="font-size:19px">${groups.join('  |  ')}</text>
    <text x="${x}" y="${y + 28}" class="t-mono t-muted" style="font-size:17px">${n} bytes UTF-8</text>
  </g>`;
}

export function problemScene(section) {
  const host = section.querySelector('#problem-stage');
  const bytesA = utf8(FORM_A).length;
  const bytesB = utf8(FORM_B).length;
  const nfcOfA = FORM_A.normalize('NFC');
  const nfcMatchesB = nfcOfA === FORM_B;

  host.innerHTML = `
  <svg viewBox="0 0 940 780" role="img" aria-label="Two encodings of the Bangla word হয়">
    <!-- visible word -->
    <g data-x="1">
      <text x="470" y="250" text-anchor="middle" class="t-bn" style="font-size:190px">${FORM_A}</text>
      <text x="470" y="330" text-anchor="middle" class="t-muted" style="font-size:24px">what a reader sees</text>
    </g>
    <g data-s="1" class="up">
      <text x="0" y="28" class="t-bn" style="font-size:44px">${FORM_A}</text>
      <text x="96" y="22" class="t-muted" style="font-size:21px">same word on screen in both rows</text>
    </g>

    <!-- Form A -->
    <g data-s="1" class="up">
      <text x="0" y="86" style="font-size:22px;font-weight:600">Form A · precomposed</text>
      <text x="300" y="86" class="t-mono t-muted" style="font-size:18px">13,323 news uses</text>
    </g>
    ${chips(FORM_A, 0, 104, { stepIn: 1 })}
    ${byteLine(FORM_A, 310, 150, 1)}

    <!-- Form B -->
    <g data-s="2" class="up">
      <text x="0" y="296" style="font-size:22px;font-weight:600">Form B · decomposed (= NFC)</text>
      <text x="356" y="296" class="t-mono t-muted" style="font-size:18px">330 news uses</text>
    </g>
    ${chips(FORM_B, 0, 314, { stepIn: 2 })}
    ${byteLine(FORM_B, 450, 360, 2)}
    <g data-s="2" class="pop"><rect x="736" y="372" width="104" height="34" rx="17" fill="var(--red-soft)" stroke="var(--red)"/>
      <text x="788" y="395" text-anchor="middle" class="t-mono t-red" style="font-size:18px">+${bytesB - bytesA} bytes</text></g>

    <!-- equivalence -->
    <g data-s="3" class="pop">
      <rect x="0" y="226" width="300" height="40" rx="20" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/>
      <text x="150" y="253" text-anchor="middle" class="t-green" style="font-size:21px;font-weight:600">≡ canonically equivalent</text>
    </g>

    <!-- tokenizer -->
    <g data-s="4" class="up">
      <path d="M66 430 V490" class="wire-muted"/>
      <rect x="0" y="490" width="940" height="74" rx="10" class="box-dark"/>
      <text x="30" y="536" class="t-white" style="font-size:23px;font-weight:600">Subword tokenizer</text>
      <text x="290" y="536" style="font-size:19px;fill:#bbb">no normalization · reads raw bytes</text>
    </g>
    <g data-s="4" class="up" style="transition-delay:180ms">
      <text x="0" y="618" class="t-muted" style="font-size:19px">A →</text>
      ${['t₁', 't₂'].map((t, i) => `<rect x="${60 + i * 86}" y="592" width="74" height="40" rx="6" class="box-blue"/><text x="${97 + i * 86}" y="619" text-anchor="middle" class="t-mono" style="font-size:19px">${t}</text>`).join('')}
      <text x="0" y="676" class="t-muted" style="font-size:19px">B →</text>
      ${['t₁', 't₃', 't₄'].map((t, i) => `<rect x="${60 + i * 86}" y="650" width="74" height="40" rx="6" class="${i ? 'box-red' : 'box-blue'}"/><text x="${97 + i * 86}" y="677" text-anchor="middle" class="t-mono" style="font-size:19px">${t}</text>`).join('')}
      <text x="340" y="648" class="t-red" style="font-size:40px;font-weight:600">≠</text>
      <text x="390" y="626" class="t-muted" style="font-size:18px">token IDs differ</text>
      <text x="390" y="652" class="t-muted" style="font-size:16px">(schematic token IDs)</text>
    </g>

    <!-- NFC -->
    <g data-s="5">
      <path d="M800 150 C 880 190, 880 290, 812 330" class="wire-red draw"  data-s="5"/>
      <path d="M808 316 L812 332 L828 330" class="wire-red" data-s="5"/>
      <text x="872" y="246" class="t-red t-mono" style="font-size:18px;font-weight:600" data-s="5">NFC</text>
    </g>
    <g data-s="5" class="pop">
      <rect x="560" y="592" width="380" height="98" rx="10" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/>
      <text x="580" y="626" class="t-red" style="font-size:20px;font-weight:600">NFC(A) ${nfcMatchesB ? '= B' : '≠ B'}  ·  U+09DF is excluded</text>
      <text x="580" y="654" style="font-size:18px">from composition, so NFC splits it —</text>
      <text x="580" y="678" style="font-size:18px">against <tspan style="font-weight:600">97.4%</tspan> of real news usage.</text>
    </g>
    <text x="0" y="760" class="t-mono t-muted" style="font-size:15px" data-s="1">code points and bytes computed live with String.normalize / TextEncoder</text>
  </svg>`;
  return null;
}
