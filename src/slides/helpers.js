/** Small HTML helpers shared by slide modules. */

export const frame = ({ kicker, title, body, wide = false }) => `
  <div class="frame${wide ? ' wide' : ''}">
    <header class="sh">
      <div class="kicker">${kicker}</div>
      <h2 class="title">${title}</h2>
    </header>
    <div class="body">${body}</div>
  </div>
  <div class="caption" aria-live="polite"></div>`;

/** Bullet: label + text, optional build step and "current" range. */
export const li = (label, text, { s, cur, cls = 'up' } = {}) =>
  `<li${s !== undefined ? ` data-s="${s}" class="${cls}"` : ''}${cur ? ` data-cur="${cur}"` : ''}><b>${label}:</b> ${text}</li>`;

export const notes = (text) => `<aside class="notes">${text}</aside>`;

/** Unicode helpers (computed at runtime — never hard-coded results). */
export const cps = (s) => [...s].map((c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'));
export const utf8 = (s) => [...new TextEncoder().encode(s)].map((b) => b.toString(16).toUpperCase().padStart(2, '0'));

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
