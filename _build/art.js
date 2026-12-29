/* Bendera, ilustrasi, dan ikon (SVG gambar sendiri, tanpa file luar) untuk template.html.
   Bendera EU: 12 bintang di lingkaran berjari-jari 1/3 tinggi, jari-jari bintang 1/18 tinggi. Bendera Indonesia: 2:3. */
const ART = (() => {
  const svg = (vb, inner, cls = '', extra = '') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" focusable="false" ${extra}>${inner}</svg>`;
  const star = (cx, cy, r) => { let p = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * (i / 5 - 0.5), q = i % 2 ? r * 0.381966 : r; p += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(3) + ',' + (cy + q * Math.sin(a)).toFixed(3); } return p + 'z'; };
  const STARS = Array.from({ length: 12 }, (_, i) => star(13.5 + 6 * Math.sin(i * Math.PI / 6), 9 - 6 * Math.cos(i * Math.PI / 6), 1)).join('');
  const F = {
    id: '<rect width="27" height="18" fill="#fff"/><rect width="27" height="9" fill="#e4002b"/>',
    eu: `<rect width="27" height="18" fill="#039"/><path d="${STARS}" fill="#fc0"/>`,
  };
  const flag = (c, cls = '') => svg('0 0 27 18', F[c], 'flag ' + cls);
  const arrow = both => svg('0 0 24 12', `<path d="M${both ? 4 : 1} 6h${both ? 16 : 20}M18 2l4 4-4 4${both ? 'M6 2 2 6l4 4' : ''}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`, 'farrow');
  // dir: 'eu' = Indonesia ke EU, 'id' = EU ke Indonesia, 'both' = dua arah
  const pair = (dir, cls = '') => `<span class="fpair ${cls}">${flag(dir === 'id' ? 'eu' : 'id')}${arrow(dir === 'both')}${flag(dir === 'id' ? 'id' : 'eu')}</span>`;

  /* ---------- lanskap: titik (0,0) = garis tanah ---------- */
  const g = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  const eiffel = '<path fill-rule="evenodd" d="M0 0C13-18 21-58 24-118h1l1-12 1 12h1C31-58 39-18 52 0H40C37-13 32-21 26-21S15-13 12 0zM20.500-39h11l1.800 11h-14.600zM23-70h6l1.500 20h-9z"/><path d="M8.500-28h35v4h-35zM17-48h18v3.500H17zM21.500-88h9v3h-9z"/>';
  const windmill = '<path d="M8 0 13-46h18L36 0z"/><path d="M11-46c0-9 5-14 11-14s11 5 11 14z"/><g transform="translate(22 -50) rotate(24)"><path d="M-1-46h2v92h-2zM-46-1h92v2h-92z"/><path d="M1-45h8v33H1zM45 1v8H12V1zM-1 45h-8V12h8zM-45-1v-8h33v8z" opacity=".75"/></g>';
  const gate = '<path d="M0 0v-5h84v5zM3-42h78v5H3zM8-52h68v10H8zM22-59h40v7H22z"/><path d="M6-37h7V-5H6zM19-37h7V-5h-7zM32-37h5V-5h-5zM47-37h5V-5h-5zM58-37h7V-5h-7zM71-37h7V-5h-7z"/><path d="M33-59c1-6 4-8 7-8l2-6 2 6c3 0 6 2 7 8z"/>';
  const belfry = '<path d="M0 0v-62h22V0zM-2-66h26v4H-2zM3-66v-14h16v14zM1-80 11-108 21-80z"/><path d="M10.300-118h1.400v12h-1.400z"/>';
  const houses = '<path d="M0 0v-30h4v-5h4v-5h4v-5h4v5h4v5h4v5h4V0zM30 0v-38L42-52l12 14V0zM56 0v-27h4v-5h4v-5h6v5h4v5h4V0z"/>';
  const monas = '<path d="M-5-22 -2.200-112h4.400L5-22z"/><path d="M-26-22h52l-9 10h-34zM-11-12h22v7h-22zM-34-5h68v5h-68zM-6-117h12l-2.500 5h-7z"/>';
  const flame = '<path d="M0-133c5 5 6.500 9 4.500 13-1 2-2.500 3-4.500 3s-3.500-1-4.500-3c-1.500-3 0-6 1.500-8 .800 1.500 1.500 2 2 2C0-128-1-130 0-133z"/>';
  const stupa = '<path d="M-9 0c0-3 1-4 1-8 0-7 4-11 8-11s8 4 8 11c0 4 1 5 1 8zM-2-19h4v-4h-4zM-.800-23h1.600v-9h-1.600z"/>';
  const boro = `<path d="M-74 0v-9h148v9zM-64-9v-8H64v8zM-53-17v-8H53v8zM-41-25v-7h82v7zM-29-32v-6h58v6z"/>${g(0, -38, 1.250, stupa)}${[-46, 46].map(x => g(x, -25, 0.550, stupa)).join('')}${[-34, 34].map(x => g(x, -32, 0.550, stupa)).join('')}${[-57, 57].map(x => g(x, -17, 0.500, stupa)).join('')}`;
  const gadang = '<path d="M4 0v-20h76V0z"/><path d="M-6-44C4-26 18-27 26-46 30-30 38-29 42-29s12-1 16-17c8 19 22 20 32 2-2 14-6 21-10 25H4C0-23-4-30-6-44z"/>';
  const palm = '<path d="M-1.500 0C-2-18 0-34 5-48l3 1C4-33 2.500-18 2.500 0z"/><path d="M6-48c-6-8-15-8-21-1 7-2 13-1 17 3-7 0-12 4-13 11 4-5 9-8 15-8-3 4-3 9 0 13 1-5 2-9 4-12 3 3 5 7 5 12 4-5 3-10 0-14 6 0 10 3 13 8 0-7-5-11-12-12 5-3 11-3 16 0-5-7-14-8-20-1-1-5-4-8-9-8 3 2 5 5 5 9z"/>';
  const volcano = '<path d="M0 0C30-14 52-46 66-66c4 3 8 3 11 0 3 3 7 3 11 0C102-46 130-14 164 0z"/>';
  const win = (pts, w = 3, h = 4) => pts.map(([x, y]) => `<path d="M${x} ${y}h${w}v${h}h-${w}z"/>`).join('');
  const skID = `<g fill="#fff" opacity=".16">${g(20, 0, 1.250, volcano)}</g><g fill="#fff" opacity=".42">${g(52, 0, 1, palm)}${g(112, 0, 1, monas)}${g(222, 0, 0.920, boro)}${g(300, 0, 0.900, gadang)}</g><g fill="#fc0">${g(112, 0, 1, flame)}${win([[312, -13], [324, -13], [336, -13], [348, -13], [360, -13]], 4, 7)}</g>`;
  const skEU = `<g fill="#fff" opacity=".42">${g(0, 0, 0.950, windmill)}${g(58, 0, 1, houses)}${g(150, 0, 1, eiffel)}${g(212, 0, 1, gate)}${g(308, 0, 1, belfry)}</g><g fill="#fc0">${win([[70, -24], [76, -24], [66, -14], [80, -14], [96, -30], [104, -30], [96, -18], [104, -18], [121, -18], [127, -18]])}<circle cx="319" cy="-52" r="5.500"/></g>`;
  const W_ID = 380, W_EU = 332;

  /* ---------- kapal peti kemas, haluan ke kanan; (0,0) = garis air di buritan ---------- */
  const CC = ['#e4002b', '#fff', '#1f6fe0', '#fc0', '#12a594', '#f47230'];
  const ship = (() => {
    const rows = [[0, 3, 1, 5, 2, 0, 4], [2, 5, 0, 3, 1, 4, 0], [4, 1, 2, 0, 5, 3], [3, 0, 4, 2]]; let c = '';
    rows.forEach((r, j) => r.forEach((k, i) => { const x = 60 + i * 23 + (j === 3 ? 23 : 0), y = -37 - j * 12; c += `<rect x="${x}" y="${y}" width="22" height="11" rx="1" fill="${CC[k]}"/><path d="M${x + 5.500} ${y + 2}v7m5.500-7v7m5.500-7v7" stroke="#0a1c40" stroke-opacity=".22" stroke-width="1"/>`; }));
    return c + '<path d="M20-26v-50h30v50z" fill="#f3f6fb"/><path d="M14-84h40v9H14z" fill="#fff"/><path d="M18-81.500h32v4H18z" fill="#15407f"/><path d="M25-68h4v4h-4zm8 0h4v4h-4zm8 0h4v4h-4zM25-57h4v4h-4zm8 0h4v4h-4zm8 0h4v4h-4zM25-46h4v4h-4zm8 0h4v4h-4zm8 0h4v4h-4z" fill="#15407f"/>'
      + '<path d="M5-26v-32h11v32z" fill="#e4002b"/><path d="M5-50h11v5H5z" fill="#fff"/><path d="M33-84v-14h1.500v14z" fill="#fff"/>'
      + '<path d="M0-27h226l22-9c-4 14-11 27-20 38H12C5-6 1-16 0-27z" fill="#0c2350"/><path d="M8-6h224.500c-1.400 2.800-2.900 5.400-4.500 8H12C10.500-.500 9.200-3 8-6z" fill="#e4002b"/><path d="M2-20h238l2-4H1z" fill="#fff" opacity=".9"/>';
  })();
  const wave = (y, amp, len, w, fill, op, x0 = -len) => { let d = `M${x0} ${y}`; for (let x = x0; x < w + len; x += len) d += `q${len / 4}-${amp} ${len / 2} 0t${len / 2} 0`; return `<path class="wv" d="${d}V${y + 200}H${x0}z" fill="${fill}" opacity="${op}"/>`; };
  const plane = '<path d="M20 0c0-1.600-2-2.500-5-2.500H7L-3-13h-4l5 10.500h-8L-14-7h-3l2 7-2 7h3l4-4.500h8L-7 13h4L7 2.500h8c3 0 5-.900 5-2.500z"/>';
  const pin = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-7 14h14L0 25z" fill="#fff"/><rect x="-31" y="-22" width="62" height="42" rx="6" fill="#fff"/><svg x="-28.500" y="-19" width="57" height="36" viewBox="0 0 27 18" preserveAspectRatio="xMidYMid slice">${F[c]}</svg></g>`;

  const scene = () => svg('0 0 760 330', `<circle cx="380" cy="196" r="112" fill="#8fb8ff" opacity=".14"/><circle cx="380" cy="196" r="90" fill="#8fb8ff" opacity=".16"/><circle cx="380" cy="196" r="68" fill="#ffb627"/>
    <path d="M92 92C200-12 560-12 668 92" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/><g transform="translate(380 14)" fill="#fff">${plane}</g>
    ${g(-6, 268, 0.920, skID)}${g(436, 268, 0.970, skEU)}${pin(92, 104, 'id')}${pin(668, 104, 'eu')}
    ${wave(268, 5, 70, 760, '#0d3a86', 1, -1400)}<g class="bob">${g(240, 290, 1.120, ship)}</g>${wave(292, 6, 90, 760, '#0a2c69', 1, -1440)}${wave(312, 5, 60, 760, '#071f4d', 1, -1440)}`, 'scene', 'preserveAspectRatio="xMidYMax meet"');
  const strip = m => m === 'id' ? svg(`0 0 ${W_ID} 136`, g(0, 136, 1, skID), 'strip', 'preserveAspectRatio="xMaxYMax meet"')
    : m === 'eu' ? svg(`0 0 ${W_EU} 136`, g(0, 136, 1, skEU), 'strip', 'preserveAspectRatio="xMaxYMax meet"')
    : svg('0 0 262 136', g(4, 134, 1.030, ship), 'strip', 'preserveAspectRatio="xMaxYMax meet"');
  const cover = m => {
    const sea = wave(112, 4, 60, 340, '#071f4d', 0.550);
    if (m === 'eu') return svg('0 0 340 130', g(150, 112, 0.580, skEU) + g(16, 116, 0.620, ship) + sea, 'cover', 'preserveAspectRatio="xMidYMax slice"');
    if (m === 'id') return svg('0 0 340 130', g(2, 112, 0.520, skID) + `<g transform="translate(324 116) scale(-.620 .620)">${ship}</g>` + sea, 'cover', 'preserveAspectRatio="xMidYMax slice"');
    if (m === 'exec') return svg('0 0 340 130', `<path d="M24 106h292" stroke="#fff" stroke-opacity=".5" stroke-width="1.500"/><g fill="#fff"><rect x="118" y="70" width="20" height="36" rx="3" opacity=".5"/><rect x="146" y="56" width="20" height="50" rx="3" opacity=".65"/><rect x="174" y="44" width="20" height="62" rx="3" opacity=".8"/><rect x="202" y="28" width="20" height="78" rx="3"/></g><path d="M128 56l28-15 28-10 28-17" fill="none" stroke="#fc0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="212" cy="14" r="5" fill="#fc0"/><svg x="34" y="48" width="60" height="40" viewBox="0 0 27 18">${F.id}</svg><svg x="246" y="48" width="60" height="40" viewBox="0 0 27 18">${F.eu}</svg>`, 'cover', 'preserveAspectRatio="xMidYMid slice"');
    return svg('0 0 340 130', '<rect x="126" y="16" width="136" height="80" rx="6" fill="#fff" opacity=".28"/><rect x="110" y="25" width="136" height="80" rx="6" fill="#fff" opacity=".45"/><rect x="92" y="35" width="138" height="82" rx="6" fill="#fff"/><path d="M104 48h58v6h-58z" fill="#123f96"/><path d="M104 60h38v4h-38z" fill="#9db2d6"/><path d="M104 104V88h12v16zM121 104V80h12v24zM138 104V72h12v32z" fill="#1f6fe0"/><circle cx="194" cy="84" r="20" fill="#e3eaf6"/><path d="M194 84V64a20 20 0 0 1 17.300 30z" fill="#f47230"/>', 'cover', 'preserveAspectRatio="xMidYMid slice"');
  };

  /* ---------- ikon garis 24x24 ---------- */
  const ln = d => svg('0 0 24 24', `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/>`, 'lic');
  const I = {
    exec: 'M4 20h16M7 16v-5M12 16V6M17 16v-8', eu: 'M6 18 18 6M9 6h9v9', id: 'M18 6 6 18M15 18H6V9', ppt: 'M3 5h18v11H3zM12 16v4M8 20h8M8 12V9.500M12 12V8M16 12v-3',
    palm: 'M12 21c0-5 .500-8 1-11M13 10c-1-4-5-5-8-2 3 0 6 0 8 2zM13 10c0-4 4-6 7-4-3 .500-5 2-7 4zM13 10c-4 0-6 3-5 6 1-3 3-5 5-6zM13 10c4-.500 6 2 6 5-2-2-4-4-6-5zM8 21h8',
    flask: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9', cup: 'M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M9 6V3.500M13 6V3.500M4 22h14',
    fish: 'M3 12c3-5 9-6 13-1l5-4v10l-5-4c-4 5-10 4-13-1zM7.500 11.300h.010M11 9.500c1 1.500 1 3.500 0 5', chili: 'M15 6c4 2 4 8-1 11-3 2-7 3-11 2 5-1 7-4 8-8 .500-3 2-5 4-5zM15 6c0-2 1-3 3-3',
    fruit: 'M12 8c5-1 7 3 6 7s-4 6-6 6-5-2-6-6 1-8 6-7zM12 8V5M12 5c1-2 3-3 5-2-1 2-3 3-5 2zM9 12l6 5M15 12l-6 5', drop: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9.500 14a2.500 2.500 0 0 0 2.500 2.700',
    tyre: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800',
    shoe: 'M3 7v9.500h18c0-3-2-4-5-4.500-3-.500-4-2-5-4.500C9 9 6 9 3 7zM3 19.500h18M12 11l2-1.200M14 12.500l1.700-1.200', shirt: 'M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3c-1 2-7 2-8 0z',
    yarn: 'M6 4h12M6 20h12M8 4v16M16 4v16M8 8l8 2M8 11.500l8 2M8 15l8 2', chair: 'M7 3v10h10V3M7 7h10M5 13h14M6.500 13 5 21M17.500 13 19 21M8 17h8', paper: 'M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14h7M9 17h4',
    plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4', car: 'M3 16v-4l2.500-1L8 7h8l3 4 2 1v4zM3 16h2M9 16h6M7 14.500a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM17 14.500a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM6 11h12',
    ring: 'M12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM9 3h6l2 2.500L12 9 7 5.500zM7 5.500h10', gear: 'M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',
    plane: 'M21 12c0-1-1.200-1.500-3-1.500h-4L9 4H7l2 6.500H5.500L4 8.500H2.500l1 3.500-1 3.500H4l1.500-2H9L7 20h2l5-6.500h4c1.800 0 3-.500 3-1.500z', pill: 'M5 13 13 5a4.200 4.200 0 0 1 6 6l-8 8a4.200 4.200 0 0 1-6-6zM9 9l6 6M16 7.500l1 1',
    bottle: 'M10 3h4v3l2 3v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3zM8 12h8M8 16h8', scope: 'M9 4l4-1 3 8-4 1.500zM5 20h14M8 20c-2-3-2-6 0-8M17 20c3-3 3-9-1-11M7 16h6', steel: 'M5 4h14v3h-5v10h5v3H5v-3h5V7H5z',
    milk: 'M8 9 10 5h4l2 4v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1zM10 5V3h4v2M8 9h8M8 13c2-1.500 5 1.500 8 0', wheat: 'M12 21V8M12 8c-2-2-2-4 0-6 2 2 2 4 0 6zM12 12c-3 0-4-2-4-4 3 0 4 2 4 4zM12 12c3 0 4-2 4-4-3 0-4 2-4 4zM12 17c-3 0-4-2-4-4 3 0 4 2 4 4zM12 17c3 0 4-2 4-4-3 0-4 2-4 4z',
    can: 'M6 6v12c0 1.700 2.700 3 6 3s6-1.300 6-3V6M12 3c3.300 0 6 1.300 6 3s-2.700 3-6 3-6-1.300-6-3 2.700-3 6-3zM6 11c0 1.700 2.700 3 6 3s6-1.300 6-3', wine: 'M7 3h10c.500 6-1 10-5 10S6.500 9 7 3zM12 13v8M8 21h8M7 8h10', scent: 'M7 10h10v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1zM10 10V7h4v3M10 4.500h4V7h-4zM17 4h.010M19.500 3h.010M19.500 5.500h.010M10 14h4v3h-4z',
  };
  const TINT = { agro: '#1f7a45', sea: '#0c7489', wood: '#8a5a1c', textile: '#7a3fa0', chem: '#a63463', tech: '#2458b8', metal: '#4b5b78' };
  // kunci = nama Inggris di PRESETS / PRESETS_ID
  const MAP = {
    'Palm oil & derivatives': ['palm', 'agro'], 'Oleochemicals & fatty acids': ['flask', 'chem'], 'Coffee, tea, cocoa': ['cup', 'wood'], 'Fish & shrimp': ['fish', 'sea'], 'Spices': ['chili', 'agro'], 'Tropical fruit & preparations': ['fruit', 'agro'],
    'Rubber & rubber products': ['drop', 'metal'], 'Tyres': ['tyre', 'metal'], 'Footwear': ['shoe', 'textile'], 'Apparel': ['shirt', 'textile'], 'Yarn & fabrics': ['yarn', 'textile'], 'Wood & furniture': ['chair', 'wood'], 'Pulp & paper': ['paper', 'wood'],
    'Electrical machinery': ['plug', 'tech'], 'Automotive': ['car', 'tech'], 'Jewellery': ['ring', 'chem'], 'Machinery & mechanical appliances': ['gear', 'tech'], 'Vehicles & parts': ['car', 'tech'], 'Aircraft & parts': ['plane', 'sea'],
    'Pharmaceuticals': ['pill', 'chem'], 'Organic & inorganic chemicals': ['flask', 'chem'], 'Plastics': ['bottle', 'sea'], 'Optical & medical instruments': ['scope', 'tech'], 'Iron, steel & articles': ['steel', 'metal'], 'Dairy products': ['milk', 'sea'],
    'Wheat & cereals': ['wheat', 'wood'], 'Food preparations': ['can', 'agro'], 'Alcoholic beverages': ['wine', 'chem'], 'Paper & paperboard': ['paper', 'wood'], 'Cosmetics & perfumes': ['scent', 'textile'],
  };
  const tile = en => { const [i, c] = MAP[en] || ['can', 'metal']; return `<span class="ptile" style="background:${TINT[c]}">${ln(I[i])}</span>`; };
  return { flag, pair, scene, strip, cover, tile, icon: k => ln(I[k]), hasTile: en => !!MAP[en] };
})();
