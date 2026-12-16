/* 场景一：门廊 porch ｜ 场景二：大厅 lobby */
(function (root) {
  'use strict';
  var Art = root.Art = root.Art || {};
  var H = Art._, P = Art.P, hs = H.hs, hit = H.hit, hitPoly = H.hitPoly, hitEllipse = H.hitEllipse;
  Art._scenes = Art._scenes || {};

  // ============================ 门廊 ============================
  Art._scenes.porch = function (s) {
    var f = s.flags, lit = !!f.lanternLit, o = '';
    o += '<defs>' +
      '<linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46301e"/><stop offset="1" stop-color="#28180e"/></linearGradient>' +
      '<linearGradient id="doorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#543826"/><stop offset="1" stop-color="#2c1c11"/></linearGradient>' +
      '<linearGradient id="winG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8cf80"/><stop offset="1" stop-color="#d08a3c"/></linearGradient>' +
      '<radialGradient id="lightPool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f6b95c" stop-opacity=".28"/><stop offset="1" stop-color="#f6b95c" stop-opacity="0"/></radialGradient>' +
      '</defs>';

    // 夜空
    o += '<rect width="1280" height="720" fill="url(#skyG)"/>';
    var rnd = H.rng(11), i;
    for (i = 0; i < 30; i++) {
      var sx = 20 + rnd() * 1240, sy = 8 + rnd() * 300, sr = 0.6 + rnd() * 1.5;
      o += '<circle cx="' + sx.toFixed(0) + '" cy="' + sy.toFixed(0) + '" r="' + sr.toFixed(1) + '" fill="#d7dccf" opacity="' + (0.15 + rnd() * 0.5).toFixed(2) + '"/>';
    }
    o += '<g><circle cx="238" cy="126" r="100" fill="#cfc89f" opacity=".10" filter="url(#blur16)"/>' +
      '<circle cx="238" cy="126" r="46" fill="#d8cfa6"/>' +
      '<circle cx="256" cy="110" r="9" fill="#bcb188" opacity=".8"/><circle cx="220" cy="140" r="13" fill="#c1b68e" opacity=".7"/>' +
      '<circle cx="245" cy="149" r="5" fill="#b1a67e" opacity=".7"/><circle cx="214" cy="112" r="4" fill="#c5ba92" opacity=".6"/></g>' +
      '<g fill="none" stroke="#1d2e35" stroke-linecap="round" opacity=".65">' +
      '<path d="M 96 112 Q 150 98 205 108 T 310 102" stroke-width="9"/>' +
      '<path d="M 40 168 Q 120 156 190 166 T 340 160" stroke-width="5" opacity=".7"/>' +
      '<path d="M 420 80 Q 480 70 540 78 T 660 74" stroke-width="6" opacity=".5"/>' +
      '<path d="M 360 200 Q 400 192 448 198" stroke-width="4" opacity=".5"/></g>';

    // 湖面
    o += '<rect x="0" y="348" width="1280" height="372" fill="url(#lakeG)"/>';
    var shore = 'M 0 349';
    for (var x = 0; x <= 720; x += 24) shore += ' L ' + x + ' ' + (345 - Math.abs(Math.sin(x * 0.07)) * 9 - Math.sin(x * 0.013) * 5).toFixed(1);
    shore += ' L 720 350 L 720 357 L 0 357 Z';
    o += '<path d="' + shore + '" fill="#0a161c"/>';
    var pines = [26, 20, 28, 16, 24, 18, 22, 14, 20, 16];
    for (i = 0; i < pines.length; i++) {
      var tx = 34 + i * 70, th = pines[i];
      o += '<path d="M ' + (tx - 7) + ' 347 L ' + tx + ' ' + (347 - th) + ' L ' + (tx + 7) + ' 347 Z" fill="#081217"/>';
    }
    var gl = [[238, 366, 46, .55], [232, 384, 60, .42], [246, 404, 38, .5], [236, 426, 54, .35], [242, 450, 30, .42], [234, 476, 50, .28], [248, 504, 34, .3], [238, 536, 44, .22]];
    for (i = 0; i < gl.length; i++) {
      var g = gl[i];
      o += '<rect x="' + (g[0] - g[2] / 2) + '" y="' + g[1] + '" width="' + g[2] + '" height="4" rx="2" fill="#c9c69b" opacity="' + g[3] + '" class="shimmer" style="animation-delay:' + (i * 0.7).toFixed(1) + 's"/>';
    }
    var rr = H.rng(31);
    for (i = 0; i < 9; i++) {
      var lx = 10 + rr() * 560, ly = 372 + rr() * 320, lw = 16 + rr() * 46;
      o += '<path d="M ' + lx.toFixed(0) + ' ' + ly.toFixed(0) + ' q ' + (lw / 2).toFixed(0) + ' -4 ' + lw.toFixed(0) + ' 0" stroke="#2f5259" stroke-width="2" fill="none" opacity="' + (0.14 + rr() * 0.16).toFixed(2) + '" stroke-linecap="round"/>';
    }

    // 芦苇
    var reeds = [[18, 704, 104], [52, 708, 140], [86, 706, 96], [120, 710, 130], [156, 708, 92]];
    reeds.forEach(function (r) {
      var bx = r[0], by = r[1], bh = r[2];
      o += '<path d="M ' + bx + ' ' + by + ' Q ' + (bx + 14) + ' ' + (by - bh * 0.55) + ' ' + (bx + (bh % 2 ? 16 : -10)) + ' ' + (by - bh) + '" stroke="#070d10" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
      if (bh > 110) o += '<ellipse cx="' + (bx + 13) + '" cy="' + (by - bh + 16) + '" rx="5" ry="14" fill="#0d1418" transform="rotate(' + (bh % 2 ? 8 : -8) + ' ' + (bx + 13) + ' ' + (by - bh + 16) + ')"/>';
    });

    // 栈桥
    o += '<g class="rough">' +
      '<polygon points="0,562 512,548 566,580 0,646" fill="#543823" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="0,646 566,580 566,606 0,676" fill="#2c1c11" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="548" y="578" width="22" height="96" fill="#241710" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="34" y="650" width="28" height="70" fill="#1f130d" stroke="#120d0a" stroke-width="4"/>';
    for (i = 1; i <= 8; i++) {
      var t = i / 9;
      o += '<line x1="' + (512 * t).toFixed(0) + '" y1="' + (562 - 14 * t).toFixed(0) + '" x2="' + (566 * t).toFixed(0) + '" y2="' + (646 - 66 * t).toFixed(0) + '" stroke="#2a1a10" stroke-width="2.5" opacity=".8"/>';
    }
    o += '<path d="M 20 652 L 300 618 M 120 668 L 420 614" stroke="#1c110b" stroke-width="2" opacity=".7"/></g>';

    // 渡船
    var slotGlow = '';
    o += '<g class="bob" transform="translate(-106 0)">' +
      '<path d="M 556 545 C 600 584 700 596 770 574 C 782 566 786 552 784 542 C 730 560 636 558 582 528 C 572 530 562 536 556 545 Z" fill="#4a3020" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 576 543 C 620 564 700 574 766 558 C 755 566 700 578 640 566 C 608 560 590 550 576 543 Z" fill="#170e09" opacity=".85"/>' +
      '<rect x="630" y="548" width="16" height="18" rx="2" fill="#6b4a2e" stroke="#120d0a" stroke-width="3" transform="rotate(-4 638 557)"/>' +
      '<rect x="700" y="552" width="16" height="18" rx="2" fill="#6b4a2e" stroke="#120d0a" stroke-width="3" transform="rotate(6 708 561)"/>' +
      '<rect x="742" y="541" width="32" height="15" rx="3" fill="#080d10" stroke="#f2b45a" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<path d="M 598 560 L 694 524" stroke="#8b603c" stroke-width="5" stroke-linecap="round"/><ellipse cx="706" cy="520" rx="16" ry="7" fill="#8b603c" stroke="#120d0a" stroke-width="3" transform="rotate(-20 706 520)"/>' +
      '<path d="M 559 590 Q 560 560 580 547" stroke="#b09a6a" stroke-width="3.5" fill="none"/>' +
      '</g>';

    // 旅馆
    o += '<g class="rough">' +
      // 主体墙
      '<polygon points="676,690 676,336 954,148 1238,326 1248,690" fill="url(#wallG)" stroke="#120d0a" stroke-width="6"/>' +
      // 右侧暗面
      '<polygon points="1238,326 1280,304 1280,720 1248,690" fill="#1a110b" stroke="#120d0a" stroke-width="5"/>' +
      // 烟囱
      '<polygon points="1066,62 1122,70 1134,180 1082,172" fill="#2b211c" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 1072 92 L 1126 99 M 1076 124 L 1129 131 M 1092 80 L 1095 98 M 1114 100 L 1117 128 M 1100 130 L 1104 168" stroke="#17110d" stroke-width="2.5" opacity=".7"/>' +
      '<rect x="1058" y="56" width="72" height="16" rx="3" fill="#1f1714" stroke="#120d0a" stroke-width="4"/>' +
      // 屋顶
      '<polygon points="640,340 950,106 974,124 672,356" fill="#191411" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="950,106 1280,286 1280,318 974,124" fill="#14100d" stroke="#120d0a" stroke-width="5"/>';
    for (i = 0; i < 12; i++) {
      o += '<line x1="' + (672 + i * 24) + '" y1="' + (332 - i * 18.6).toFixed(0) + '" x2="' + (658 + i * 24) + '" y2="' + (348 - i * 18.6).toFixed(0) + '" stroke="#2c231d" stroke-width="3" opacity=".8"/>';
      o += '<line x1="' + (986 + i * 25) + '" y1="' + (134 + i * 15.2).toFixed(0) + '" x2="' + (1000 + i * 25) + '" y2="' + (150 + i * 15.2).toFixed(0) + '" stroke="#241c17" stroke-width="3" opacity=".8"/>';
    }
    // 山墙木纹 & 墙板
    o += '<path d="M 690 340 L 1215 340 M 800 300 L 1110 300 M 870 262 L 1040 262" stroke="#1c120c" stroke-width="2.5" opacity=".55"/>';
    for (i = 0; i < 13; i++) {
      var px = 700 + i * 44;
      o += '<line x1="' + px + '" y1="356" x2="' + px + '" y2="688" stroke="#170f0a" stroke-width="2.5" opacity=".5"/>';
    }
    o += '<path d="M 706 382 L 728 400 M 1152 522 L 1176 544" stroke="#150e0a" stroke-width="2.5" fill="none" opacity=".55"/>';
    // 藤蔓
    o += '<path d="M 682 690 Q 696 600 684 520 Q 676 440 692 372" stroke="#1c2a1a" stroke-width="4" fill="none"/>';
    for (i = 0; i < 5; i++) {
      var vy = 650 - i * 62, vx = 684 + (i % 2 ? 9 : -3);
      o += '<ellipse cx="' + vx + '" cy="' + vy + '" rx="8" ry="3.8" fill="#243622" transform="rotate(' + (i % 2 ? 32 : -32) + ' ' + vx + ' ' + vy + ')"/>';
    }
    o += '</g>';

    // 阁楼小窗
    o += '<circle cx="960" cy="262" r="34" fill="#0d1216" stroke="#120d0a" stroke-width="5"/><path d="M 960 230 L 960 294 M 928 262 L 992 262" stroke="#120d0a" stroke-width="4"/><circle cx="960" cy="262" r="20" fill="#d9984a" opacity=".35" filter="url(#blur6)"/>';

    // 大窗
    o += '<circle cx="960" cy="250" r="92" fill="#f2b45a" opacity=".16" filter="url(#blur16)"/>' +
      '<rect x="898" y="196" width="124" height="106" fill="url(#winG)" stroke="#120d0a" stroke-width="6"/>' +
      '<path d="M 930 296 Q 928 272 942 266 Q 954 262 960 276 Q 968 268 976 278 L 988 282 L 976 288 Q 972 298 958 298 Z" fill="#17110d"/>' +
      '<circle cx="948" cy="272" r="2" fill="#f4e7c0"/>' +
      '<path d="M 960 196 L 960 302 M 898 250 L 1022 250" stroke="#120d0a" stroke-width="6"/>' +
      '<rect x="898" y="196" width="124" height="106" fill="none" stroke="#20140c" stroke-width="3"/>' +
      '<rect x="888" y="302" width="144" height="13" rx="2" fill="#52361f" stroke="#120d0a" stroke-width="4"/>';

    // 炊烟
    o += '<g fill="none" stroke="#8b9a98" stroke-linecap="round" filter="url(#blur6)" class="smoke" opacity=".4">' +
      '<path d="M 1096 54 C 1082 32 1112 20 1098 0" stroke-width="9"/>' +
      '<path d="M 1086 46 C 1070 26 1096 14 1082 -6" stroke-width="6" opacity=".7" class="smoke2"/></g>';

    // 招牌
    var signGlow = '';
    if (lit) signGlow = '<ellipse cx="756" cy="392" rx="110" ry="64" fill="url(#lightPool)" pointer-events="none"/>';
    o += signGlow + '<g transform="rotate(-3 755 390)" class="rough2">' +
      '<line x1="822" y1="332" x2="662" y2="322" stroke="#120d0a" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="706" y1="326" x2="706" y2="352" stroke="#b09a6a" stroke-width="3.5"/><line x1="800" y1="330" x2="800" y2="357" stroke="#b09a6a" stroke-width="3.5"/>' +
      '<rect x="672" y="350" width="168" height="84" rx="5" fill="#2e1e13" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="681" y="359" width="150" height="66" rx="3" fill="none" stroke="#c98a3a" stroke-width="2" opacity="' + (lit ? '.6' : '.22') + '"/>' +
      '<text x="756" y="407" text-anchor="middle" font-size="38" font-weight="bold" letter-spacing="5" font-family="\'KaiTi\',\'STKaiti\',\'Kaiti SC\',\'SimSun\',serif" fill="' + (lit ? '#ffd98a' : '#5a452c') + '"' + (lit ? ' filter="url(#glowS)"' : '') + '>渡鸦旅馆</text>';
    if (!lit) o += '<rect x="672" y="350" width="168" height="84" rx="5" fill="#050403" opacity=".38"/>';
    o += '</g>';

    // 小木牌
    o += '<g transform="rotate(1 765 504)"><rect x="690" y="472" width="150" height="62" rx="4" fill="#2a1b12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="765" y="497" text-anchor="middle" font-size="17" letter-spacing="2" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".8">以记忆</text>' +
      '<text x="765" y="522" text-anchor="middle" font-size="17" letter-spacing="2" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".8">换一夜安眠</text></g>';

    // 门
    o += '<path d="M 952 678 L 952 456 Q 952 424 1017 424 Q 1082 424 1082 456 L 1082 678 Z" fill="url(#doorG)" stroke="#120d0a" stroke-width="6"/>' +
      '<path d="M 985 440 L 985 676 M 1017 428 L 1017 676 M 1049 440 L 1049 676" stroke="#170f0a" stroke-width="2.5" opacity=".55"/>' +
      '<rect x="990" y="450" width="54" height="56" rx="4" fill="#0b1014" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="990" y="450" width="54" height="56" rx="4" fill="#d9984a" opacity=".28"/>' +
      '<path d="M 1008 450 L 1008 506 M 1026 450 L 1026 506 M 990 478 L 1044 478" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="952" y="486" width="22" height="10" fill="#191310" stroke="#120d0a" stroke-width="2"/><rect x="952" y="602" width="22" height="10" fill="#191310" stroke="#120d0a" stroke-width="2"/>' +
      '<circle cx="1060" cy="568" r="9" fill="#2c1d12" stroke="#c79a55" stroke-width="4.5"/>' +
      '<rect x="934" y="678" width="164" height="22" rx="3" fill="#4a3322" stroke="#120d0a" stroke-width="5"/>';

    // 油灯
    if (lit) {
      o += '<circle cx="906" cy="500" r="120" fill="url(#lightPool)"/>' +
        '<path d="M 906 486 L 630 322 L 870 300 Z" fill="#f6b95c" opacity=".07"/>' +
        '<circle cx="906" cy="500" r="78" fill="#f5b455" opacity=".26" filter="url(#blur16)"/>';
    }
    o += '<line x1="948" y1="468" x2="906" y2="461" stroke="#120d0a" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="906" y1="461" x2="906" y2="469" stroke="#120d0a" stroke-width="3"/>' +
      '<polygon points="893,469 919,469 923,481 889,481" fill="#241c17" stroke="#120d0a" stroke-width="3.5"/>' +
      '<rect x="893" y="481" width="26" height="37" rx="3" fill="' + (lit ? 'url(#lampG)' : '#161d20') + '" stroke="#120d0a" stroke-width="3.5"/>';
    if (lit) o += '<ellipse cx="906" cy="504" rx="5" ry="11" fill="#fff2c0" class="flicker"/><ellipse cx="906" cy="507" rx="2.5" ry="6" fill="#ffffff"/>';
    o += '<rect x="889" y="518" width="34" height="10" rx="2" fill="#241c17" stroke="#120d0a" stroke-width="3.5"/>' +
      '<path d="M 901 482 L 901 517 M 911 482 L 911 517" stroke="#120d0a" stroke-width="1.8" opacity=".5"/>';
    if (lit) o += '<circle cx="906" cy="500" r="30" fill="#ffd98a" opacity=".3" filter="url(#glowS)" pointer-events="none"/>';

    // 屋檐阴影 & 地面
    o += '<rect x="0" y="690" width="1280" height="30" fill="#100b08"/>' +
      '<rect x="560" y="688" width="720" height="10" fill="#0d0907" opacity=".7"/>';

    // ---------- 热点 ----------
    o += hs('porch_lake', hitPoly('0,354 640,354 640,516 540,536 0,548'));
    o += hs('porch_boat', hit(440, 510, 252, 96));
    if (s.feathers.indexOf('porch') === -1) o += hs('feather_porch', H.feather(308, 566, -20, 0.72) + hit(280, 536, 88, 48));
    o += hs('porch_sign', hit(658, 308, 192, 138));
    o += hs('porch_lantern', hit(880, 446, 58, 96));
    o += hs('porch_door', hit(938, 414, 158, 274));
    return o;
  };

  // ============================ 大厅 ============================
  Art._scenes.lobby = function (s) {
    var f = s.flags, o = '', i;
    o += '<defs>' +
      '<linearGradient id="lobbyWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2118"/><stop offset=".35" stop-color="#40301f"/><stop offset="1" stop-color="#33241a"/></linearGradient>' +
      '<linearGradient id="lobbyFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c1c12"/><stop offset="1" stop-color="#150d09"/></linearGradient>' +
      '<linearGradient id="kitchenGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3c35"/><stop offset="1" stop-color="#0d1310"/></linearGradient>' +
      '<linearGradient id="frontDoorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3026"/><stop offset="1" stop-color="#1b1510"/></linearGradient>' +
      '<linearGradient id="paintG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16262e"/><stop offset="1" stop-color="#0b1519"/></linearGradient>' +
      '<linearGradient id="safeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d3a34"/><stop offset="1" stop-color="#1f1d1a"/></linearGradient>' +
      '<linearGradient id="stairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c1c11"/><stop offset="1" stop-color="#120b07"/></linearGradient>' +
      '</defs>';

    // 墙
    o += '<rect width="1280" height="720" fill="url(#lobbyWall)"/>';
    for (i = 0; i < 20; i++) {
      o += '<rect x="' + (i * 64 + 8) + '" y="40" width="22" height="514" fill="#ffffff" opacity=".028"/>';
      o += '<line x1="' + (i * 64 + 44) + '" y1="40" x2="' + (i * 64 + 44) + '" y2="554" stroke="#000" stroke-width="1.5" opacity=".16"/>';
    }
    // 天花 & 吊灯
    o += '<rect x="0" y="0" width="1280" height="40" fill="#150e09" stroke="#0a0605" stroke-width="4"/>' +
      '<line x1="640" y1="40" x2="640" y2="72" stroke="#0a0705" stroke-width="4"/>' +
      '<polygon points="606,72 674,72 692,100 588,100" fill="#3d3122" stroke="#120d0a" stroke-width="4"/>' +
      '<ellipse cx="640" cy="108" rx="11" ry="13" fill="#ffe3a0" stroke="#120d0a" stroke-width="3"/>' +
      '<circle cx="640" cy="112" r="130" fill="#f2b45a" opacity=".13" filter="url(#blur16)"/>' +
      '<polygon points="640,112 360,560 920,560" fill="#f2b45a" opacity=".03" pointer-events="none"/>';
    // 护墙板
    o += '<rect x="0" y="554" width="1280" height="12" fill="#24160e" stroke="#0f0906" stroke-width="3"/>' +
      '<rect x="0" y="566" width="1280" height="88" fill="#261810"/>';
    for (i = 0; i < 15; i++) o += '<rect x="' + (i * 86 + 10) + '" y="578" width="66" height="62" fill="#2f1e12" stroke="#150d08" stroke-width="3"/>';
    // 地板
    o += '<rect x="0" y="654" width="1280" height="66" fill="url(#lobbyFloor)"/>' +
      '<path d="M 0 676 L 1280 676 M 0 700 L 1280 700" stroke="#0e0906" stroke-width="2.5" opacity=".7"/>';
    for (i = 0; i < 20; i++) o += '<line x1="' + (i * 70 + (i % 2) * 20) + '" y1="654" x2="' + (i * 72 - 14) + '" y2="720" stroke="#0e0906" stroke-width="2" opacity=".6"/>';

    // 左侧双门：厨房 / 门廊（同款门框与门牌，左右对称）
    o += '<g class="rough">' +
      // 厨房门：敞开的门洞，透出微光
      '<rect x="28" y="280" width="124" height="378" rx="4" fill="#1d120c" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="42" y="294" width="96" height="358" rx="2" fill="url(#kitchenGlow)" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="42" y="294" width="96" height="12" fill="#070504" opacity=".55"/>' +
      '<ellipse cx="90" cy="468" rx="24" ry="30" fill="#e8b05c" opacity=".10"/>' +
      '<rect x="42" y="640" width="96" height="12" fill="#d9984a" opacity=".18"/>' +
      '<rect x="30" y="656" width="120" height="8" rx="2" fill="#2a1a10" stroke="#120d0a" stroke-width="3"/>' +
      // 门廊门：关着的木门，小窗透出夜色
      '<rect x="170" y="280" width="124" height="378" rx="4" fill="#1d120c" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="184" y="292" width="96" height="360" rx="2" fill="url(#frontDoorG)" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 216 296 L 216 648 M 248 296 L 248 648" stroke="#170f0a" stroke-width="2.5" opacity=".5"/>' +
      '<rect x="208" y="318" width="48" height="54" rx="3" fill="#0b1014" stroke="#120d0a" stroke-width="3.5"/>' +
      '<rect x="208" y="318" width="48" height="54" rx="3" fill="#5b8fa0" opacity=".28" class="shimmer"/>' +
      '<path d="M 232 318 L 232 372 M 208 345 L 256 345" stroke="#120d0a" stroke-width="3.5"/>' +
      '<circle cx="266" cy="495" r="6.5" fill="#2c1d12" stroke="#c79a55" stroke-width="3.5"/>' +
      '<rect x="184" y="642" width="96" height="10" fill="#4a7a86" opacity=".32"/>' +
      '<rect x="172" y="656" width="120" height="8" rx="2" fill="#2a1a10" stroke="#120d0a" stroke-width="3"/>' +
      // 门牌（同尺寸、同高度）
      '<rect x="34" y="216" width="112" height="42" rx="4" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="90" y="246" text-anchor="middle" font-size="23" letter-spacing="8" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d1a85e">厨房</text>' +
      '<rect x="176" y="216" width="112" height="42" rx="4" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="232" y="246" text-anchor="middle" font-size="23" letter-spacing="8" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d1a85e">门廊</text>' +
      '</g>';

    // 相框（背后藏着羽毛）
    if (s.feathers.indexOf('lobby') === -1) o += H.feather(466, 142, 30, 0.6);
    o += '<g class="rough"><rect x="312" y="150" width="158" height="150" fill="#5a3c20" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="322" y="160" width="138" height="130" fill="none" stroke="#c29558" stroke-width="2" opacity=".45"/>' +
      '<rect x="326" y="164" width="130" height="122" fill="url(#paintG)"/>' +
      '<circle cx="430" cy="188" r="12" fill="#d8cfa6"/><circle cx="426" cy="186" r="3" fill="#bcb188" opacity=".7"/>' +
      '<rect x="326" y="232" width="130" height="54" fill="#0e2026"/>' +
      '<path d="M 342 232 L 358 214 L 398 214 L 410 232 Z" fill="#0a1114"/><rect x="362" y="218" width="30" height="14" fill="#0a1114"/>' +
      '<rect x="371" y="222" width="8" height="9" fill="#e8b05c" class="flicker-soft"/>' +
      '<path d="M 366 250 L 386 250 M 372 262 L 392 262" stroke="#c9c69b" stroke-width="2" opacity=".35"/>' +
      '<rect x="360" y="304" width="62" height="13" rx="2" fill="#3a2815" stroke="#120d0a" stroke-width="3"/></g>';

    // 保险箱
    var safeOpen = !!f.safeOpened;
    o += '<g class="rough"><rect x="318" y="452" width="168" height="200" rx="12" fill="url(#safeG)" stroke="#120d0a" stroke-width="6"/>';
    if (!safeOpen) {
      o += '<rect x="332" y="466" width="140" height="172" rx="6" fill="#2b2925" stroke="#16130f" stroke-width="4"/>' +
        '<circle cx="344" cy="478" r="4" fill="#544c44"/><circle cx="460" cy="478" r="4" fill="#544c44"/><circle cx="344" cy="626" r="4" fill="#544c44"/><circle cx="460" cy="626" r="4" fill="#544c44"/>' +
        '<text x="368" y="512" text-anchor="middle" font-size="15" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d9b56a">鸦</text>' +
        '<text x="402" y="512" text-anchor="middle" font-size="15" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d9b56a">鱼</text>' +
        '<text x="436" y="512" text-anchor="middle" font-size="15" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d9b56a">月</text>' +
        '<circle cx="366" cy="540" r="13" fill="#14110e" stroke="#8a744a" stroke-width="3.5"/><circle cx="400" cy="540" r="13" fill="#14110e" stroke="#8a744a" stroke-width="3.5"/><circle cx="434" cy="540" r="13" fill="#14110e" stroke="#8a744a" stroke-width="3.5"/>' +
        '<path d="M 366 533 L 366 540 M 400 533 L 400 540 M 434 533 L 434 540" stroke="#d9b56a" stroke-width="2"/>' +
        '<circle cx="448" cy="588" r="15" fill="none" stroke="#8a6a3a" stroke-width="5"/><path d="M 448 573 L 448 588 M 433 588 L 463 588 M 438 578 L 458 598 M 458 578 L 438 598" stroke="#8a6a3a" stroke-width="3"/>';
    } else {
      o += '<rect x="332" y="466" width="104" height="172" rx="6" fill="#0a0807" stroke="#16130f" stroke-width="4"/>' +
        '<polygon points="436,466 498,484 498,644 436,636" fill="#38352f" stroke="#120d0a" stroke-width="5"/>' +
        '<circle cx="484" cy="560" r="10" fill="none" stroke="#8a6a3a" stroke-width="4"/>';
    }
    o += '</g>';

    // 鸦先生
    o += '<g class="crow-char">' +
      '<path d="M 640 528 C 644 452 674 420 716 418 C 758 420 788 452 792 528 Z" fill="#1c1714" stroke="#0a0706" stroke-width="5"/>' +
      '<path d="M 698 426 L 734 426 L 716 478 Z" fill="#d8cdb4" stroke="#0a0706" stroke-width="3"/>' +
      '<path d="M 710 440 L 722 440 L 716 474 Z" fill="#2a1a12"/>' +
      '<circle cx="716" cy="494" r="3" fill="#5c4a34"/><circle cx="716" cy="511" r="3" fill="#5c4a34"/>' +
      '<g class="crow-head">' +
      '<path d="M 698 314 L 706 294 L 712 312 Z M 722 312 L 730 290 L 738 314 Z" fill="#15100d" stroke="#070504" stroke-width="3"/>' +
      '<circle cx="716" cy="352" r="46" fill="#17120f" stroke="#070504" stroke-width="5"/>' +
      '<path d="M 684 330 Q 700 312 726 312" stroke="#302823" stroke-width="3" fill="none" opacity=".8"/>' +
      '<g class="crow-eyes">' +
      '<circle cx="696" cy="342" r="19" fill="#e9e2d0" stroke="#0a0706" stroke-width="4"/>' +
      '<circle cx="740" cy="342" r="19" fill="#e9e2d0" stroke="#0a0706" stroke-width="4"/>' +
      '<circle cx="701" cy="346" r="6.5" fill="#0d0a08"/><circle cx="735" cy="346" r="6.5" fill="#0d0a08"/>' +
      '<circle cx="703" cy="343" r="2" fill="#fff"/><circle cx="737" cy="343" r="2" fill="#fff"/>' +
      '</g>' +
      '<path d="M 705 362 L 727 362 L 716 404 Z" fill="#4a4944" stroke="#0a0706" stroke-width="4"/>' +
      '<path d="M 711 368 L 716 394 L 721 368" stroke="#232220" stroke-width="2" fill="none"/>' +
      '</g></g>';

    // 柜台
    o += '<g class="rough"><polygon points="500,522 930,522 952,542 478,542" fill="#5c3d26" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="478" y="542" width="474" height="160" fill="#3a2618" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="500" y="560" width="130" height="112" rx="4" fill="#2e1c10" stroke="#1a100a" stroke-width="4"/>' +
      '<rect x="646" y="560" width="140" height="112" rx="4" fill="#2e1c10" stroke="#1a100a" stroke-width="4"/>' +
      '<rect x="802" y="560" width="132" height="112" rx="4" fill="#2e1c10" stroke="#1a100a" stroke-width="4"/>' +
      H.glyph('crow', 565, 616, 1.9, '#5a3e28') + H.glyph('fish', 716, 616, 1.9, '#5a3e28') + H.glyph('moon', 868, 616, 1.9, '#5a3e28') +
      '<path d="M 478 696 L 952 696" stroke="#160e09" stroke-width="4" opacity=".7"/></g>';

    // 柜台上的物件
    o += '<g><path d="M 540 524 L 544 494 L 592 491 L 590 522 Z" fill="#d6c39a" stroke="#120d0a" stroke-width="3"/>' +
      '<path d="M 592 491 L 640 494 L 644 522 L 594 522 Z" fill="#cdb88e" stroke="#120d0a" stroke-width="3"/>' +
      '<path d="M 549 501 L 586 499 M 550 508 L 586 506 M 551 515 L 584 513 M 599 500 L 633 502 M 599 507 L 633 509 M 600 514 L 630 516" stroke="#6b5a40" stroke-width="1.8"/>' +
      '<path d="M 592 491 L 594 522" stroke="#120d0a" stroke-width="3"/></g>';
    o += '<g><ellipse cx="692" cy="522" rx="21" ry="6" fill="#7a6a4e" stroke="#120d0a" stroke-width="2.5"/>' +
      '<path d="M 674 520 Q 674 494 692 492 Q 710 494 710 520 Z" fill="#a3906a" stroke="#120d0a" stroke-width="3.5"/>' +
      '<circle cx="692" cy="489" r="4.5" fill="#c9b787" stroke="#120d0a" stroke-width="2.5"/></g>';
    o += '<g><ellipse cx="836" cy="522" rx="17" ry="5" fill="#2e2620" stroke="#120d0a" stroke-width="2.5"/>' +
      '<rect x="832" y="498" width="8" height="22" fill="#3a312a"/><rect x="828" y="470" width="16" height="30" rx="3" fill="#d8ccb0" stroke="#120d0a" stroke-width="2.5"/>' +
      '<circle cx="836" cy="458" r="64" fill="#f5b455" opacity=".17" filter="url(#blur16)"/>' +
      '<ellipse cx="836" cy="459" rx="6" ry="11" fill="#ffd978" class="flicker"/><ellipse cx="836" cy="462" rx="3" ry="6" fill="#fff5cc"/></g>';
    o += '<g><rect x="874" y="502" width="18" height="19" rx="3" fill="#1a1f24" stroke="#120d0a" stroke-width="2.5"/><path d="M 888 504 Q 902 480 918 470" stroke="#cfd6d0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M 918 470 L 904 480 L 908 472 Z" fill="#cfd6d0"/></g>';

    // 挂钟
    var installed = !!f.clockInstalled || !!f.clockSolved;
    var hh = f.clockSolved ? 3 : 12, mm = f.clockSolved ? 15 : 0;
    var cx = 1005, cy = 228;
    o += '<g class="rough"><path d="M 960 164 L 1005 126 L 1050 164 Z" fill="#2c1a0e" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="970" y="162" width="70" height="16" rx="3" fill="#3a2415" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="990" y="157" width="30" height="10" rx="2" fill="#1a100a" stroke="#120d0a" stroke-width="3"/>';
    if (f.clockSolved) {
      o += '<g class="cuckoo"><path d="M 1018 152 Q 1016 140 1028 138 Q 1038 140 1038 152 Z" fill="#d9c59c" stroke="#120d0a" stroke-width="3"/><path d="M 1038 144 L 1050 147 L 1038 150 Z" fill="#e0a040" stroke="#120d0a" stroke-width="2"/><circle cx="1032" cy="143" r="2" fill="#120d0a"/></g>';
    }
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="68" fill="#3a2415" stroke="#120d0a" stroke-width="6"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="53" fill="#cdbb92" stroke="#20140c" stroke-width="4"/>';
    for (i = 0; i < 12; i++) {
      var a = i * 30 * Math.PI / 180;
      o += '<line x1="' + (cx + Math.sin(a) * 45).toFixed(1) + '" y1="' + (cy - Math.cos(a) * 45).toFixed(1) + '" x2="' + (cx + Math.sin(a) * (i % 3 === 0 ? 36 : 40)).toFixed(1) + '" y2="' + (cy - Math.cos(a) * (i % 3 === 0 ? 36 : 40)).toFixed(1) + '" stroke="#2a1c10" stroke-width="' + (i % 3 === 0 ? 4 : 2.5) + '"/>';
    }
    if (installed) {
      var ha = (hh % 12) * 30 * Math.PI / 180 - Math.PI / 2, ma = mm * 6 * Math.PI / 180 - Math.PI / 2;
      o += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(ha) * 27).toFixed(1) + '" y2="' + (cy + Math.sin(ha) * 27).toFixed(1) + '" stroke="#120d0a" stroke-width="7" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(ma) * 41).toFixed(1) + '" y2="' + (cy + Math.sin(ma) * 41).toFixed(1) + '" stroke="#120d0a" stroke-width="4.5" stroke-linecap="round"/>';
    } else {
      o += '<circle cx="' + (cx - 5) + '" cy="' + (cy - 3) + '" r="3" fill="#14100c"/><circle cx="' + (cx + 5) + '" cy="' + (cy + 3) + '" r="3" fill="#14100c"/>';
    }
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#8a6a32" stroke="#120d0a" stroke-width="2.5"/></g>';

    // 地窖门
    var cOpen = !!f.cellarUnlocked;
    o += '<g class="rough"><text x="1064" y="440" text-anchor="middle" font-size="17" letter-spacing="4" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".8">地窖</text>';
    if (!cOpen) {
      o += '<path d="M 1012 658 L 1012 502 Q 1012 450 1064 450 Q 1116 450 1116 502 L 1116 658 Z" fill="#3a2616" stroke="#120d0a" stroke-width="5"/>' +
        '<path d="M 1038 464 L 1038 656 M 1064 452 L 1064 656 M 1090 464 L 1090 656" stroke="#170f0a" stroke-width="2.5" opacity=".6"/>' +
        '<rect x="1016" y="500" width="96" height="11" fill="#191310" stroke="#120d0a" stroke-width="2"/><rect x="1016" y="600" width="96" height="11" fill="#191310" stroke="#120d0a" stroke-width="2"/>' +
        '<path d="M 1052 534 Q 1052 512 1064 512 Q 1076 512 1076 534" fill="none" stroke="#8a744a" stroke-width="6"/>' +
        '<rect x="1048" y="532" width="32" height="28" rx="4" fill="#8a744a" stroke="#120d0a" stroke-width="3.5"/><circle cx="1064" cy="545" r="4" fill="#120d0a"/><path d="M 1064 548 L 1064 554" stroke="#120d0a" stroke-width="3"/>';
    } else {
      o += '<path d="M 1012 658 L 1012 502 Q 1012 450 1064 450 Q 1116 450 1116 502 L 1116 658 Z" fill="#080605" stroke="#120d0a" stroke-width="5"/>' +
        '<polygon points="1116,470 1150,460 1150,666 1116,658" fill="#33210f" stroke="#120d0a" stroke-width="5"/>' +
        '<circle cx="1026" cy="470" r="5" fill="none" stroke="#8a744a" stroke-width="3"/>' +
        '<rect x="1128" y="560" width="12" height="18" rx="3" fill="#8a744a" stroke="#120d0a" stroke-width="2" transform="rotate(24 1134 569)"/>';
    }
    o += '</g>';

    // 楼梯
    o += '<g class="rough"><polygon points="1136,660 1136,602 1158,602 1158,548 1180,548 1180,494 1202,494 1202,440 1224,440 1224,386 1246,386 1246,332 1268,332 1268,660" fill="url(#stairG)" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="1128" y="470" width="14" height="190" fill="#3c2817" stroke="#120d0a" stroke-width="4"/>' +
      '<line x1="1140" y1="480" x2="1280" y2="262" stroke="#120d0a" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="1172" y1="452" x2="1172" y2="560" stroke="#120d0a" stroke-width="4"/><line x1="1204" y1="404" x2="1204" y2="512" stroke="#120d0a" stroke-width="4"/><line x1="1236" y1="355" x2="1236" y2="464" stroke="#120d0a" stroke-width="4"/><line x1="1268" y1="306" x2="1268" y2="416" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="1170" y="146" width="92" height="42" rx="4" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="1216" y="174" text-anchor="middle" font-size="20" letter-spacing="3" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d1a85e">客房 ↑</text></g>';

    // 地毯
    o += '<ellipse cx="700" cy="688" rx="150" ry="24" fill="#4a1f18" stroke="#22100c" stroke-width="4"/>' +
      '<ellipse cx="700" cy="688" rx="112" ry="16" fill="none" stroke="#7a3a2a" stroke-width="3" opacity=".7"/>' +
      '<ellipse cx="700" cy="688" rx="70" ry="9" fill="none" stroke="#7a3a2a" stroke-width="2" opacity=".6"/>';

    // 蛛网
    o += '<g stroke="#b8ad94" stroke-width="1.5" fill="none" opacity=".22"><path d="M 0 40 L 70 110 M 0 62 L 48 110 M 0 86 L 26 110 M 0 40 Q 30 60 70 110 M 0 58 Q 26 80 48 110 M 0 82 Q 14 96 26 110"/></g>' +
      '<g stroke="#b8ad94" stroke-width="1.5" fill="none" opacity=".2"><path d="M 1280 40 L 1212 106 M 1280 64 L 1236 106 M 1280 40 Q 1246 64 1212 106 M 1280 60 Q 1254 82 1236 106"/></g>';

    // ---------- 热点 ----------
    o += hs('lobby_kitchen_door', hit(22, 208, 138, 462));
    o += hs('lobby_front_door', hit(164, 208, 138, 462));
    if (s.feathers.indexOf('lobby') === -1) o += hs('feather_lobby', hit(452, 126, 72, 62));
    o += hs('lobby_safe', hit(310, 444, 190, 214));
    o += hs('lobby_crow', hit(664, 288, 108, 236));
    o += hs('lobby_guestbook', hit(528, 478, 122, 52));
    o += hs('lobby_bell', hit(664, 476, 58, 54));
    o += hs('lobby_clock', hit(936, 122, 142, 180));
    o += hs('lobby_cellar_door', hit(1004, 416, 152, 248));
    o += hs('lobby_stairs', hitPoly('1128,140 1280,140 1280,664 1128,664'));
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
