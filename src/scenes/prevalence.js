/**
 * Slide 7 — Raw Corpora → Unicode Scanner → Canonical Pair Detection → Prevalence Profile.
 * The scanner strip shows real code points of a short Bangla phrase that mixes
 * both spellings of য়; the profile shows only the pilot figures from Version 2.0.
 */
const PHRASE_A = '\u0995\u09CB\u09A5\u09BE\u09DF';                          // with precomposed য় (U+09DF) — as stored by most outlets
const PHRASE_B = '\u0995\u09CB\u09A5\u09BE\u09AF\u09BC';               // same word, decomposed য + ়

const hex = (c) => c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');

export function prevalenceScene(section) {
  const host = section.querySelector('#prev-stage');
  const cells = (str, y, rare) => [...str].map((c, i) => {
    const special = c === 'য়' || c === 'য' || c === '়';
    const cls = special ? (rare ? 'box-red' : 'box-blue') : 'box-soft';
    return `<g data-s="2" class="pop" style="transition-delay:${i * 60}ms">
      <rect x="${i * 76}" y="${y}" width="70" height="46" rx="6" class="${cls} scan-cell" data-i="${i}"/>
      <text x="${35 + i * 76}" y="${y + 30}" text-anchor="middle" class="t-mono" style="font-size:16px">${hex(c)}</text></g>`;
  }).join('');

  const nodes = [
    ['1', 'Raw Corpora', 'Potrika news · Wikipedia · FineWeb-2'],
    ['2', 'Unicode Scanner', 'raw code points, no pre-normalization'],
    ['3', 'Canonical Pair Detection', 'compare raw bytes against NFC / NFD'],
    ['4', 'Prevalence Profile', 'share of words in the rarer natural form']
  ];

  host.innerHTML = `
  <svg viewBox="0 0 880 780" role="img" aria-label="Corpus audit workflow">
    ${nodes.map(([n, t, d], i) => {
      const y = 10 + i * 196;
      const dark = i === 3;
      return `<g data-s="${i + 1}" class="left">
        <rect x="0" y="${y}" width="880" height="${i === 1 ? 156 : i === 3 ? 172 : 92}" rx="10" class="${dark ? 'box-dark' : 'box'}"/>
        <text x="26" y="${y + 40}" class="${dark ? 't-white' : ''}" style="font-size:24px;font-weight:600">${n}. ${t}</text>
        <text x="26" y="${y + 72}" style="font-size:18px" ${dark ? 'fill="#bbb"' : 'class="t-muted"'}>${d}</text>
      </g>
      ${i < 3 ? `<path d="M440 ${y + (i === 1 ? 156 : 92)} V${y + 196}" class="wire draw" data-s="${i + 2}"/>
                 <path d="M432 ${y + 186} L440 ${y + 196} L448 ${y + 186}" class="wire" data-s="${i + 2}"/>` : ''}`;
    }).join('')}

    <!-- corpus chips -->
    ${['Potrika', 'Wikipedia', 'FineWeb-2'].map((c, i) => `<g data-s="1" class="pop" style="transition-delay:${200 + i * 120}ms">
      <rect x="${560 + i * 104}" y="${i === 2 ? 26 : 26}" width="${i === 2 ? 110 : 96}" height="34" rx="17" class="box-soft"/>
      <text x="${(560 + i * 104) + (i === 2 ? 55 : 48)}" y="49" text-anchor="middle" style="font-size:15px">${c}</text></g>`).join('')}

    <!-- scanner strip -->
    <g transform="translate(400 226)">${cells(PHRASE_A, 0, false)}</g>
    <g transform="translate(400 290)">${cells(PHRASE_B, 0, true)}</g>
    <rect x="396" y="218" width="6" height="128" fill="var(--blue)" class="scan-head" data-s="2" opacity=".6"/>

    <!-- pair detection -->
    <g data-s="3" class="up">
      <text x="530" y="442" class="t-bn" style="font-size:30px">য়</text>
      <text x="572" y="440" class="t-mono" style="font-size:17px">U+09DF</text>
      <text x="660" y="442" style="font-size:24px">≡</text>
      <text x="690" y="440" class="t-mono t-red" style="font-size:17px">U+09AF U+09BC</text>
    </g>

    <!-- profile -->
    <g data-s="4" class="up" style="transition-delay:150ms">
      <text x="26" y="${10 + 3 * 196 + 130}" fill="#d8d8d4" style="font-size:18px;font-weight:600">Pilot · Bangla news</text>
    </g>
    <g data-s="4">
      ${[['0.64%', 'words in the rarer form'], ['223', 'frequent words > 5% mixing'], ['92.9%', 'max. in one outlet']].map(([v, t], i) => `
      <g class="up" data-s="4" style="transition-delay:${250 + i * 140}ms">
        <text x="${210 + i * 225}" y="${10 + 3 * 196 + 130}" class="t-mono" fill="#ffffff" style="font-size:32px;font-weight:600">${v}</text>
        <text x="${210 + i * 225}" y="${10 + 3 * 196 + 156}" fill="#b5b5b0" style="font-size:15px">${t}</text>
      </g>`).join('')}
    </g>
  </svg>`;

  const head = host.querySelector('.scan-head');
  return {
    set(step, { instant }) {
      // the scanner head sweeps across the strip on build 2
      head.style.transition = instant ? 'none' : 'transform 650ms cubic-bezier(.22,.7,.2,1)';
      head.style.transform = step >= 2 ? `translateX(${[...PHRASE_B].length * 76}px)` : 'none';
    }
  };
}
