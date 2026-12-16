/* 多视角美术 3/3：地窖（锅炉 / 储物角） + 场景组装入口 Art.scene(viewKey, state) */
(function (root) {
  'use strict';
  var Art = root.Art = root.Art || {};
  var H = Art._, P = Art.P, hs = H.hs, hit = H.hit, hitPoly = H.hitPoly, hitEllipse = H.hitEllipse;
  Art._scenes = Art._scenes || {};

  function cellarDefs() {
    return '<defs>' +
      '<linearGradient id="cWallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0a08"/><stop offset=".3" stop-color="#221912"/><stop offset="1" stop-color="#18110c"/></linearGradient>' +
      '<linearGradient id="cFloorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a13"/><stop offset="1" stop-color="#0d0907"/></linearGradient>' +
      '<linearGradient id="crateG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d3522"/><stop offset="1" stop-color="#2b1c11"/></linearGradient>' +
      '<linearGradient id="plateG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#45403a"/><stop offset="1" stop-color="#23201d"/></linearGradient>' +
      '<linearGradient id="boilG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#423c36"/><stop offset=".5" stop-color="#2c2824"/><stop offset="1" stop-color="#191614"/></linearGradient>' +
      '<linearGradient id="puddleG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14303a"/><stop offset="1" stop-color="#081317"/></linearGradient>' +
      '<clipPath id="archClip"><path d="M 716 628 L 716 540 Q 716 492 803 492 Q 890 492 890 540 L 890 628 Z"/></clipPath>' +
      '</defs>';
  }
  function cellarBase() {
    var o = '', rnd = H.rng(57), i, row, col;
    var pal = ['#231a13', '#291e16', '#1e1610', '#2c2018', '#261b14'];
    o += '<rect width="1280" height="720" fill="url(#cWallG)"/>';
    for (row = 0; row < 13; row++) {
      for (col = 0; col < 12; col++) {
        var bx = col * 118 - (row % 2 ? 58 : 0) - 10, by = -8 + row * 50;
        o += '<rect x="' + bx + '" y="' + by + '" width="108" height="40" rx="8" fill="' + pal[Math.floor(rnd() * pal.length)] + '" stroke="#0a0705" stroke-width="3"/>';
        if (rnd() > 0.78) o += '<path d="M ' + (bx + 18) + ' ' + (by + 12 + rnd() * 14) + ' q 16 -6 34 2" stroke="#120d09" stroke-width="2" fill="none" opacity=".8"/>';
      }
    }
    o += '<path d="M 0 0 L 1280 0 L 1280 60 Q 1000 20 640 46 Q 300 70 0 34 Z" fill="#070504" opacity=".85"/>' +
      '<path d="M 0 120 Q 320 60 640 100 Q 960 140 1280 84" fill="none" stroke="#2a2019" stroke-width="10" opacity=".6"/>';
    o += '<rect x="0" y="606" width="1280" height="114" fill="url(#cFloorG)"/>' +
      '<path d="M 0 606 L 1280 606" stroke="#070504" stroke-width="5"/>' +
      '<path d="M 0 650 L 1280 650 M 0 696 L 1280 696" stroke="#0a0705" stroke-width="2.5" opacity=".7"/>';
    for (i = 0; i < 8; i++) o += '<line x1="' + (60 + i * 165) + '" y1="606" x2="' + (30 + i * 172) + '" y2="720" stroke="#0a0705" stroke-width="2.5" opacity=".6"/>';
    return o;
  }

  // 木质楼梯（复用）
  function stairsBlock() {
    var s = '<polygon points="1096,662 1096,604 1122,604 1122,546 1148,546 1148,488 1174,488 1174,430 1200,430 1200,372 1226,372 1226,314 1252,314 1252,256 1280,256 1280,662" fill="#1d130c" stroke="#0c0806" stroke-width="5"/>';
    for (var i = 0; i < 7; i++) {
      var stx = 1096 + i * 26, sty = 604 - i * 58;
      s += '<rect x="' + stx + '" y="' + sty + '" width="30" height="10" rx="2" fill="#8a5f38" stroke="#120d0a" stroke-width="2.5"/>' +
        '<line x1="' + (stx + 6) + '" y1="' + (sty + 14) + '" x2="' + (stx + 6) + '" y2="' + (sty + 48) + '" stroke="#3f2a19" stroke-width="3" opacity=".8"/>';
    }
    var balX = [1136, 1168, 1200, 1232, 1264], balTop = [411, 365, 320, 274, 229], balBot = [546, 488, 430, 372, 314];
    for (i = 0; i < balX.length; i++) {
      s += '<line x1="' + balX[i] + '" y1="' + balTop[i] + '" x2="' + balX[i] + '" y2="' + balBot[i] + '" stroke="#120d0a" stroke-width="9"/><line x1="' + balX[i] + '" y1="' + balTop[i] + '" x2="' + balX[i] + '" y2="' + balBot[i] + '" stroke="#6b4a2e" stroke-width="4.5"/>';
    }
    s += '<rect x="1086" y="452" width="20" height="212" rx="3" fill="#5a3c24" stroke="#120d0a" stroke-width="5"/><circle cx="1096" cy="448" r="12" fill="#5a3c24" stroke="#120d0a" stroke-width="5"/>' +
      '<line x1="1096" y1="470" x2="1280" y2="208" stroke="#120d0a" stroke-width="15" stroke-linecap="round"/>' +
      '<line x1="1096" y1="470" x2="1280" y2="208" stroke="#8a5f38" stroke-width="7" stroke-linecap="round"/>';
    return '<g class="rough">' + s + '</g>';
  }

  // ============================ 地窖 · 锅炉侧 ============================
  Art._scenes['cellar.boiler'] = function (s) {
    var f = s.flags, o = cellarDefs() + cellarBase();
    // 铁链
    o += '<g stroke="#3a342f" stroke-width="4" fill="none" opacity=".8"><path d="M 360 0 L 360 66 M 880 0 L 880 44"/>' +
      '<ellipse cx="360" cy="78" rx="7" ry="12"/><ellipse cx="360" cy="100" rx="7" ry="12"/><ellipse cx="880" cy="56" rx="6" ry="10" transform="rotate(14 880 56)"/></g>';

    // 检修盖（左）
    o += '<g class="rough">';
    // 通向锅炉的连接管
    var pipe = 'M 340 254 L 420 254 L 420 328 L 498 328';
    o += '<path d="' + pipe + '" fill="none" stroke="#120d0a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + pipe + '" fill="none" stroke="#6b5036" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 340 250 L 420 250 L 420 324 L 498 324" fill="none" stroke="#a07a50" stroke-width="3" opacity=".5"/>';
    if (!f.panelOpened) {
      o += '<rect x="130" y="206" width="210" height="204" rx="8" fill="url(#plateG)" stroke="#120d0a" stroke-width="6"/>' +
        '<rect x="144" y="220" width="182" height="176" rx="5" fill="none" stroke="#4a443c" stroke-width="3"/>' +
        '<circle cx="146" cy="222" r="10" fill="#5a5248" stroke="#120d0a" stroke-width="3"/><circle cx="324" cy="222" r="10" fill="#5a5248" stroke="#120d0a" stroke-width="3"/>' +
        '<circle cx="146" cy="394" r="10" fill="#5a5248" stroke="#120d0a" stroke-width="3"/><circle cx="324" cy="394" r="10" fill="#5a5248" stroke="#120d0a" stroke-width="3"/>' +
        '<path d="M 140 222 L 152 222 M 146 216 L 146 228 M 318 222 L 330 222 M 324 216 L 324 228 M 140 394 L 152 394 M 146 388 L 146 400 M 318 394 L 330 394 M 324 388 L 324 400" stroke="#120d0a" stroke-width="2.5"/>' +
        '<rect x="200" y="264" width="70" height="24" rx="3" fill="#2a2622" stroke="#120d0a" stroke-width="3"/>' +
        '<text x="235" y="281" text-anchor="middle" font-size="13" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#a99e8c">水管检修</text>' +
        '<path d="M 178 326 L 200 346 M 292 326 L 270 346" stroke="#1c1916" stroke-width="3" opacity=".7"/>';
    } else {
      o += '<rect x="136" y="212" width="198" height="192" rx="6" fill="#090605" stroke="#120d0a" stroke-width="6"/>' +
        '<path d="M 152 242 L 218 242 L 218 292 L 288 292 M 152 292 L 188 292 L 188 352 L 308 352" fill="none" stroke="' + (f.pipeSolved ? '#3f8a96' : '#4a3a2c') + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>' +
        (f.pipeSolved ? '<path d="M 152 242 L 218 242 L 218 292 L 288 292 M 152 292 L 188 292 L 188 352 L 308 352" fill="none" stroke="#9adfe8" stroke-width="3" opacity=".6" class="shimmer"/>' : '') +
        '<polygon points="130,206 218,196 188,256 130,228" fill="#3a352f" stroke="#120d0a" stroke-width="5" transform="rotate(-8 168 222)"/>' +
        '<circle cx="146" cy="394" r="8" fill="#5a5248" stroke="#120d0a" stroke-width="3"/><circle cx="324" cy="394" r="8" fill="#5a5248" stroke="#120d0a" stroke-width="3"/>';
    }
    o += '</g>';

    // 上方蒸汽管（装饰）
    o += '<g class="rough"><rect x="662" y="96" width="618" height="18" fill="#2b2622" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="770" y="86" width="14" height="30" rx="2" fill="#35302c" stroke="#120d0a" stroke-width="3"/>' +
      '<rect x="1010" y="86" width="14" height="30" rx="2" fill="#35302c" stroke="#120d0a" stroke-width="3"/></g>';

    // 锅炉 + 铸铁炉（原坐标整体左移 160）
    var gaugeAngle = f.pipeSolved ? 54 : -58;
    var fur = '<rect x="780" y="46" width="42" height="250" fill="#262220" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="770" y="150" width="62" height="12" rx="3" fill="#35302c" stroke="#120d0a" stroke-width="3"/>' +
      '<path d="M 656 470 L 656 352 Q 656 292 722 288 L 878 288 Q 944 292 944 352 L 944 470 Z" fill="url(#boilG)" stroke="#120d0a" stroke-width="6"/>' +
      '<path d="M 658 356 L 942 356 M 658 436 L 942 436" stroke="#15120f" stroke-width="4" opacity=".7"/>' +
      '<circle cx="676" cy="322" r="4" fill="#5c554d"/><circle cx="708" cy="306" r="4" fill="#5c554d"/><circle cx="892" cy="306" r="4" fill="#5c554d"/><circle cx="924" cy="322" r="4" fill="#5c554d"/>' +
      '<circle cx="700" cy="358" r="26" fill="#cdbb92" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 700 358 m 10 -14 A 17 17 0 0 1 717 366" fill="none" stroke="#9b2f22" stroke-width="5"/>' +
      '<g transform="rotate(' + gaugeAngle + ' 700 358)"><line x1="700" y1="358" x2="700" y2="338" stroke="#120d0a" stroke-width="4.5" stroke-linecap="round"/></g>' +
      '<circle cx="700" cy="358" r="4.5" fill="#3a2a1c"/>';
    if (f.pipeSolved) fur += '<circle cx="780" cy="316" r="7" fill="#6fd0e0" opacity=".85" class="flicker-soft"/><circle cx="780" cy="316" r="22" fill="#6fd0e0" opacity=".25" filter="url(#blur6)"/>';
    fur += '<rect x="676" y="452" width="254" height="196" rx="10" fill="#1e1a17" stroke="#120d0a" stroke-width="6"/>' +
      '<rect x="664" y="446" width="278" height="16" rx="4" fill="#35302c" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 716 628 L 716 540 Q 716 492 803 492 Q 890 492 890 540 L 890 628 Z" fill="#0a0706" stroke="#3c352f" stroke-width="5"/>';
    if (f.furnaceLit && !f.cubeTaken) {
      fur += '<g clip-path="url(#archClip)">' +
        '<rect x="716" y="492" width="174" height="136" fill="url(#fireG)" opacity=".95"/>' +
        '<g class="flicker"><path d="M 720 630 Q 706 570 740 536 Q 746 576 762 588 Q 766 540 794 508 Q 796 558 816 586 Q 826 552 846 538 Q 854 588 846 630 Z" fill="#ffca5e" opacity=".9"/>' +
        '<path d="M 760 630 Q 754 590 776 562 Q 782 596 796 602 Q 800 566 818 552 Q 826 598 822 630 Z" fill="#fff0a8" opacity=".85"/></g>' +
        '</g>';
    } else if (f.furnaceLit && f.cubeTaken) {
      fur += '<g clip-path="url(#archClip)"><rect x="716" y="580" width="174" height="48" fill="#5a1e10" opacity=".5"/><path d="M 730 620 Q 760 604 800 616 Q 840 606 878 620" stroke="#c94a22" stroke-width="3" fill="none" opacity=".5"/></g>';
    } else if (f.coalInFurnace) {
      fur += '<g clip-path="url(#archClip)"><path d="M 760 624 L 772 598 L 800 590 L 820 604 L 846 596 L 856 624 Z" fill="#17181b" stroke="#2f2c29" stroke-width="2.5"/><path d="M 784 600 L 796 606 M 824 606 L 836 612" stroke="#3c3f46" stroke-width="2"/></g>';
    }
    for (var i = 0; i < 6; i++) fur += '<line x1="' + (738 + i * 26) + '" y1="510" x2="' + (738 + i * 26) + '" y2="628" stroke="#3a332d" stroke-width="5" clip-path="url(#archClip)"/>';
    fur += '<path d="M 716 628 L 716 540 Q 716 492 803 492 Q 890 492 890 540 L 890 628 Z" fill="none" stroke="#0c0907" stroke-width="6"/>' +
      '<circle cx="894" cy="560" r="6" fill="#54493f" stroke="#120d0a" stroke-width="3"/>' +
      '<rect x="700" y="636" width="206" height="8" rx="3" fill="#0e0c0a"/>';
    if (f.furnaceLit && !f.cubeTaken) {
      fur += '<g fill="none" stroke="#d6ddd6" stroke-width="6" stroke-linecap="round" opacity=".3" filter="url(#blur6)">' +
        '<path d="M 800 42 Q 790 22 804 4" class="steam"/><path d="M 812 40 Q 824 22 812 2" class="steam" style="animation-delay:1.4s"/></g>' +
        '<circle cx="820" cy="520" r="260" fill="#f2a04a" opacity=".12" filter="url(#blur16)"/>';
    }
    o += '<g class="rough" transform="translate(-160 0)">' + fur + '</g>';

    // 楼梯（回大厅）
    o += stairsBlock();
    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('c_panel', hit(120, 196, 236, 232));
    o += hs('c_furnace', hit(480, 262, 330, 398));
    o += hs('c_stairs', hitPoly('1076,140 1280,140 1280,668 1076,668'));
    return o;
  };

  // ============================ 地窖 · 储物角 ============================
  Art._scenes['cellar.storage'] = function (s) {
    var f = s.flags, o = cellarDefs() + cellarBase(), i;
    // 挂链 & 蜘蛛网
    o += '<g stroke="#3a342f" stroke-width="4" fill="none" opacity=".8"><path d="M 700 0 L 700 60"/><ellipse cx="700" cy="72" rx="7" ry="12"/><ellipse cx="700" cy="94" rx="7" ry="12"/></g>' +
      '<g stroke="#b8ad94" stroke-width="1.5" fill="none" opacity=".16"><path d="M 1280 60 L 1216 120 M 1280 82 L 1238 120 M 1280 60 Q 1250 82 1216 120"/></g>';

    // 墙上的旧罐架（装饰）
    o += '<g class="rough"><rect x="90" y="236" width="300" height="16" rx="3" fill="#4a3220" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 116 252 L 116 284 L 144 252 Z M 366 252 L 366 284 L 338 252 Z" fill="#2e1f14" stroke="#120d0a" stroke-width="3"/>';
    var jars = [[126, 66, '#33473c'], [196, 82, '#3b322c'], [268, 58, '#4a3d25']];
    jars.forEach(function (j) {
      var jx = j[0], jh = j[1], jc = j[2], top = 236 - jh;
      o += '<rect x="' + (jx + 4) + '" y="' + (top - 8) + '" width="24" height="10" rx="2" fill="#5a452e" stroke="#120d0a" stroke-width="3"/>' +
        '<rect x="' + jx + '" y="' + top + '" width="32" height="' + jh + '" rx="7" fill="' + jc + '" stroke="#120d0a" stroke-width="3.5"/>' +
        '<path d="M ' + (jx + 5) + ' ' + (top + 10) + ' L ' + (jx + 5) + ' ' + (top + jh - 10) + '" stroke="#ffffff" stroke-width="2.5" opacity=".12" stroke-linecap="round"/>';
    });
    o += '</g>';

    // 木箱（原坐标整体右移 100、下移 4）
    var crate = '<rect x="74" y="478" width="252" height="170" fill="url(#crateG)" stroke="#120d0a" stroke-width="6"/>';
    if (!f.crateOpened) {
      crate = '<rect x="74" y="478" width="252" height="170" fill="url(#crateG)" stroke="#120d0a" stroke-width="6"/>' +
        '<path d="M 74 520 L 326 520 M 74 564 L 326 564 M 74 606 L 326 606" stroke="#1c110b" stroke-width="3" opacity=".8"/>' +
        '<polygon points="74,478 122,478 326,596 326,648" fill="#3f2a1a" stroke="#120d0a" stroke-width="4" opacity=".95"/>' +
        '<polygon points="326,478 278,478 74,596 74,648" fill="#33210f" stroke="#120d0a" stroke-width="4" opacity=".85"/>' +
        '<circle cx="90" cy="494" r="4" fill="#6a6f6a"/><circle cx="310" cy="494" r="4" fill="#6a6f6a"/><circle cx="90" cy="634" r="4" fill="#6a6f6a"/><circle cx="310" cy="634" r="4" fill="#6a6f6a"/>' +
        '<circle cx="200" cy="560" r="5" fill="#6a6f6a"/>';
    } else {
      crate = '<rect x="74" y="478" width="252" height="170" fill="#2a1b11" stroke="#120d0a" stroke-width="6"/>' +
        '<polygon points="90,490 300,490 292,632 96,632" fill="#070504"/>' +
        '<polygon points="74,478 142,478 106,588 74,598" fill="url(#crateG)" stroke="#120d0a" stroke-width="5"/>' +
        '<polygon points="214,560 330,592 342,646 226,636" fill="#4a3220" stroke="#120d0a" stroke-width="4"/>' +
        '<circle cx="150" cy="606" r="5" fill="#17181b"/><circle cx="252" cy="576" r="4" fill="#17181b"/>';
    }
    o += '<g class="rough" transform="translate(100 4)">' + crate + '</g>';

    // 水洼
    o += '<ellipse cx="660" cy="678" rx="112" ry="28" fill="url(#puddleG)" stroke="#06090a" stroke-width="3"/>' +
      '<path d="M 606 674 L 654 674 M 668 688 L 722 688" stroke="#3f6670" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>';

    // 酒桶（右）
    var barrel = function (bx, by, bw, bh) {
      return '<g><rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="' + (bw / 2) + '" fill="#4a3220" stroke="#120d0a" stroke-width="5"/>' +
        '<path d="M ' + bx + ' ' + (by + bh * 0.22) + ' L ' + (bx + bw) + ' ' + (by + bh * 0.22) + ' M ' + bx + ' ' + (by + bh * 0.78) + ' L ' + (bx + bw) + ' ' + (by + bh * 0.78) + '" stroke="#1f140d" stroke-width="7"/>' +
        '<path d="M ' + (bx + bw * 0.3) + ' ' + (by + 18) + ' L ' + (bx + bw * 0.3) + ' ' + (by + bh - 18) + ' M ' + (bx + bw * 0.62) + ' ' + (by + 12) + ' L ' + (bx + bw * 0.62) + ' ' + (by + bh - 12) + '" stroke="#2c1c11" stroke-width="2.5" opacity=".7"/>' +
        '<rect x="' + (bx + bw * 0.2) + '" y="' + (by + bh * 0.45) + '" width="' + (bw * 0.6) + '" height="' + (bh * 0.12) + '" rx="2" fill="#d9c59c" opacity=".75"/>' +
        '<path d="M ' + (bx + bw * 0.28) + ' ' + (by + bh * 0.51) + ' L ' + (bx + bw * 0.72) + ' ' + (by + bh * 0.51) + '" stroke="#5a4630" stroke-width="2"/></g>';
    };
    o += '<g class="rough">' + barrel(880, 452, 118, 200) + barrel(988, 506, 92, 146) + '</g>';
    if (s.feathers.indexOf('cellar') === -1) o += H.feather(902, 448, -34, 0.8);

    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('c_crate', hit(158, 462, 284, 198));
    o += hs('c_barrels', hit(866, 438, 232, 230));
    if (s.feathers.indexOf('cellar') === -1) o += hs('feather_cellar', hit(866, 396, 96, 72));
    o += hs('c_puddle', hitEllipse(660, 680, 124, 40));
    return o;
  };

  // ============================ 组装入口 ============================
  Art.scene = function (viewKey, state) {
    var fn = Art._scenes[viewKey];
    if (!fn) return '';
    return '<svg class="scene-svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
      H.defs('') + fn(state) + H.grain() + '</svg>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
