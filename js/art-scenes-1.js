/* 多视角美术 1/3：门廊（栈桥 / 正门）、大厅（西墙 / 前台 / 东墙） */
(function (root) {
  'use strict';
  var Art = root.Art = root.Art || {};
  var H = Art._, P = Art.P, hs = H.hs, hit = H.hit, hitPoly = H.hitPoly;
  Art._scenes = Art._scenes || {};

  // ============================ 门廊 · 栈桥 ============================
  Art._scenes['porch.dock'] = function (s) {
    var o = '', i;
    o += '<defs>' +
      '<radialGradient id="lightPool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f6b95c" stop-opacity=".28"/><stop offset="1" stop-color="#f6b95c" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    // 夜空
    o += '<rect width="1280" height="720" fill="url(#skyG)"/>';
    var rnd = H.rng(11);
    for (i = 0; i < 34; i++) {
      var sx = 20 + rnd() * 1240, sy = 8 + rnd() * 330, sr = 0.6 + rnd() * 1.5;
      o += '<circle cx="' + sx.toFixed(0) + '" cy="' + sy.toFixed(0) + '" r="' + sr.toFixed(1) + '" fill="#d7dccf" opacity="' + (0.15 + rnd() * 0.5).toFixed(2) + '"/>';
    }
    // 月亮
    o += '<g><circle cx="232" cy="128" r="104" fill="#cfc89f" opacity=".10" filter="url(#blur16)"/>' +
      '<circle cx="232" cy="128" r="48" fill="#d8cfa6"/>' +
      '<circle cx="251" cy="111" r="9" fill="#bcb188" opacity=".8"/><circle cx="213" cy="142" r="13" fill="#c1b68e" opacity=".7"/>' +
      '<circle cx="239" cy="152" r="5" fill="#b1a67e" opacity=".7"/><circle cx="207" cy="112" r="4" fill="#c5ba92" opacity=".6"/></g>' +
      '<g fill="none" stroke="#1d2e35" stroke-linecap="round" opacity=".65">' +
      '<path d="M 90 114 Q 146 100 200 110 T 306 104" stroke-width="9"/>' +
      '<path d="M 36 172 Q 116 160 186 170 T 336 164" stroke-width="5" opacity=".7"/>' +
      '<path d="M 420 82 Q 480 72 540 80 T 660 76" stroke-width="6" opacity=".5"/>' +
      '<path d="M 700 150 Q 746 142 792 148" stroke-width="4" opacity=".45"/>' +
      '<path d="M 880 70 Q 940 60 1000 68 T 1120 64" stroke-width="6" opacity=".4"/></g>';

    // 湖面
    o += '<rect x="0" y="360" width="1280" height="360" fill="url(#lakeG)"/>';
    var shore = 'M 0 361';
    for (var x = 0; x <= 1280; x += 32) shore += ' L ' + x + ' ' + (357 - Math.abs(Math.sin(x * 0.03)) * 8 - Math.sin(x * 0.011) * 5).toFixed(1);
    shore += ' L 1280 368 L 0 368 Z';
    o += '<path d="' + shore + '" fill="#0a161c"/>';
    var pines = [26, 20, 28, 16, 22, 18, 24, 14, 20, 16, 22, 14];
    for (i = 0; i < pines.length; i++) {
      var px = 44 + i * 104, ph = pines[i];
      o += '<path d="M ' + (px - 8) + ' 358 L ' + px + ' ' + (358 - ph) + ' L ' + (px + 8) + ' 358 Z" fill="#081217"/>';
    }
    // 月光倒影
    var gl = [[232, 378, 48, .55], [226, 398, 62, .42], [240, 420, 40, .5], [230, 444, 56, .35], [236, 470, 32, .42], [228, 498, 52, .28], [242, 528, 36, .3], [232, 562, 46, .22]];
    for (i = 0; i < gl.length; i++) {
      var g = gl[i];
      o += '<rect x="' + (g[0] - g[2] / 2) + '" y="' + g[1] + '" width="' + g[2] + '" height="4" rx="2" fill="#c9c69b" opacity="' + g[3] + '" class="shimmer" style="animation-delay:' + (i * 0.7).toFixed(1) + 's"/>';
    }
    var rr = H.rng(31);
    for (i = 0; i < 12; i++) {
      var lx = 20 + rr() * 1180, ly = 388 + rr() * 300, lw = 18 + rr() * 50;
      o += '<path d="M ' + lx.toFixed(0) + ' ' + ly.toFixed(0) + ' q ' + (lw / 2).toFixed(0) + ' -4 ' + lw.toFixed(0) + ' 0" stroke="#2f5259" stroke-width="2" fill="none" opacity="' + (0.14 + rr() * 0.16).toFixed(2) + '" stroke-linecap="round"/>';
    }

    // 芦苇
    var reeds = [[18, 708, 104], [56, 712, 142], [94, 710, 98], [132, 714, 132], [172, 712, 92]];
    reeds.forEach(function (r) {
      var bx = r[0], by = r[1], bh = r[2];
      o += '<path d="M ' + bx + ' ' + by + ' Q ' + (bx + 14) + ' ' + (by - bh * 0.55) + ' ' + (bx + (bh % 2 ? 16 : -10)) + ' ' + (by - bh) + '" stroke="#070d10" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
      if (bh > 110) o += '<ellipse cx="' + (bx + 13) + '" cy="' + (by - bh + 16) + '" rx="5" ry="14" fill="#0d1418" transform="rotate(' + (bh % 2 ? 8 : -8) + ' ' + (bx + 13) + ' ' + (by - bh + 16) + ')"/>';
    });

    // 栈桥
    o += '<g class="rough">' +
      '<polygon points="0,578 600,548 660,582 0,690" fill="#543823" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="0,690 660,582 660,612 0,724" fill="#2c1c11" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="638" y="580" width="24" height="102" fill="#241710" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="46" y="666" width="30" height="66" fill="#1f130d" stroke="#120d0a" stroke-width="4"/>';
    for (i = 1; i <= 9; i++) {
      var t = i / 10;
      o += '<line x1="' + (600 * t).toFixed(0) + '" y1="' + (578 - 30 * t).toFixed(0) + '" x2="' + (660 * t).toFixed(0) + '" y2="' + (690 - 108 * t).toFixed(0) + '" stroke="#2a1a10" stroke-width="2.5" opacity=".8"/>';
    }
    o += '<path d="M 30 680 L 330 632 M 150 706 L 500 626" stroke="#1c110b" stroke-width="2" opacity=".7"/></g>';

    // 渡船（系在栈桥右端）
    o += '<g class="bob" transform="translate(62 6)">' +
      '<path d="M 556 545 C 600 584 700 596 770 574 C 782 566 786 552 784 542 C 730 560 636 558 582 528 C 572 530 562 536 556 545 Z" fill="#4a3020" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 576 543 C 620 564 700 574 766 558 C 755 566 700 578 640 566 C 608 560 590 550 576 543 Z" fill="#170e09" opacity=".85"/>' +
      '<rect x="630" y="548" width="16" height="18" rx="2" fill="#6b4a2e" stroke="#120d0a" stroke-width="3" transform="rotate(-4 638 557)"/>' +
      '<rect x="700" y="552" width="16" height="18" rx="2" fill="#6b4a2e" stroke="#120d0a" stroke-width="3" transform="rotate(6 708 561)"/>' +
      '<rect x="742" y="541" width="32" height="15" rx="3" fill="#080d10" stroke="#f2b45a" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<path d="M 598 560 L 694 524" stroke="#8b603c" stroke-width="5" stroke-linecap="round"/><ellipse cx="706" cy="520" rx="16" ry="7" fill="#8b603c" stroke="#120d0a" stroke-width="3" transform="rotate(-20 706 520)"/>' +
      '<path d="M 559 590 Q 560 560 580 547" stroke="#b09a6a" stroke-width="3.5" fill="none"/>' +
      '</g>';

    // 水面反光 & 近岸压暗
    o += '<rect x="0" y="660" width="1280" height="60" fill="#03080a" opacity=".35" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('porch_lake', hitPoly('0,366 1280,366 1280,720 930,720 930,616 700,592 664,582 0,578'));
    o += hs('porch_boat', hit(612, 508, 256, 104));
    if (s.feathers.indexOf('porch') === -1) o += hs('feather_porch', H.feather(300, 606, -18, 0.78) + hit(266, 570, 102, 56));
    return o;
  };

  // ============================ 门廊 · 旅馆正门 ============================
  Art._scenes['porch.front'] = function (s) {
    var f = s.flags, lit = !!f.lanternLit, o = '', i;
    o += '<defs>' +
      '<linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46301e"/><stop offset="1" stop-color="#28180e"/></linearGradient>' +
      '<linearGradient id="doorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#543826"/><stop offset="1" stop-color="#2c1c11"/></linearGradient>' +
      '<linearGradient id="winG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8cf80"/><stop offset="1" stop-color="#d08a3c"/></linearGradient>' +
      '<radialGradient id="lightPool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f6b95c" stop-opacity=".3"/><stop offset="1" stop-color="#f6b95c" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    // 夜空
    o += '<rect width="1280" height="720" fill="url(#skyG)"/>';
    var rnd = H.rng(17);
    for (i = 0; i < 26; i++) {
      var sx = 20 + rnd() * 1200, sy = 8 + rnd() * 290, sr = 0.6 + rnd() * 1.4;
      o += '<circle cx="' + sx.toFixed(0) + '" cy="' + sy.toFixed(0) + '" r="' + sr.toFixed(1) + '" fill="#d7dccf" opacity="' + (0.15 + rnd() * 0.45).toFixed(2) + '"/>';
    }
    o += '<g><circle cx="150" cy="118" r="86" fill="#cfc89f" opacity=".10" filter="url(#blur16)"/>' +
      '<circle cx="150" cy="118" r="40" fill="#d8cfa6"/><circle cx="164" cy="105" r="7" fill="#bcb188" opacity=".8"/><circle cx="134" cy="130" r="10" fill="#c1b68e" opacity=".7"/><circle cx="154" cy="136" r="4" fill="#b1a67e" opacity=".7"/></g>' +
      '<g fill="none" stroke="#1d2e35" stroke-linecap="round" opacity=".6">' +
      '<path d="M 40 152 Q 100 140 150 148 T 270 142" stroke-width="6"/>' +
      '<path d="M 250 70 Q 310 60 370 68 T 500 64" stroke-width="6" opacity=".7"/>' +
      '<path d="M 560 96 Q 610 86 660 94" stroke-width="5" opacity=".5"/></g>';

    // 湖（左侧）
    o += '<rect x="0" y="344" width="1280" height="376" fill="url(#lakeG)"/>';
    var shore = 'M 0 345';
    for (var x = 0; x <= 440; x += 22) shore += ' L ' + x + ' ' + (342 - Math.abs(Math.sin(x * 0.06)) * 7 - Math.sin(x * 0.02) * 4).toFixed(1);
    shore += ' L 440 350 L 0 350 Z';
    o += '<path d="' + shore + '" fill="#0a161c"/>';
    for (i = 0; i < 4; i++) {
      var tx = 30 + i * 96, th = 16 + (i % 2) * 8;
      o += '<path d="M ' + (tx - 7) + ' 344 L ' + tx + ' ' + (344 - th) + ' L ' + (tx + 7) + ' 344 Z" fill="#081217"/>';
    }
    var gl = [[150, 362, 42, .5], [144, 380, 54, .4], [158, 400, 32, .42], [148, 424, 46, .3], [154, 450, 28, .28]];
    for (i = 0; i < gl.length; i++) {
      var g = gl[i];
      o += '<rect x="' + (g[0] - g[2] / 2) + '" y="' + g[1] + '" width="' + g[2] + '" height="4" rx="2" fill="#c9c69b" opacity="' + g[3] + '" class="shimmer" style="animation-delay:' + (i * 0.7).toFixed(1) + 's"/>';
    }
    // 栈桥一角（左下）
    o += '<g class="rough"><polygon points="0,600 150,582 196,612 0,696" fill="#543823" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="0,696 196,612 196,634 0,722" fill="#2c1c11" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="152" y="606" width="20" height="78" fill="#241710" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 30 638 L 122 614 M 60 676 L 150 634" stroke="#2a1a10" stroke-width="2.5" opacity=".8"/></g>';

    // 旅馆主体
    o += '<g class="rough">' +
      '<polygon points="420,692 420,330 760,128 1100,320 1112,692" fill="url(#wallG)" stroke="#120d0a" stroke-width="6"/>' +
      '<polygon points="1100,320 1152,296 1152,720 1112,692" fill="#1a110b" stroke="#120d0a" stroke-width="5"/>' +
      // 烟囱
      '<polygon points="900,36 958,44 970,168 912,160" fill="#2b211c" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 906 66 L 962 73 M 910 100 L 964 107 M 926 54 L 929 72 M 948 74 L 951 104 M 934 104 L 938 150 M 956 128 L 960 158" stroke="#17110d" stroke-width="2.5" opacity=".7"/>' +
      '<rect x="890" y="30" width="78" height="16" rx="3" fill="#1f1714" stroke="#120d0a" stroke-width="4"/>' +
      // 屋顶
      '<polygon points="382,336 756,84 782,104 412,354" fill="#191411" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="756,84 1160,288 1160,322 782,104" fill="#14100d" stroke="#120d0a" stroke-width="5"/>';
    for (i = 0; i < 14; i++) {
      o += '<line x1="' + (400 + i * 25) + '" y1="' + (328 - i * 16.8).toFixed(0) + '" x2="' + (386 + i * 25) + '" y2="' + (346 - i * 16.8).toFixed(0) + '" stroke="#2c231d" stroke-width="3" opacity=".8"/>';
      o += '<line x1="' + (794 + i * 26) + '" y1="' + (112 + i * 14.8).toFixed(0) + '" x2="' + (808 + i * 26) + '" y2="' + (128 + i * 14.8).toFixed(0) + '" stroke="#241c17" stroke-width="3" opacity=".8"/>';
    }
    // 山墙 & 墙板
    o += '<path d="M 440 332 L 1086 332 M 590 280 L 936 280 M 668 228 L 856 228" stroke="#1c120c" stroke-width="2.5" opacity=".5"/>';
    for (i = 0; i < 15; i++) {
      var px = 448 + i * 46;
      o += '<line x1="' + px + '" y1="352" x2="' + px + '" y2="690" stroke="#170f0a" stroke-width="2.5" opacity=".5"/>';
    }
    o += '<path d="M 470 404 L 492 424 M 1016 560 L 1040 582" stroke="#150e0a" stroke-width="2.5" fill="none" opacity=".55"/>';
    // 藤蔓
    o += '<path d="M 424 690 Q 440 600 428 520 Q 420 440 436 366" stroke="#1c2a1a" stroke-width="4" fill="none"/>';
    for (i = 0; i < 5; i++) {
      var vy = 650 - i * 60, vx = 428 + (i % 2 ? 10 : -4);
      o += '<ellipse cx="' + vx + '" cy="' + vy + '" rx="8" ry="3.8" fill="#243622" transform="rotate(' + (i % 2 ? 32 : -32) + ' ' + vx + ' ' + vy + ')"/>';
    }
    o += '</g>';

    // 阁楼小圆窗
    o += '<circle cx="764" cy="252" r="34" fill="#0d1216" stroke="#120d0a" stroke-width="5"/><circle cx="764" cy="252" r="20" fill="#d9984a" opacity=".4" filter="url(#blur6)"/><path d="M 764 222 L 764 282 M 734 252 L 794 252" stroke="#120d0a" stroke-width="4"/>';

    // 大窗（鸦影）
    o += '<circle cx="776" cy="226" r="104" fill="#f2b45a" opacity=".16" filter="url(#blur16)"/>' +
      '<rect x="700" y="168" width="152" height="118" fill="url(#winG)" stroke="#120d0a" stroke-width="6"/>' +
      '<path d="M 736 284 Q 734 258 750 252 Q 764 248 770 264 Q 780 256 788 266 L 802 270 L 788 277 Q 784 288 768 288 Z" fill="#17110d"/>' +
      '<circle cx="754" cy="258" r="2.2" fill="#f4e7c0"/>' +
      '<path d="M 776 168 L 776 286 M 700 227 L 852 227" stroke="#120d0a" stroke-width="6"/>' +
      '<rect x="700" y="168" width="152" height="118" fill="none" stroke="#20140c" stroke-width="3"/>' +
      '<rect x="688" y="286" width="176" height="15" rx="2" fill="#52361f" stroke="#120d0a" stroke-width="4"/>';

    // 炊烟
    o += '<g fill="none" stroke="#8b9a98" stroke-linecap="round" filter="url(#blur6)" class="smoke" opacity=".38">' +
      '<path d="M 934 28 C 920 10 946 0 932 -16" stroke-width="9"/>' +
      '<path d="M 922 24 C 908 8 932 -4 920 -20" stroke-width="6" opacity=".7" class="smoke2"/></g>';

    // 招牌
    if (lit) o += '<ellipse cx="560" cy="380" rx="150" ry="86" fill="url(#lightPool)" pointer-events="none"/>';
    o += '<g transform="rotate(-3 552 372)" class="rough2">' +
      '<line x1="668" y1="300" x2="448" y2="284" stroke="#120d0a" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="508" y1="290" x2="508" y2="328" stroke="#b09a6a" stroke-width="3.5"/><line x1="604" y1="296" x2="604" y2="333" stroke="#b09a6a" stroke-width="3.5"/>' +
      '<rect x="456" y="326" width="216" height="104" rx="6" fill="#2e1e13" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="467" y="337" width="194" height="82" rx="3" fill="none" stroke="#c98a3a" stroke-width="2" opacity="' + (lit ? '.6' : '.22') + '"/>' +
      '<text x="564" y="396" text-anchor="middle" font-size="46" font-weight="bold" letter-spacing="6" font-family="\'KaiTi\',\'STKaiti\',\'Kaiti SC\',\'SimSun\',serif" fill="' + (lit ? '#ffd98a' : '#5a452c') + '"' + (lit ? ' filter="url(#glowS)"' : '') + '>渡鸦旅馆</text>';
    if (!lit) o += '<rect x="456" y="326" width="216" height="104" rx="6" fill="#050403" opacity=".38"/>';
    o += '</g>';

    // 小木牌
    o += '<g transform="rotate(1 558 486)"><rect x="474" y="452" width="168" height="70" rx="4" fill="#2a1b12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="558" y="480" text-anchor="middle" font-size="18" letter-spacing="3" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".8">以记忆</text>' +
      '<text x="558" y="506" text-anchor="middle" font-size="18" letter-spacing="3" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".8">换一夜安眠</text></g>';

    // 门
    o += '<path d="M 722 678 L 722 474 Q 722 434 798 434 Q 874 434 874 474 L 874 678 Z" fill="url(#doorG)" stroke="#120d0a" stroke-width="6"/>' +
      '<path d="M 760 440 L 760 676 M 798 434 L 798 676 M 836 440 L 836 676" stroke="#170f0a" stroke-width="2.5" opacity=".55"/>' +
      '<rect x="766" y="456" width="64" height="62" rx="4" fill="#0b1014" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="766" y="456" width="64" height="62" rx="4" fill="#d9984a" opacity=".28"/>' +
      '<path d="M 787 456 L 787 518 M 809 456 L 809 518 M 766 487 L 830 487" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="722" y="492" width="22" height="10" fill="#191310" stroke="#120d0a" stroke-width="2"/><rect x="722" y="610" width="22" height="10" fill="#191310" stroke="#120d0a" stroke-width="2"/>' +
      '<circle cx="848" cy="572" r="10" fill="#2c1d12" stroke="#c79a55" stroke-width="4.5"/>' +
      '<rect x="704" y="678" width="188" height="22" rx="3" fill="#4a3322" stroke="#120d0a" stroke-width="5"/>';

    // 油灯
    if (lit) {
      o += '<circle cx="672" cy="494" r="140" fill="url(#lightPool)"/>' +
        '<path d="M 672 478 L 430 322 L 650 300 Z" fill="#f6b95c" opacity=".07"/>' +
        '<circle cx="672" cy="494" r="80" fill="#f5b455" opacity=".26" filter="url(#blur16)"/>';
    }
    o += '<line x1="714" y1="466" x2="672" y2="458" stroke="#120d0a" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="672" y1="458" x2="672" y2="466" stroke="#120d0a" stroke-width="3"/>' +
      '<polygon points="657,466 687,466 691,478 653,478" fill="#241c17" stroke="#120d0a" stroke-width="3.5"/>' +
      '<rect x="657" y="478" width="30" height="40" rx="3" fill="' + (lit ? 'url(#lampG)' : '#161d20') + '" stroke="#120d0a" stroke-width="3.5"/>';
    if (lit) o += '<ellipse cx="672" cy="501" rx="5.5" ry="12" fill="#fff2c0" class="flicker"/><ellipse cx="672" cy="504" rx="2.6" ry="6" fill="#ffffff"/>';
    o += '<rect x="653" y="518" width="38" height="10" rx="2" fill="#241c17" stroke="#120d0a" stroke-width="3.5"/>' +
      '<path d="M 665 479 L 665 517 M 679 479 L 679 517" stroke="#120d0a" stroke-width="1.8" opacity=".5"/>';
    if (lit) o += '<circle cx="672" cy="496" r="32" fill="#ffd98a" opacity=".3" filter="url(#glowS)" pointer-events="none"/>';

    // 地面
    o += '<rect x="0" y="692" width="1280" height="28" fill="#100b08"/>';

    // ---------- 热点 ----------
    o += hs('porch_sign', hit(442, 272, 236, 160));
    o += hs('porch_lantern', hit(634, 442, 76, 100));
    o += hs('porch_door', hit(706, 426, 184, 280));
    return o;
  };

  // ============================ 大厅公共底图 ============================
  function lobbyDefs() {
    return '<defs>' +
      '<linearGradient id="lobbyWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2118"/><stop offset=".35" stop-color="#40301f"/><stop offset="1" stop-color="#33241a"/></linearGradient>' +
      '<linearGradient id="lobbyFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c1c12"/><stop offset="1" stop-color="#150d09"/></linearGradient>' +
      '<linearGradient id="kitchenGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3c35"/><stop offset="1" stop-color="#0d1310"/></linearGradient>' +
      '<linearGradient id="frontDoorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3026"/><stop offset="1" stop-color="#1b1510"/></linearGradient>' +
      '<linearGradient id="paintG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16262e"/><stop offset="1" stop-color="#0b1519"/></linearGradient>' +
      '<linearGradient id="safeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d3a34"/><stop offset="1" stop-color="#1f1d1a"/></linearGradient>' +
      '<linearGradient id="stairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c1c11"/><stop offset="1" stop-color="#120b07"/></linearGradient>' +
      '</defs>';
  }
  function lobbyBase() {
    var o = '', i;
    o += '<rect width="1280" height="720" fill="url(#lobbyWall)"/>';
    for (i = 0; i < 20; i++) {
      o += '<rect x="' + (i * 64 + 8) + '" y="36" width="22" height="518" fill="#ffffff" opacity=".028"/>';
      o += '<line x1="' + (i * 64 + 44) + '" y1="36" x2="' + (i * 64 + 44) + '" y2="554" stroke="#000" stroke-width="1.5" opacity=".16"/>';
    }
    o += '<rect x="0" y="0" width="1280" height="36" fill="#150e09" stroke="#0a0605" stroke-width="4"/>';
    o += '<rect x="0" y="554" width="1280" height="12" fill="#24160e" stroke="#0f0906" stroke-width="3"/>' +
      '<rect x="0" y="566" width="1280" height="88" fill="#261810"/>';
    for (i = 0; i < 15; i++) o += '<rect x="' + (i * 86 + 10) + '" y="578" width="66" height="62" fill="#2f1e12" stroke="#150d08" stroke-width="3"/>';
    o += '<rect x="0" y="654" width="1280" height="66" fill="url(#lobbyFloor)"/>' +
      '<path d="M 0 676 L 1280 676 M 0 700 L 1280 700" stroke="#0e0906" stroke-width="2.5" opacity=".7"/>';
    for (i = 0; i < 20; i++) o += '<line x1="' + (i * 70 + (i % 2) * 20) + '" y1="654" x2="' + (i * 72 - 14) + '" y2="720" stroke="#0e0906" stroke-width="2" opacity=".6"/>';
    return o;
  }
  function cobwebs() {
    return '<g stroke="#b8ad94" stroke-width="1.5" fill="none" opacity=".2"><path d="M 0 36 L 70 106 M 0 60 L 48 106 M 0 36 Q 30 56 70 106 M 0 56 Q 26 78 48 106"/></g>' +
      '<g stroke="#b8ad94" stroke-width="1.5" fill="none" opacity=".2"><path d="M 1280 36 L 1212 104 M 1280 62 L 1236 104 M 1280 36 Q 1246 60 1212 104 M 1280 58 Q 1254 80 1236 104"/></g>';
  }

  // ============================ 大厅 · 西墙（双门 / 相框 / 保险箱） ============================
  Art._scenes['lobby.west'] = function (s) {
    var f = s.flags, o = lobbyDefs() + lobbyBase(), i;
    o += cobwebs();

    // 双门：厨房 / 门廊（同款门框与门牌）
    o += '<g class="rough">' +
      // 厨房门（门洞透出微光）
      '<rect x="96" y="276" width="150" height="382" rx="4" fill="#1d120c" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="112" y="292" width="118" height="362" rx="2" fill="url(#kitchenGlow)" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="112" y="292" width="118" height="12" fill="#070504" opacity=".55"/>' +
      '<ellipse cx="171" cy="474" rx="28" ry="36" fill="#e8b05c" opacity=".10"/>' +
      '<rect x="112" y="642" width="118" height="12" fill="#d9984a" opacity=".18"/>' +
      '<rect x="98" y="656" width="146" height="8" rx="2" fill="#2a1a10" stroke="#120d0a" stroke-width="3"/>' +
      // 门廊门（关着的木门）
      '<rect x="280" y="276" width="150" height="382" rx="4" fill="#1d120c" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="296" y="290" width="118" height="364" rx="2" fill="url(#frontDoorG)" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 332 294 L 332 650 M 368 294 L 368 650" stroke="#170f0a" stroke-width="2.5" opacity=".5"/>' +
      '<rect x="322" y="318" width="66" height="58" rx="3" fill="#0b1014" stroke="#120d0a" stroke-width="3.5"/>' +
      '<rect x="322" y="318" width="66" height="58" rx="3" fill="#5b8fa0" opacity=".28" class="shimmer"/>' +
      '<path d="M 355 318 L 355 376 M 322 347 L 388 347" stroke="#120d0a" stroke-width="3.5"/>' +
      '<circle cx="396" cy="500" r="7.5" fill="#2c1d12" stroke="#c79a55" stroke-width="3.5"/>' +
      '<rect x="296" y="642" width="118" height="12" fill="#4a7a86" opacity=".3"/>' +
      '<rect x="282" y="656" width="146" height="8" rx="2" fill="#2a1a10" stroke="#120d0a" stroke-width="3"/>' +
      // 门牌
      '<rect x="108" y="210" width="126" height="44" rx="4" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="171" y="241" text-anchor="middle" font-size="24" letter-spacing="8" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d1a85e">厨房</text>' +
      '<rect x="292" y="210" width="126" height="44" rx="4" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="355" y="241" text-anchor="middle" font-size="24" letter-spacing="8" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d1a85e">门廊</text>' +
      '</g>';

    // 店规木牌（装饰）
    o += '<g transform="rotate(-1 605 396)"><rect x="520" y="330" width="170" height="132" rx="5" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="528" y="338" width="154" height="116" rx="3" fill="none" stroke="#c98a3a" stroke-width="1.8" opacity=".28"/>' +
      '<circle cx="534" cy="344" r="3" fill="#6a5a3a"/><circle cx="676" cy="344" r="3" fill="#6a5a3a"/>' +
      '<text x="605" y="362" text-anchor="middle" font-size="20" letter-spacing="8" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#e0b866" opacity=".9">店规</text>' +
      '<path d="M 566 370 L 644 370" stroke="#c98a3a" stroke-width="1.6" opacity=".4"/>' +
      '<text x="605" y="392" text-anchor="middle" font-size="15" letter-spacing="1" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".82">一、以记忆付账</text>' +
      '<text x="605" y="415" text-anchor="middle" font-size="15" letter-spacing="1" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".82">二、入夜后别照湖</text>' +
      '<text x="605" y="438" text-anchor="middle" font-size="15" letter-spacing="1" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".82">三、别问汤里有什么</text></g>';

    // 相框（背后藏着羽毛）
    if (s.feathers.indexOf('lobby') === -1) o += H.feather(950, 128, 30, 0.66);
    o += '<g class="rough"><rect x="760" y="128" width="196" height="190" fill="#5a3c20" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="772" y="140" width="172" height="166" fill="none" stroke="#c29558" stroke-width="2" opacity=".45"/>' +
      '<rect x="778" y="146" width="160" height="152" fill="url(#paintG)"/>' +
      '<circle cx="904" cy="180" r="15" fill="#d8cfa6"/><circle cx="899" cy="177" r="4" fill="#bcb188" opacity=".7"/>' +
      '<rect x="778" y="234" width="160" height="64" fill="#0e2026"/>' +
      '<path d="M 800 234 L 818 210 L 872 210 L 886 234 Z" fill="#0a1114"/><rect x="826" y="215" width="40" height="19" fill="#0a1114"/>' +
      '<rect x="838" y="221" width="11" height="12" fill="#e8b05c" class="flicker-soft"/>' +
      '<path d="M 810 256 L 850 256 M 816 270 L 846 270" stroke="#c9c69b" stroke-width="2.5" opacity=".35"/>' +
      '<rect x="846" y="322" width="74" height="15" rx="2" fill="#3a2815" stroke="#120d0a" stroke-width="3"/></g>';

    // 保险箱
    var safeOpen = !!f.safeOpened;
    o += '<g class="rough"><rect x="792" y="418" width="220" height="236" rx="14" fill="url(#safeG)" stroke="#120d0a" stroke-width="6"/>';
    if (!safeOpen) {
      o += '<rect x="808" y="434" width="188" height="204" rx="8" fill="#2b2925" stroke="#16130f" stroke-width="4"/>' +
        '<circle cx="822" cy="448" r="5" fill="#544c44"/><circle cx="982" cy="448" r="5" fill="#544c44"/><circle cx="822" cy="624" r="5" fill="#544c44"/><circle cx="982" cy="624" r="5" fill="#544c44"/>' +
        '<text x="854" y="488" text-anchor="middle" font-size="19" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d9b56a">鸦</text>' +
        '<text x="898" y="488" text-anchor="middle" font-size="19" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d9b56a">鱼</text>' +
        '<text x="942" y="488" text-anchor="middle" font-size="19" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d9b56a">月</text>' +
        '<circle cx="852" cy="524" r="17" fill="#14110e" stroke="#8a744a" stroke-width="4"/><circle cx="896" cy="524" r="17" fill="#14110e" stroke="#8a744a" stroke-width="4"/><circle cx="940" cy="524" r="17" fill="#14110e" stroke="#8a744a" stroke-width="4"/>' +
        '<path d="M 852 514 L 852 524 M 896 514 L 896 524 M 940 514 L 940 524" stroke="#d9b56a" stroke-width="2.5"/>' +
        '<circle cx="952" cy="588" r="20" fill="none" stroke="#8a6a3a" stroke-width="5.5"/><path d="M 952 568 L 952 588 M 932 588 L 972 588 M 938 574 L 966 602 M 966 574 L 938 602" stroke="#8a6a3a" stroke-width="3.5"/>';
    } else {
      o += '<rect x="808" y="434" width="146" height="204" rx="8" fill="#0a0807" stroke="#16130f" stroke-width="4"/>' +
        '<polygon points="954,434 1030,456 1030,634 954,626" fill="#38352f" stroke="#120d0a" stroke-width="5"/>' +
        '<circle cx="1004" cy="546" r="13" fill="none" stroke="#8a6a3a" stroke-width="4.5"/>';
    }
    o += '</g>';

    // 角落压暗
    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('lobby_kitchen_door', hit(90, 202, 164, 472));
    o += hs('lobby_front_door', hit(274, 202, 164, 472));
    o += hs('lobby_safe', hit(784, 410, 250, 252));
    if (s.feathers.indexOf('lobby') === -1) o += hs('feather_lobby', hit(930, 106, 92, 84));
    return o;
  };

  // ============================ 大厅 · 前台（柜台 / 鸦先生） ============================
  Art._scenes['lobby.desk'] = function (s) {
    var o = lobbyDefs() + lobbyBase(), i;
    o += cobwebs();

    // 吊灯
    o += '<line x1="640" y1="36" x2="640" y2="72" stroke="#0a0705" stroke-width="4"/>' +
      '<polygon points="606,72 674,72 692,100 588,100" fill="#3d3122" stroke="#120d0a" stroke-width="4"/>' +
      '<ellipse cx="640" cy="108" rx="11" ry="13" fill="#ffe3a0" stroke="#120d0a" stroke-width="3"/>' +
      '<circle cx="640" cy="112" r="140" fill="#f2b45a" opacity=".14" filter="url(#blur16)"/>' +
      '<polygon points="640,112 340,566 940,566" fill="#f2b45a" opacity=".03" pointer-events="none"/>';

    // 墙上的钥匙板（装饰）
    o += '<g class="rough"><rect x="520" y="104" width="300" height="120" rx="6" fill="#2e1e13" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="530" y="114" width="280" height="100" rx="3" fill="none" stroke="#c98a3a" stroke-width="2" opacity=".25"/>' +
      '<text x="670" y="140" text-anchor="middle" font-size="18" letter-spacing="6" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".85">客房钥匙</text>';
    var hooks = [560, 610, 660, 710, 760];
    for (i = 0; i < hooks.length; i++) {
      o += '<circle cx="' + hooks[i] + '" cy="162" r="4" fill="#3a2c1c" stroke="#120d0a" stroke-width="2"/>';
      if (i % 2 === 0) {
        o += '<line x1="' + hooks[i] + '" y1="166" x2="' + hooks[i] + '" y2="184" stroke="#c79a55" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="' + hooks[i] + '" cy="191" r="6.5" fill="none" stroke="#c79a55" stroke-width="3.5"/>' +
          '<path d="M ' + (hooks[i] + 6) + ' 186 L ' + (hooks[i] + 12) + ' 190 L ' + (hooks[i] + 6) + ' 194" fill="none" stroke="#c79a55" stroke-width="3"/>';
      }
    }
    o += '</g>';

    // 柜台
    o += '<g class="rough"><polygon points="400,522 960,522 990,544 370,544" fill="#5c3d26" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="370" y="544" width="620" height="160" fill="#3a2618" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="398" y="562" width="170" height="104" rx="4" fill="#2e1c10" stroke="#1a100a" stroke-width="4"/>' +
      '<rect x="596" y="562" width="170" height="104" rx="4" fill="#2e1c10" stroke="#1a100a" stroke-width="4"/>' +
      '<rect x="794" y="562" width="170" height="104" rx="4" fill="#2e1c10" stroke="#1a100a" stroke-width="4"/>' +
      H.glyph('crow', 483, 614, 2.1, '#5a3e28') + H.glyph('fish', 681, 614, 2.1, '#5a3e28') + H.glyph('moon', 879, 614, 2.1, '#5a3e28') +
      '<path d="M 370 696 L 990 696" stroke="#160e09" stroke-width="4" opacity=".7"/></g>';

    // 鸦先生
    o += '<g class="crow-char" transform="translate(-36 0)">' +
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

    // 柜台上的物件：登记簿
    o += '<g><path d="M 460 524 L 464 494 L 512 491 L 510 522 Z" fill="#d6c39a" stroke="#120d0a" stroke-width="3"/>' +
      '<path d="M 512 491 L 560 494 L 564 522 L 514 522 Z" fill="#cdb88e" stroke="#120d0a" stroke-width="3"/>' +
      '<path d="M 469 501 L 506 499 M 470 508 L 506 506 M 471 515 L 504 513 M 519 500 L 553 502 M 519 507 L 553 509 M 520 514 L 550 516" stroke="#6b5a40" stroke-width="1.8"/>' +
      '<path d="M 512 491 L 514 522" stroke="#120d0a" stroke-width="3"/></g>';
    // 按铃
    o += '<g><ellipse cx="620" cy="522" rx="21" ry="6" fill="#7a6a4e" stroke="#120d0a" stroke-width="2.5"/>' +
      '<path d="M 602 520 Q 602 494 620 492 Q 638 494 638 520 Z" fill="#a3906a" stroke="#120d0a" stroke-width="3.5"/>' +
      '<circle cx="620" cy="489" r="4.5" fill="#c9b787" stroke="#120d0a" stroke-width="2.5"/></g>';
    // 蜡烛
    o += '<g><ellipse cx="756" cy="522" rx="17" ry="5" fill="#2e2620" stroke="#120d0a" stroke-width="2.5"/>' +
      '<rect x="752" y="498" width="8" height="22" fill="#3a312a"/><rect x="748" y="470" width="16" height="30" rx="3" fill="#d8ccb0" stroke="#120d0a" stroke-width="2.5"/>' +
      '<circle cx="756" cy="458" r="68" fill="#f5b455" opacity=".17" filter="url(#blur16)"/>' +
      '<ellipse cx="756" cy="459" rx="6" ry="11" fill="#ffd978" class="flicker"/><ellipse cx="756" cy="462" rx="3" ry="6" fill="#fff5cc"/></g>';
    // 墨水瓶 & 羽毛笔
    o += '<g><rect x="796" y="502" width="18" height="19" rx="3" fill="#1a1f24" stroke="#120d0a" stroke-width="2.5"/><path d="M 810 504 Q 824 480 840 470" stroke="#cfd6d0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M 840 470 L 826 480 L 830 472 Z" fill="#cfd6d0"/></g>';

    // 地毯
    o += '<ellipse cx="680" cy="690" rx="200" ry="26" fill="#4a1f18" stroke="#22100c" stroke-width="4"/>' +
      '<ellipse cx="680" cy="690" rx="150" ry="17" fill="none" stroke="#7a3a2a" stroke-width="3" opacity=".7"/>' +
      '<ellipse cx="680" cy="690" rx="94" ry="10" fill="none" stroke="#7a3a2a" stroke-width="2" opacity=".6"/>';
    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('lobby_crow', hit(628, 288, 108, 236));
    o += hs('lobby_guestbook', hit(450, 478, 124, 52));
    o += hs('lobby_bell', hit(592, 474, 58, 54));
    return o;
  };

  // ============================ 大厅 · 东墙（挂钟 / 地窖门 / 楼梯） ============================
  Art._scenes['lobby.east'] = function (s) {
    var f = s.flags, o = lobbyDefs() + lobbyBase(), i;
    o += cobwebs();

    // 挂钟（沿用原始坐标绘制，整体平移到左侧）
    var installed = !!f.clockInstalled || !!f.clockSolved;
    var hh = f.clockSolved ? 3 : 12, mm = f.clockSolved ? 15 : 0;
    var cx = 1005, cy = 228;
    var clk = '<path d="M 960 164 L 1005 126 L 1050 164 Z" fill="#2c1a0e" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="970" y="162" width="70" height="16" rx="3" fill="#3a2415" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="990" y="157" width="30" height="10" rx="2" fill="#1a100a" stroke="#120d0a" stroke-width="3"/>';
    if (f.clockSolved) {
      clk += '<g class="cuckoo"><path d="M 1018 152 Q 1016 140 1028 138 Q 1038 140 1038 152 Z" fill="#d9c59c" stroke="#120d0a" stroke-width="3"/><path d="M 1038 144 L 1050 147 L 1038 150 Z" fill="#e0a040" stroke="#120d0a" stroke-width="2"/><circle cx="1032" cy="143" r="2" fill="#120d0a"/></g>';
    }
    clk += '<circle cx="' + cx + '" cy="' + cy + '" r="68" fill="#3a2415" stroke="#120d0a" stroke-width="6"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="53" fill="#cdbb92" stroke="#20140c" stroke-width="4"/>';
    for (i = 0; i < 12; i++) {
      var a = i * 30 * Math.PI / 180;
      clk += '<line x1="' + (cx + Math.sin(a) * 45).toFixed(1) + '" y1="' + (cy - Math.cos(a) * 45).toFixed(1) + '" x2="' + (cx + Math.sin(a) * (i % 3 === 0 ? 36 : 40)).toFixed(1) + '" y2="' + (cy - Math.cos(a) * (i % 3 === 0 ? 36 : 40)).toFixed(1) + '" stroke="#2a1c10" stroke-width="' + (i % 3 === 0 ? 4 : 2.5) + '"/>';
    }
    if (installed) {
      var ha = (hh % 12) * 30 * Math.PI / 180 - Math.PI / 2, ma = mm * 6 * Math.PI / 180 - Math.PI / 2;
      clk += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(ha) * 27).toFixed(1) + '" y2="' + (cy + Math.sin(ha) * 27).toFixed(1) + '" stroke="#120d0a" stroke-width="7" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(ma) * 41).toFixed(1) + '" y2="' + (cy + Math.sin(ma) * 41).toFixed(1) + '" stroke="#120d0a" stroke-width="4.5" stroke-linecap="round"/>';
    } else {
      clk += '<circle cx="' + (cx - 5) + '" cy="' + (cy - 3) + '" r="3" fill="#14100c"/><circle cx="' + (cx + 5) + '" cy="' + (cy + 3) + '" r="3" fill="#14100c"/>';
    }
    clk += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#8a6a32" stroke="#120d0a" stroke-width="2.5"/>';
    o += '<g class="rough" transform="translate(-675 22)">' + clk + '</g>';

    // 肖像画（装饰）
    o += '<g class="rough"><rect x="800" y="150" width="170" height="200" fill="#4a3320" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="811" y="161" width="148" height="178" fill="none" stroke="#c29558" stroke-width="2" opacity=".4"/>' +
      '<rect x="820" y="170" width="130" height="160" fill="#13222a"/>' +
      '<path d="M 842 330 Q 846 282 885 276 Q 924 282 928 330 Z" fill="#0b1114"/>' +
      '<ellipse cx="885" cy="238" rx="28" ry="36" fill="#182830"/>' +
      '<circle cx="875" cy="234" r="4" fill="#d8cfa6" opacity=".85"/><circle cx="895" cy="234" r="4" fill="#d8cfa6" opacity=".85"/>' +
      '<rect x="860" y="356" width="50" height="12" rx="2" fill="#3a2815" stroke="#120d0a" stroke-width="3"/></g>';

    // 地窖门（原始坐标整体平移到中间）
    var cd = '<text x="1064" y="440" text-anchor="middle" font-size="18" letter-spacing="4" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c2a36a" opacity=".8">地窖</text>';
    if (!f.cellarUnlocked) {
      cd += '<path d="M 1012 658 L 1012 502 Q 1012 450 1064 450 Q 1116 450 1116 502 L 1116 658 Z" fill="#3a2616" stroke="#120d0a" stroke-width="5"/>' +
        '<path d="M 1038 464 L 1038 656 M 1064 452 L 1064 656 M 1090 464 L 1090 656" stroke="#170f0a" stroke-width="2.5" opacity=".6"/>' +
        '<rect x="1016" y="500" width="96" height="11" fill="#191310" stroke="#120d0a" stroke-width="2"/><rect x="1016" y="600" width="96" height="11" fill="#191310" stroke="#120d0a" stroke-width="2"/>' +
        '<path d="M 1052 534 Q 1052 512 1064 512 Q 1076 512 1076 534" fill="none" stroke="#8a744a" stroke-width="6"/>' +
        '<rect x="1048" y="532" width="32" height="28" rx="4" fill="#8a744a" stroke="#120d0a" stroke-width="3.5"/><circle cx="1064" cy="545" r="4" fill="#120d0a"/><path d="M 1064 548 L 1064 554" stroke="#120d0a" stroke-width="3"/>';
    } else {
      cd += '<path d="M 1012 658 L 1012 502 Q 1012 450 1064 450 Q 1116 450 1116 502 L 1116 658 Z" fill="#080605" stroke="#120d0a" stroke-width="5"/>' +
        '<polygon points="1116,470 1150,460 1150,666 1116,658" fill="#33210f" stroke="#120d0a" stroke-width="5"/>' +
        '<circle cx="1026" cy="470" r="5" fill="none" stroke="#8a744a" stroke-width="3"/>' +
        '<rect x="1128" y="560" width="12" height="18" rx="3" fill="#8a744a" stroke="#120d0a" stroke-width="2" transform="rotate(24 1134 569)"/>';
    }
    o += '<g class="rough" transform="translate(-414 4)">' + cd + '</g>';

    // 楼梯
    var stairs = '<polygon points="1096,662 1096,604 1122,604 1122,546 1148,546 1148,488 1174,488 1174,430 1200,430 1200,372 1226,372 1226,314 1252,314 1252,256 1280,256 1280,662" fill="#1d130c" stroke="#0c0806" stroke-width="5"/>';
    for (i = 0; i < 7; i++) {
      var stx = 1096 + i * 26, sty = 604 - i * 58;
      stairs += '<rect x="' + stx + '" y="' + sty + '" width="30" height="10" rx="2" fill="#8a5f38" stroke="#120d0a" stroke-width="2.5"/>' +
        '<line x1="' + (stx + 6) + '" y1="' + (sty + 14) + '" x2="' + (stx + 6) + '" y2="' + (sty + 48) + '" stroke="#3f2a19" stroke-width="3" opacity=".8"/>';
    }
    var balX = [1136, 1168, 1200, 1232, 1264], balTop = [411, 365, 320, 274, 229], balBot = [546, 488, 430, 372, 314];
    for (i = 0; i < balX.length; i++) {
      stairs += '<line x1="' + balX[i] + '" y1="' + balTop[i] + '" x2="' + balX[i] + '" y2="' + balBot[i] + '" stroke="#120d0a" stroke-width="9"/><line x1="' + balX[i] + '" y1="' + balTop[i] + '" x2="' + balX[i] + '" y2="' + balBot[i] + '" stroke="#6b4a2e" stroke-width="4.5"/>';
    }
    stairs += '<rect x="1086" y="452" width="20" height="212" rx="3" fill="#5a3c24" stroke="#120d0a" stroke-width="5"/><circle cx="1096" cy="448" r="12" fill="#5a3c24" stroke="#120d0a" stroke-width="5"/>' +
      '<line x1="1096" y1="470" x2="1280" y2="208" stroke="#120d0a" stroke-width="15" stroke-linecap="round"/>' +
      '<line x1="1096" y1="470" x2="1280" y2="208" stroke="#8a5f38" stroke-width="7" stroke-linecap="round"/>';
    o += '<g class="rough">' + stairs + '</g>';

    // 客房指示牌
    o += '<g class="rough"><rect x="1170" y="120" width="92" height="42" rx="4" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="1216" y="149" text-anchor="middle" font-size="21" letter-spacing="3" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d1a85e">客房 ↑</text></g>';

    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('lobby_clock', hit(261, 144, 142, 180));
    o += hs('lobby_cellar_door', hit(590, 420, 152, 250));
    o += hs('lobby_stairs', hitPoly('1128,112 1280,112 1280,664 1128,664'));
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
