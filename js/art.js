/* =========================================================
   Procedural vector art: Melbey silhouettes (face & form always hidden),
   the Garnet Emerald, icons.
   ========================================================= */
const ART = (() => {
  // Standing silhouette in fedora + long bulky trench coat. viewBox 0 0 200 420
  const STAND = `
    <path d="M100 18c-22 0-31 9-33 40l-1 6c-17 1-30 5-30 9 0 6 30 9 64 9s64-3 64-9c0-4-13-8-30-9l-1-6c-2-31-11-40-33-40z"/>
    <path d="M80 80c0 14 8 26 20 26s20-12 20-26z"/>
    <path d="M62 104l38 18 38-18 22 14 10 70 6 120 6 40c-30 10-134 10-164 0l6-40 6-120 10-70z"/>
    <path d="M38 120l-12 112 10 54 14-4-4-50 10-100z"/>
    <path d="M162 120l12 112-10 54-14-4 4-50-10-100z"/>
    <path d="M70 352h22l-2 52H64z"/><path d="M108 352h22l6 52h-26z"/>
    <path d="M56 402h36v12H50z"/><path d="M108 402h36l6 12h-42z"/>`;
  // Running silhouette, leaning forward, coat flaring
  const RUN = `
    <g transform="rotate(12 100 210)">
    <path d="M108 20c-22 0-31 9-33 40l-1 6c-17 1-30 5-30 9 0 6 30 9 64 9s64-3 64-9c0-4-13-8-30-9l-1-6c-2-31-11-40-33-40z"/>
    <path d="M88 82c0 14 8 26 20 26s20-12 20-26z"/>
    <path d="M70 106l38 16 36-16 18 14 6 70 4 100c-18 6-40 8-60 6l-50 34-34-26 30-40 8-90z"/>
    <path d="M146 122l40 48-10 14-38-34z"/>
    <path d="M72 124l-40 36 6 16 44-26z"/>
    <path d="M110 290l40 60 28 30-10 12-40-30-30-50z"/>
    <path d="M90 290l-20 70-34 24 6 12 46-24 22-70z"/>
    </g>`;
  function melbey(kind = 'stand', fill = '#05070d', extra = '') {
    return `<svg class="melbey-svg" viewBox="0 0 200 420" xmlns="http://www.w3.org/2000/svg" aria-label="Brysa Melbey silhouette">
      <defs><linearGradient id="rim${kind}" x1="0" x2="1"><stop offset="0" stop-color="${fill}"/><stop offset=".85" stop-color="${fill}"/><stop offset="1" stop-color="${fill}"/></linearGradient></defs>
      <g fill="${fill}">${kind === 'run' ? RUN : STAND}</g>${extra}</svg>`;
  }
  // dossier figure: silhouette with colored rim light & coat tint
  function dossier(coatHex) {
    return `<svg viewBox="0 0 200 420" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="g${coatHex.slice(1)}" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="${coatHex}" stop-opacity=".55"/><stop offset="1" stop-color="${coatHex}" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="100" cy="230" rx="110" ry="200" fill="url(#g${coatHex.slice(1)})"/>
      <g fill="${coatHex}" opacity=".9" transform="translate(-3 -2)">${STAND}</g>
      <g fill="#070910">${STAND}</g>
      <text x="100" y="80" text-anchor="middle" font-size="40" font-family="Bungee" fill="${coatHex}" opacity=".9">?</text></svg>`;
  }
  // Garnet Emerald: brilliant-cut gem, left half red, right half green
  function gem(size = 120, id = 'gm' + Math.floor(Math.random() * 1e6)) {
    const R = ['#ff4d6a', '#e0193a', '#a3001f', '#ff8095', '#c4102f', '#7a0015'];
    const G = ['#4dffa0', '#12c766', '#06843f', '#8dffc4', '#0fa452', '#04582a'];
    // outline: table top y=30, girdle y=52, culet y=118 ; width 0..160
    const L = (pts, c) => `<polygon points="${pts}" fill="${c}"/>`;
    const facets = [
      // crown left
      ['20,52 50,30 60,52', R[1]], ['50,30 80,30 60,52', R[3]], ['60,52 80,30 80,52', R[0]], ['0,52 20,52 50,30 30,32', R[2]],
      // crown right
      ['140,52 110,30 100,52', G[1]], ['110,30 80,30 100,52', G[3]], ['100,52 80,30 80,52', G[0]], ['160,52 140,52 110,30 130,32', G[2]],
      // pavilion left
      ['0,52 30,52 80,118', R[5]], ['30,52 60,52 80,118', R[2]], ['60,52 80,52 80,118', R[4]],
      // pavilion right
      ['160,52 130,52 80,118', G[5]], ['130,52 100,52 80,118', G[2]], ['100,52 80,52 80,118', G[4]],
    ];
    return `<svg class="gem-svg" width="${size}" height="${size * 0.74}" viewBox="-4 22 168 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${id}s" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      <animate attributeName="x1" values="-1;1.2" dur="3.2s" repeatCount="indefinite"/><animate attributeName="x2" values="0;2.2" dur="3.2s" repeatCount="indefinite"/></linearGradient>
      <clipPath id="${id}c"><polygon points="0,52 30,32 50,30 110,30 130,32 160,52 80,118"/></clipPath></defs>
      <g>${facets.map(f => L(f[0], f[1])).join('')}</g>
      <g clip-path="url(#${id}c)"><rect x="-10" y="20" width="190" height="110" fill="url(#${id}s)"/></g>
      <polygon points="0,52 30,32 50,30 110,30 130,32 160,52 80,118" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>
      <line x1="80" y1="30" x2="80" y2="118" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>
      <polyline points="0,52 160,52" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
    </svg>`;
  }
  const ICONS = {
    museum: '🏛️', market: '🛍️', boat: '⛵', temple: '🏺', library: '📚', tea: '🍵', train: '🚄', wall: '🧱', garden: '🏮',
    observatory: '🔭', rickshaw: '🛺', bakery: '🥐', camel: '🐪', food: '🌭',
    investigate: `<svg viewBox="0 0 64 64"><circle cx="26" cy="26" r="16" fill="none" stroke="currentColor" stroke-width="6"/><path d="M38 38l16 16" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><circle cx="21" cy="21" r="4" fill="currentColor" opacity=".5"/></svg>`,
    plane: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M60 30c0-2-2-4-5-4H40L24 4h-6l8 22H12l-5-7H2l3 13-3 13h5l5-7h14l-8 22h6l16-22h15c3 0 5-2 5-4z"/></svg>`,
    computer: `<svg viewBox="0 0 64 64"><rect x="4" y="8" width="56" height="38" rx="5" fill="none" stroke="currentColor" stroke-width="5"/><path d="M22 56h20M32 46v10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M14 20h14M14 28h22M14 36h10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
    notebook: `<svg viewBox="0 0 64 64"><rect x="12" y="4" width="42" height="56" rx="4" fill="none" stroke="currentColor" stroke-width="5"/><path d="M6 14h10M6 26h10M6 38h10M6 50h10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M24 18h20M24 28h20M24 38h12" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
    sound: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M8 24h12l16-14v44L20 40H8z"/><path d="M44 22c6 6 6 14 0 20M50 14c11 10 11 26 0 36" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
    mute: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M8 24h12l16-14v44L20 40H8z"/><path d="M44 24l16 16M60 24L44 40" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
    gear: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M27 4h10l2 8 6 3 7-4 7 7-4 7 3 6 8 2v10l-8 2-3 6 4 7-7 7-7-4-6 3-2 8H27l-2-8-6-3-7 4-7-7 4-7-3-6-8-2V27l8-2 3-6-4-7 7-7 7 4 6-3zM32 22a10 10 0 100 20 10 10 0 000-20z"/></svg>`,
    clock: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-width="5"/><path d="M32 14v18l12 8" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`,
  };
  const TRAIT_ICON = {
    Crimson: '🟥', Teal: '🟦', Gold: '🟨', Violet: '🟪',
    Chess: '♟️', 'Kite Flying': '🪁', Skateboarding: '🛹', 'Marathon Running': '🏃',
    Dumplings: '🥟', Samosas: '🥮', Baklava: '🍯', 'Hot Dogs': '🌭',
    Camel: '🐪', 'Felucca Sailboat': '⛵', 'Tuk-Tuk': '🛺', 'Hot-Air Balloon': '🎈',
    'Silk Scarf': '🧣', 'Brass Compass': '🧭', 'Pocket Watch': '⏱️', 'Paper Fan': '🪭',
  };
  // plane path for canvas (pointing right), ~ 60x60 centered
  const PLANE_PATH = 'M30 0c0-2-2-4-5-4H10L-6-26h-6l8 22h-14l-5-7h-5l3 11-3 11h5l5-7h14l-8 22h6L10 4h15c3 0 5-2 5-4z';
  return { melbey, dossier, gem, ICONS, TRAIT_ICON, PLANE_PATH };
})();
