/* 美术核心：调色板 / 公共 defs / 热点工具 / 物品图标 / 标题画面 */
(function (root) {
  'use strict';
  var Art = root.Art = root.Art || {};

  var P = {
    ink: '#120d0a',
    night1: '#050c14', night2: '#0d1a22', night3: '#1c3237',
    moon: '#d8cfa6', lake1: '#1b363d', lake2: '#0f252b', lake3: '#061115',
    wood1: '#241710', wood2: '#3a2617', wood3: '#543823', wood4: '#6e4a2e', wood5: '#8b603c',
    rust: '#9b4d2a', rustD: '#6c3420',
    amber: '#f2b45a', amberD: '#c98a3a', flame: '#ffe9a8',
    paper: '#d9c59c', paperD: '#b29a72', bone: '#e8dec4',
    stone1: '#1f1610', stone2: '#2a1f17', stone3: '#35271c',
    iron1: '#151312', iron2: '#25211e', iron3: '#3a342f', iron4: '#544c44',
    teal: '#2f4a44', blood: '#6e241d'
  };
  Art.P = P;

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function defs(extra) {
    return '<defs>' +
      '<filter id="rough" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>' +
      '<filter id="rough2" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="R" yChannelSelector="G"/></filter>' +
      '<filter id="blur6" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="blur16" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>' +
      '<filter id="glowS" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<filter id="glowM" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<filter id="grainF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" result="t"/><feColorMatrix in="t" type="saturate" values="0"/></filter>' +
      '<radialGradient id="vig" cx="50%" cy="46%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#040201" stop-opacity=".72"/></radialGradient>' +
      '<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050c14"/><stop offset=".55" stop-color="#0d1a22"/><stop offset="1" stop-color="#1c3237"/></linearGradient>' +
      '<linearGradient id="lakeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b363d"/><stop offset=".35" stop-color="#0f252b"/><stop offset="1" stop-color="#061115"/></linearGradient>' +
      '<radialGradient id="lampG"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#f5b455"/><stop offset="1" stop-color="#c97a2e"/></radialGradient>' +
      '<radialGradient id="fireG" cx="50%" cy="78%" r="80%"><stop offset="0" stop-color="#ffe08a"/><stop offset=".4" stop-color="#f08a2e"/><stop offset=".8" stop-color="#a4341a"/><stop offset="1" stop-color="#3a0f08"/></radialGradient>' +
      (extra || '') + '</defs>';
  }

  function grain() {
    return '<rect width="1280" height="720" filter="url(#grainF)" opacity=".10" style="mix-blend-mode:overlay" pointer-events="none"/>' +
      '<rect width="1280" height="720" fill="url(#vig)" pointer-events="none"/>';
  }

  function hs(id, inner) {
    var label = (root.RL && root.RL.HOTSPOT_NAMES) ? root.RL.HOTSPOT_NAMES[id] : undefined;
    var dl = label ? ' data-label="' + label + '"' : '';
    return '<g class="hs" data-hs="' + id + '"' + dl + '>' + inner + '</g>';
  }
  function hit(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="rgba(0,0,0,0)" pointer-events="all"/>';
  }
  function hitEllipse(cx, cy, rx, ry) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="rgba(0,0,0,0)" pointer-events="all"/>';
  }
  function hitPoly(pts) {
    return '<polygon points="' + pts + '" fill="rgba(0,0,0,0)" pointer-events="all"/>';
  }

  // 一根黑亮的渡鸦羽毛
  function feather(x, y, rot, sc, op) {
    rot = rot || 0; sc = sc || 1; op = (op === undefined) ? 1 : op;
    return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + sc + ')" opacity="' + op + '">' +
      '<path d="M0 0 C 13 -11, 34 -10, 47 1 C 35 11, 13 12, 0 0 Z" fill="#131e26" stroke="#05090c" stroke-width="2"/>' +
      '<path d="M3 1 L 53 2" stroke="#415b66" stroke-width="1.6" fill="none"/>' +
      '<path d="M13 -4 L 20 0 M21 -6 L 28 0 M29 -5 L 36 1 M37 -2 L 43 2 M48 2 L 56 3" stroke="#2c414b" stroke-width="1.3" fill="none"/>' +
      '</g>';
  }

  // 小符号：渡鸦 / 鱼 / 月
  function glyph(kind, x, y, s, color) {
    color = color || '#d9b56a';
    var g = '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="' + color + '">';
    if (kind === 'crow') {
      g += '<path d="M -11 2 Q -9 -9 1 -9 Q 10 -9 11 2 L 15 5 L 9 5 Q 5 9 -3 8 Q -9 7 -11 2 Z"/>' +
        '<path d="M 10 -1 L 21 3 L 10 4 Z"/>' +
        '<circle cx="-3" cy="-2" r="1.6" fill="#1a120c"/>';
    } else if (kind === 'fish') {
      g += '<path d="M -12 0 Q -2 -8 9 0 Q -2 8 -12 0 Z"/><path d="M 8 0 L 17 -6 L 17 6 Z"/><circle cx="-7" cy="-1" r="1.4" fill="#1a120c"/>';
    } else if (kind === 'moon') {
      g += '<path d="M 3 -10 A 10 10 0 1 0 3 10 A 8 8 0 1 1 3 -10 Z"/>';
    }
    return g + '</g>';
  }

  Art._ = { rng: rng, defs: defs, grain: grain, hs: hs, hit: hit, hitEllipse: hitEllipse, hitPoly: hitPoly, feather: feather, glyph: glyph };

  // ================= 物品图标（64x64） =================
  Art.itemIcon = function (id) {
    var sw = 'stroke="#120d0a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    var s = '';
    switch (id) {
      case 'room_key':
        s = '<circle cx="17" cy="32" r="9" fill="none" stroke="#c79a55" stroke-width="6"/><circle cx="17" cy="32" r="9" fill="none" stroke="#120d0a" stroke-width="2" opacity=".5"/>' +
          '<path d="M 25 32 L 54 32" stroke="#c79a55" stroke-width="6" stroke-linecap="round"/><path d="M 44 32 L 44 42 M 52 32 L 52 40" stroke="#c79a55" stroke-width="5" stroke-linecap="round"/>' +
          '<rect x="30" y="18" width="14" height="12" rx="2" fill="#6b4a2b" stroke="#120d0a" stroke-width="2"/><text x="37" y="28" font-size="10" text-anchor="middle" fill="#e8d6a8" font-family="serif">7</text>';
        break;
      case 'matches':
        s = '<g transform="rotate(-8 32 34)"><rect x="12" y="22" width="38" height="28" rx="3" fill="#7e3526" ' + sw + '/>' +
          '<rect x="17" y="27" width="28" height="18" fill="#d9c59c" opacity=".85"/><path d="M 20 33 L 42 33 M 20 39 L 36 39" stroke="#7e3526" stroke-width="2"/>' +
          '<path d="M 46 20 L 54 8" stroke="#d9c59c" stroke-width="4"/><ellipse cx="55" cy="7" rx="4" ry="5" fill="#b23a2a" ' + sw + '/></g>';
        break;
      case 'wrench':
        s = '<g transform="rotate(35 32 32)"><path d="M 22 12 Q 12 20 18 30 L 26 26 L 32 32 L 26 38 L 52 58 Q 58 52 52 46 L 38 34 L 42 26 Q 34 12 22 12 Z" fill="#a5442e" ' + sw + '/>' +
          '<circle cx="26" cy="24" r="5" fill="#1a120c" opacity=".55"/><path d="M 36 44 L 46 52" stroke="#e0a070" stroke-width="2" opacity=".5"/></g>';
        break;
      case 'crowbar':
        s = '<g transform="rotate(40 32 32)"><path d="M 12 54 L 46 16 Q 52 8 58 14" fill="none" stroke="#120d0a" stroke-width="11" stroke-linecap="round"/>' +
          '<path d="M 12 54 L 46 16 Q 52 8 58 14" fill="none" stroke="#6a6f74" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M 13 53 L 45 18" stroke="#a9b0b6" stroke-width="2" opacity=".6"/><path d="M 14 55 L 10 60 L 16 58 Z" fill="#6a6f74" stroke="#120d0a" stroke-width="2.5"/></g>';
        break;
      case 'knife':
        s = '<g transform="rotate(-32 32 32)"><path d="M 8 44 L 38 14 Q 48 8 54 10 Q 52 18 46 24 L 20 48 Z" fill="#b7c2c4" ' + sw + '/>' +
          '<path d="M 14 42 L 42 16" stroke="#e8f0f0" stroke-width="2" opacity=".7"/><rect x="14" y="42" width="16" height="10" rx="3" transform="rotate(-45 22 47)" fill="#4a2f1c" ' + sw + '/></g>';
        break;
      case 'fish':
        s = '<path d="M 8 32 Q 24 14 44 32 Q 24 50 8 32 Z" fill="#8fa3a0" ' + sw + '/>' +
          '<path d="M 42 32 L 58 20 L 54 32 L 58 44 Z" fill="#7b918e" ' + sw + '/>' +
          '<path d="M 24 20 Q 30 32 24 44" fill="none" stroke="#4b5f5d" stroke-width="2.5"/>' +
          '<circle cx="17" cy="29" r="4.5" fill="#e9e2d0" stroke="#120d0a" stroke-width="2"/><circle cx="16" cy="29" r="2" fill="#120d0a"/>';
        break;
      case 'bucket':
        s = '<path d="M 16 24 L 48 24 L 43 54 L 21 54 Z" fill="#5a5f62" ' + sw + '/><ellipse cx="32" cy="24" rx="16" ry="5" fill="#3b3f42" ' + sw + '/>' +
          '<path d="M 14 26 Q 32 6 50 26" fill="none" stroke="#120d0a" stroke-width="3.5"/><path d="M 20 36 L 44 36 M 21 44 L 43 44" stroke="#2c3033" stroke-width="2.5"/><circle cx="30" cy="44" r="4" fill="none" stroke="#2c3033" stroke-width="2"/>';
        break;
      case 'water_bucket':
        s = '<path d="M 16 24 L 48 24 L 43 54 L 21 54 Z" fill="#5a5f62" ' + sw + '/><ellipse cx="32" cy="24" rx="16" ry="5" fill="#12262c" ' + sw + '/>' +
          '<path d="M 13 30 Q 18 12 32 9" fill="none" stroke="#120d0a" stroke-width="3.5"/><ellipse cx="27" cy="23" rx="6" ry="1.8" fill="#5f8a92" opacity=".8"/>' +
          '<path d="M 22 40 Q 32 46 42 40 Q 37 50 27 48 Q 22 46 22 40 Z" fill="#1b3a42" opacity=".8"/>';
        break;
      case 'mushroom':
        s = '<rect x="27" y="32" width="10" height="22" rx="4" fill="#b9ad97" ' + sw + '/>' +
          '<path d="M 10 34 Q 14 10 32 10 Q 50 10 54 34 Q 32 42 10 34 Z" fill="#1c1f24" ' + sw + '/>' +
          '<circle cx="22" cy="24" r="3" fill="#4a5260"/><circle cx="36" cy="19" r="2.4" fill="#4a5260"/><circle cx="43" cy="28" r="2.8" fill="#4a5260"/><path d="M 18 30 Q 32 35 46 30" stroke="#3a4250" stroke-width="2" fill="none" opacity=".7"/>';
        break;
      case 'hour_hand':
        s = '<path d="M 32 6 L 40 30 L 35 30 L 34 54 L 30 54 L 29 30 L 24 30 Z" fill="#d2a958" ' + sw + '/>' +
          '<circle cx="32" cy="56" r="3.5" fill="#8a6a32" stroke="#120d0a" stroke-width="2"/><text x="45" y="22" font-size="10" fill="#b99a63" font-family="serif">7</text>';
        break;
      case 'minute_hand':
        s = '<path d="M 31 4 L 35 4 L 35.5 58 L 28.5 58 Z" fill="#c79a55" ' + sw + '/>' +
          '<circle cx="32" cy="59" r="3.5" fill="#8a6a32" stroke="#120d0a" stroke-width="2"/><path d="M 15 40 Q 20 48 28 50" fill="none" stroke="#6d8a7a" stroke-width="2.5" opacity=".8"/>';
        break;
      case 'black_soup':
        s = '<path d="M 8 32 Q 10 54 32 54 Q 54 54 56 32 Z" fill="#6b4a2b" ' + sw + '/><ellipse cx="32" cy="32" rx="24" ry="6" fill="#0d0f0f" stroke="#120d0a" stroke-width="2.5"/>' +
          '<path d="M 14 30 Q 22 26 30 30" stroke="#3d5a5c" stroke-width="2" fill="none" opacity=".7"/>' +
          '<circle cx="34" cy="31" r="5.5" fill="#e9e2d0" stroke="#120d0a" stroke-width="1.8"/><circle cx="33" cy="31" r="2.4" fill="#120d0a"/>' +
          '<path d="M 22 22 Q 18 16 24 10 M 36 20 Q 40 14 34 8" stroke="#cfd6d0" stroke-width="2.5" fill="none" opacity=".5" stroke-linecap="round"/>';
        break;
      case 'cellar_key':
        s = '<g transform="rotate(-35 32 32)"><circle cx="14" cy="32" r="8" fill="none" stroke="#8a6a3a" stroke-width="5"/><path d="M 22 32 L 56 32" stroke="#8a6a3a" stroke-width="5.5" stroke-linecap="round"/>' +
          '<path d="M 44 32 L 44 43 M 51 32 L 51 41 M 56 32 L 56 43" stroke="#8a6a3a" stroke-width="4.5" stroke-linecap="round"/>' +
          '<circle cx="17" cy="22" r="2" fill="#5a4426"/><circle cx="38" cy="36" r="2.5" fill="#5a4426"/></g>';
        break;
      case 'coal':
        s = '<path d="M 10 40 L 18 20 L 36 12 L 54 24 L 56 42 L 40 54 L 20 52 Z" fill="#17181b" ' + sw + '/>' +
          '<path d="M 18 20 L 30 30 L 54 24 M 30 30 L 34 50 M 30 30 L 14 38" stroke="#3a3d44" stroke-width="2" fill="none"/>' +
          '<path d="M 22 24 L 30 20" stroke="#5c6470" stroke-width="2" opacity=".7"/>';
        break;
      case 'memory_cube':
        s = '<circle cx="32" cy="32" r="26" fill="#6fd0e0" opacity=".16" filter="url(#blur6)"/>' +
          '<path d="M 32 8 L 54 20 L 54 44 L 32 56 L 10 44 L 10 20 Z" fill="#101418" stroke="#7fd6e4" stroke-width="2.5"/>' +
          '<path d="M 10 20 L 32 32 L 54 20 M 32 32 L 32 56" stroke="#3f8794" stroke-width="2.5" fill="none"/>' +
          '<path d="M 32 16 L 46 23 L 46 38 L 32 46 L 18 38 L 18 23 Z" fill="none" stroke="#bfeef6" stroke-width="1.5" opacity=".65"/>';
        break;
      case 'photo':
        s = '<g transform="rotate(-7 32 32)"><rect x="10" y="12" width="44" height="40" fill="#d9c59c" ' + sw + '/>' +
          '<rect x="15" y="17" width="34" height="26" fill="#182a31"/><circle cx="24" cy="24" r="4" fill="#d8cfa6"/>' +
          '<rect x="15" y="34" width="34" height="9" fill="#0f2026"/><path d="M 30 36 L 34 30 L 38 36 Z" fill="#141210"/><path d="M 40 36 L 44 32 L 48 36 Z" fill="#141210"/></g>';
        break;
      default:
        s = '<circle cx="32" cy="32" r="18" fill="#3a2a1c" ' + sw + '/>';
    }
    return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" class="icon-svg">' + defs('') + s + '</svg>';
  };

  // ================= 标题画面背景 =================
  Art.titleBG = function () {
    var rnd = rng(23), o = '';
    o += '<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="title-bg-svg">';
    o += defs('<linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04080e"/><stop offset=".6" stop-color="#0d1a22"/><stop offset="1" stop-color="#1a2e33"/></linearGradient>' +
      '<radialGradient id="moonHalo"><stop offset="0" stop-color="#d8cfa6" stop-opacity=".38"/><stop offset="1" stop-color="#d8cfa6" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="fogG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb3ae" stop-opacity="0"/><stop offset=".5" stop-color="#9fb3ae" stop-opacity=".16"/><stop offset="1" stop-color="#9fb3ae" stop-opacity="0"/></linearGradient>');
    o += '<rect width="1280" height="720" fill="url(#tSky)"/>';
    for (var i = 0; i < 70; i++) {
      o += '<circle cx="' + (rnd() * 1280).toFixed(0) + '" cy="' + (rnd() * 380).toFixed(0) + '" r="' + (0.5 + rnd() * 1.4).toFixed(1) + '" fill="#d7dccf" opacity="' + (0.15 + rnd() * 0.5).toFixed(2) + '"/>';
    }
    o += '<circle cx="880" cy="170" r="230" fill="url(#moonHalo)"/>' +
      '<circle cx="880" cy="170" r="92" fill="#d6cd9f"/><circle cx="850" cy="150" r="16" fill="#bcb188" opacity=".7"/><circle cx="912" cy="196" r="24" fill="#c1b68e" opacity=".65"/><circle cx="902" cy="142" r="9" fill="#b1a67e" opacity=".7"/>' +
      '<path d="M 700 190 Q 800 168 900 178 T 1120 164" stroke="#14232a" stroke-width="14" fill="none" opacity=".6" stroke-linecap="round"/>' +
      '<path d="M 760 232 Q 860 216 960 226 T 1180 214" stroke="#14232a" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>';
    o += '<rect x="0" y="430" width="1280" height="290" fill="url(#lakeG)"/>';
    // 倒影
    for (var j = 0; j < 9; j++) {
      var w = 150 - j * 12;
      o += '<rect x="' + (880 - w / 2 + (rnd() - .5) * 20).toFixed(0) + '" y="' + (452 + j * 24) + '" width="' + w + '" height="5" rx="2.5" fill="#c9c69b" opacity="' + (0.42 - j * 0.035).toFixed(2) + '" class="shimmer" style="animation-delay:' + (j * 0.6).toFixed(1) + 's"/>';
    }
    // 旅馆剪影（左）
    o += '<g class="title-inn">' +
      '<path d="M 120 640 L 130 430 L 290 340 L 300 250 L 330 250 L 335 352 L 470 430 L 480 640 Z" fill="#0e1518" stroke="#050708" stroke-width="5"/>' +
      '<path d="M 60 462 L 300 300 L 480 400 L 480 424 L 300 328 L 80 476 Z" fill="#0a1013" stroke="#050708" stroke-width="4"/>' +
      '<path d="M 190 300 L 320 214 L 470 300 L 470 322 L 320 240 L 190 322 Z" fill="#0b1215" stroke="#050708" stroke-width="4"/>' +
      '<rect x="376" y="196" width="34" height="70" fill="#0d1316" stroke="#050708" stroke-width="4"/>' +
      '<rect x="330" y="470" width="46" height="62" fill="#0e1417" stroke="#050708" stroke-width="3"/>' +
      '<rect x="337" y="477" width="32" height="48" fill="url(#lampG)" class="flicker-soft"/>' +
      '<circle cx="353" cy="501" r="70" fill="#f2b45a" opacity=".16" filter="url(#blur16)"/>' +
      '<rect x="200" y="476" width="40" height="54" fill="#0a1114" stroke="#050708" stroke-width="3"/>' +
      '<rect x="258" y="480" width="40" height="54" fill="#0a1114" stroke="#050708" stroke-width="3"/>' +
      '<rect x="382" y="488" width="34" height="46" fill="#0b1114" stroke="#050708" stroke-width="3"/>' +
      '</g>';
    // 雾带
    o += '<rect x="0" y="380" width="1280" height="150" fill="url(#fogG)" class="fog-drift"/>' +
      '<rect x="0" y="520" width="1280" height="150" fill="url(#fogG)" opacity=".7" class="fog-drift2"/>';
    // 栈桥与船
    o += '<g fill="#0a0f11" stroke="#040607" stroke-width="3">' +
      '<path d="M 520 640 L 640 618 L 660 634 L 540 664 Z"/><rect x="628" y="618" width="12" height="70"/><rect x="560" y="640" width="10" height="60"/>' +
      '<path d="M 690 620 C 730 652 820 654 862 630 L 872 606 C 824 624 746 624 706 600 Z"/>' +
      '<path d="M 700 612 Q 780 640 866 614" fill="none" stroke="#1a2a2e" stroke-width="3"/>' +
      '</g>';
    // 芦苇
    for (var k = 0; k < 16; k++) {
      var rx = 40 + k * 26 + (rnd() - .5) * 14, rh = 90 + rnd() * 80;
      o += '<path d="M ' + rx + ' 720 Q ' + (rx + 12) + ' ' + (720 - rh * .6) + ' ' + (rx + (rnd() - .5) * 30) + ' ' + (720 - rh) + '" stroke="#070c0e" stroke-width="4" fill="none" stroke-linecap="round"/>';
    }
    o += grain() + '</svg>';
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
