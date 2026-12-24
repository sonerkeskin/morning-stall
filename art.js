/* Original drawings for Morning Stall. Simple shapes, no borrowed characters. */
(function (global) {
  const NS = "http://www.w3.org/2000/svg";

  function svg(inner, view) {
    return `<svg viewBox="${view || "0 0 64 64"}" aria-hidden="true">${inner}</svg>`;
  }

  const foods = {
    flour: svg(`
      <path d="M18 22h28l4 30H14z" fill="#f3e2c4" stroke="#8d5a30" stroke-width="3"/>
      <path d="M22 22c2-8 18-8 20 0" fill="#efe0c8" stroke="#8d5a30" stroke-width="3"/>
      <circle cx="32" cy="38" r="6" fill="#e8b15a"/>
    `),
    water: svg(`
      <path d="M24 14h16l6 10v26a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8V24z" fill="#d7eef4" stroke="#2b6d84" stroke-width="3"/>
      <path d="M22 34h20v16a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="#4ea0b6"/>
    `),
    berry: svg(`
      <circle cx="24" cy="36" r="11" fill="#c4486a" stroke="#7a2a40" stroke-width="2"/>
      <circle cx="40" cy="34" r="12" fill="#d45b78" stroke="#7a2a40" stroke-width="2"/>
      <circle cx="32" cy="46" r="10" fill="#b33d5c" stroke="#7a2a40" stroke-width="2"/>
      <path d="M32 22c6-8 14-6 14-6" fill="none" stroke="#5b8f6a" stroke-width="3"/>
    `),
    apple: svg(`
      <path d="M32 18c10-8 22 2 20 16-2 14-12 22-20 22s-18-8-20-22C10 20 22 10 32 18z" fill="#e07a5f" stroke="#8d3d2c" stroke-width="3"/>
      <path d="M32 18c0-8 6-10 8-10" fill="none" stroke="#5b8f6a" stroke-width="3"/>
      <ellipse cx="24" cy="30" rx="4" ry="6" fill="#f3c7b4" opacity=".7"/>
    `),
    tea: svg(`
      <ellipse cx="32" cy="44" rx="18" ry="10" fill="#5b8f6a" stroke="#2f5a3c" stroke-width="3"/>
      <path d="M16 40c4-16 28-16 32 0" fill="#7eae86" stroke="#2f5a3c" stroke-width="3"/>
      <path d="M28 22c2-8 8-8 8 0" fill="none" stroke="#c4844a" stroke-width="3"/>
    `),
    bread: svg(`
      <rect x="12" y="18" width="40" height="32" rx="8" fill="#f0d2a0" stroke="#8d5a30" stroke-width="3"/>
      <path d="M18 28h28M18 36h28" stroke="#e0b67a" stroke-width="3"/>
    `),
    honey: svg(`
      <path d="M20 24h24l4 8v18a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V32z" fill="#f0b429" stroke="#8d5a30" stroke-width="3"/>
      <rect x="24" y="14" width="16" height="12" rx="3" fill="#e8b15a" stroke="#8d5a30" stroke-width="3"/>
    `),
    sesame: svg(`
      <ellipse cx="32" cy="40" rx="18" ry="10" fill="#f7ead6" stroke="#8d5a30" stroke-width="3"/>
      <ellipse cx="26" cy="38" rx="3" ry="5" fill="#e8d3a8" transform="rotate(-20 26 38)"/>
      <ellipse cx="36" cy="36" rx="3" ry="5" fill="#e8d3a8" transform="rotate(15 36 36)"/>
      <ellipse cx="32" cy="44" rx="3" ry="5" fill="#dcc494"/>
    `),
    lemon: svg(`
      <ellipse cx="32" cy="34" rx="18" ry="14" fill="#f0d24a" stroke="#b08920" stroke-width="3"/>
      <path d="M20 34h24M32 22v24" stroke="#f7e7a0" stroke-width="2"/>
    `),
  };

  const dishes = {
    sunring: svg(`
      <circle cx="32" cy="34" r="18" fill="none" stroke="#e0a24a" stroke-width="12"/>
      <circle cx="32" cy="34" r="18" fill="none" stroke="#8d5a30" stroke-width="2"/>
      <circle cx="24" cy="24" r="1.6" fill="#f7ead6"/>
      <circle cx="40" cy="28" r="1.6" fill="#f7ead6"/>
      <circle cx="36" cy="44" r="1.6" fill="#f7ead6"/>
    `),
    fruitbowl: svg(`
      <path d="M12 34h40c0 14-8 20-20 20S12 48 12 34z" fill="#f3e2c4" stroke="#8d5a30" stroke-width="3"/>
      <circle cx="24" cy="30" r="8" fill="#c4486a"/>
      <circle cx="38" cy="28" r="9" fill="#e07a5f"/>
      <circle cx="32" cy="36" r="7" fill="#d45b78"/>
    `),
    harbortea: svg(`
      <path d="M16 26h28v18a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10z" fill="#f7ead6" stroke="#8d5a30" stroke-width="3"/>
      <path d="M44 32h8a6 6 0 0 1 0 12h-8" fill="none" stroke="#8d5a30" stroke-width="3"/>
      <path d="M22 30h16v8H22z" fill="#c9843a"/>
      <path d="M26 16c2 4 0 6 0 8M34 14c2 4 0 6 0 8" fill="none" stroke="#9bb7c0" stroke-width="2"/>
      <ellipse cx="40" cy="28" rx="5" ry="3" fill="#f0d24a"/>
    `),
    honeytoast: svg(`
      <rect x="12" y="18" width="40" height="32" rx="8" fill="#e0a24a" stroke="#8d5a30" stroke-width="3"/>
      <path d="M22 30c8 8 16-2 22 6" fill="none" stroke="#f0b429" stroke-width="5" stroke-linecap="round"/>
    `),
    silly: svg(`
      <path d="M12 36h40c0 12-8 18-20 18S12 48 12 36z" fill="#f3e2c4" stroke="#8d5a30" stroke-width="3"/>
      <circle cx="24" cy="30" r="7" fill="#e8b15a"/>
      <circle cx="38" cy="28" r="6" fill="#c4486a"/>
      <rect x="28" y="22" width="10" height="10" rx="2" fill="#f0d2a0"/>
    `),
    empty: svg(`
      <ellipse cx="32" cy="36" rx="22" ry="10" fill="#fff8ee" stroke="#c9a27a" stroke-width="3"/>
    `),
  };

  const stations = {
    bowl: svg(`
      <path d="M10 28h44c0 16-8 24-22 24S10 44 10 28z" fill="#f7ead6" stroke="#8d5a30" stroke-width="3"/>
      <ellipse cx="32" cy="28" rx="22" ry="8" fill="#fff8ee" stroke="#8d5a30" stroke-width="3"/>
    `),
    pan: svg(`
      <ellipse cx="28" cy="36" rx="20" ry="12" fill="#5c6b70" stroke="#2c3330" stroke-width="3"/>
      <ellipse cx="28" cy="34" rx="14" ry="8" fill="#3d474c"/>
      <rect x="44" y="32" width="16" height="6" rx="3" fill="#8d5a30"/>
    `),
    plate: svg(`
      <ellipse cx="32" cy="36" rx="24" ry="12" fill="#fff8ee" stroke="#c9a27a" stroke-width="3"/>
      <ellipse cx="32" cy="36" rx="16" ry="7" fill="#f7ead6"/>
    `),
  };

  function face(kind, mood) {
    const happy = mood !== "wait";
    const eyeY = 30;
    const mouth = happy
      ? `<path d="M24 42c4 6 12 6 16 0" fill="none" stroke="#2c3330" stroke-width="2.5" stroke-linecap="round"/>`
      : `<path d="M26 44h12" fill="none" stroke="#2c3330" stroke-width="2.5" stroke-linecap="round"/>`;
    const blush = happy
      ? `<circle cx="20" cy="38" r="3" fill="#f0a090" opacity=".7"/><circle cx="44" cy="38" r="3" fill="#f0a090" opacity=".7"/>`
      : "";
    if (kind === "mira") {
      return svg(`
        <ellipse cx="32" cy="50" rx="20" ry="12" fill="#7f9ea6"/>
        <ellipse cx="32" cy="40" rx="18" ry="20" fill="#93b4ba"/>
        <ellipse cx="32" cy="46" rx="10" ry="8" fill="#f4e6d4"/>
        <circle cx="25" cy="32" r="2.6" fill="#2c3330"/>
        <circle cx="39" cy="32" r="2.6" fill="#2c3330"/>
        <ellipse cx="32" cy="38" rx="3" ry="2" fill="#5d7c82"/>
        ${happy ? `<path d="M26 42c3 4 9 4 12 0" fill="none" stroke="#2c3330" stroke-width="2.2" stroke-linecap="round"/>` : `<path d="M27 43h10" stroke="#2c3330" stroke-width="2.2" stroke-linecap="round"/>`}
        ${blush}
        <ellipse cx="16" cy="44" rx="6" ry="4" fill="#7f9ea6"/>
        <ellipse cx="48" cy="44" rx="6" ry="4" fill="#7f9ea6"/>
        <path d="M20 52c8 5 16 5 24 0" fill="none" stroke="#e0a24a" stroke-width="3.5"/>
      `);
    }
    if (kind === "tovu") {
      return svg(`
        <ellipse cx="32" cy="40" rx="18" ry="20" fill="#8b95a1"/>
        <path d="M16 28c6-12 26-12 32 0-8-4-24-4-32 0z" fill="#6d8d5e"/>
        <circle cx="25" cy="36" r="2.5" fill="#2c3330"/>
        <circle cx="39" cy="36" r="2.5" fill="#2c3330"/>
        ${happy ? `<path d="M25 44c4 5 10 5 14 0" fill="none" stroke="#2c3330" stroke-width="2.2" stroke-linecap="round"/>` : `<path d="M27 46h10" stroke="#2c3330" stroke-width="2.2" stroke-linecap="round"/>`}
        ${blush}
        <ellipse cx="14" cy="46" rx="5" ry="7" fill="#7d8792"/>
        <ellipse cx="50" cy="46" rx="5" ry="7" fill="#7d8792"/>
      `);
    }
    if (kind === "luma") {
      return svg(`
        <ellipse cx="32" cy="42" rx="16" ry="15" fill="#f3d7ae"/>
        <circle cx="32" cy="28" r="15" fill="#f7e6c8"/>
        <path d="M45 28l14 3-14 5z" fill="#e07a5f"/>
        <circle cx="27" cy="26" r="2.4" fill="#2c3330"/>
        <circle cx="36" cy="26" r="2.4" fill="#2c3330"/>
        ${happy ? `<path d="M26 33c3 3 8 3 11 0" fill="none" stroke="#2c3330" stroke-width="2" stroke-linecap="round"/>` : `<path d="M28 34h8" stroke="#2c3330" stroke-width="2"/>`}
        ${blush}
        <path d="M16 40c-7 1-8 10 0 10" fill="#e7c79a"/>
        <path d="M24 54v6M38 54v6" stroke="#e07a5f" stroke-width="3" stroke-linecap="round"/>
      `);
    }
    return svg(`
      <ellipse cx="32" cy="40" rx="19" ry="20" fill="#c9a27a"/>
      <path d="M18 26c4-8 10-4 14-10 4 6 12 4 16 10-10-2-20-2-30 0z" fill="#4f8a62"/>
      <circle cx="25" cy="36" r="2.5" fill="#2c3330"/>
      <circle cx="39" cy="36" r="2.5" fill="#2c3330"/>
      ${happy ? `<path d="M25 44c4 5 10 5 14 0" fill="none" stroke="#2c3330" stroke-width="2.2" stroke-linecap="round"/>` : `<path d="M27 46h10" stroke="#2c3330" stroke-width="2.2" stroke-linecap="round"/>`}
      ${blush}
      <ellipse cx="14" cy="46" rx="5" ry="7" fill="#b89068"/>
      <ellipse cx="50" cy="46" rx="5" ry="7" fill="#b89068"/>
    `);
  }

  const icons = {
    mute: svg(`<path d="M12 26h8l12-10v32L20 38h-8z" fill="#2c3330"/><path d="M40 24l12 16M52 24L40 40" stroke="#e07a5f" stroke-width="4" stroke-linecap="round"/>`),
    sound: svg(`<path d="M12 26h8l12-10v32L20 38h-8z" fill="#2c3330"/><path d="M40 24c6 6 6 14 0 20M46 18c10 10 10 22 0 32" fill="none" stroke="#2c3330" stroke-width="3" stroke-linecap="round"/>`),
    mix: svg(`<ellipse cx="32" cy="40" rx="18" ry="10" fill="#f7ead6" stroke="#8d5a30" stroke-width="3"/><path d="M40 12l-8 28" stroke="#8d5a30" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="12" r="5" fill="#e07a5f"/>`),
    warm: svg(`<circle cx="32" cy="34" r="12" fill="#f0a24a"/><path d="M32 10v8M32 50v8M10 34h8M46 34h8M16 18l6 6M42 44l6 6M48 18l-6 6M22 44l-6 6" stroke="#e07a5f" stroke-width="3" stroke-linecap="round"/>`),
    serve: svg(`<ellipse cx="28" cy="40" rx="16" ry="8" fill="#fff8ee" stroke="#8d5a30" stroke-width="3"/><path d="M40 28c8 0 12 8 8 14" fill="none" stroke="#5b8f6a" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="22" r="6" fill="#f0a090"/>`),
    order: svg(`<circle cx="32" cy="32" r="18" fill="#fff8ee" stroke="#8d5a30" stroke-width="3"/><circle cx="32" cy="34" r="8" fill="none" stroke="#e0a24a" stroke-width="5"/>`),
    free: svg(`<path d="M14 30h36c0 14-8 20-18 20S14 44 14 30z" fill="#f7ead6" stroke="#8d5a30" stroke-width="3"/><circle cx="24" cy="26" r="5" fill="#c4486a"/><circle cx="36" cy="24" r="6" fill="#e8b15a"/><rect x="30" y="28" width="8" height="8" fill="#f0d2a0"/>`),
    tidy: svg(`<path d="M20 14h8l4 24H16z" fill="#c4844a" stroke="#8d5a30" stroke-width="3"/><path d="M14 40h28l4 12H10z" fill="#e8b15a" stroke="#8d5a30" stroke-width="3"/>`),
    langTr: svg(`<rect x="8" y="16" width="48" height="32" rx="6" fill="#fff8ee" stroke="#8d5a30" stroke-width="3"/><text x="32" y="38" text-anchor="middle" font-size="16" font-family="Trebuchet MS, sans-serif" fill="#2c3330">EN</text>`),
    langEn: svg(`<rect x="8" y="16" width="48" height="32" rx="6" fill="#fff8ee" stroke="#8d5a30" stroke-width="3"/><text x="32" y="38" text-anchor="middle" font-size="16" font-family="Trebuchet MS, sans-serif" fill="#2c3330">TR</text>`),
  };

  global.StallArt = { foods, dishes, stations, face, icons, svg, NS };
})(window);
