/* 多视角美术 2/3：厨房（水槽 / 灶台）、7号房（床铺 / 衣柜与窗） */
(function (root) {
  'use strict';
  var Art = root.Art = root.Art || {};
  var H = Art._, P = Art.P, hs = H.hs, hit = H.hit, hitPoly = H.hitPoly;
  Art._scenes = Art._scenes || {};

  // ============================ 厨房公共底图 ============================
  function kitchenDefs() {
    return '<defs>' +
      '<linearGradient id="kWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2724"/><stop offset=".4" stop-color="#2f3c38"/><stop offset="1" stop-color="#232c29"/></linearGradient>' +
      '<linearGradient id="kFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a231d"/><stop offset="1" stop-color="#120f0c"/></linearGradient>' +
      '<linearGradient id="stoveG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#332f2b"/><stop offset="1" stop-color="#161412"/></linearGradient>' +
      '<linearGradient id="potG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38332e"/><stop offset="1" stop-color="#12100e"/></linearGradient>' +
      '<linearGradient id="kwinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07101a"/><stop offset=".65" stop-color="#12242c"/><stop offset="1" stop-color="#0b171c"/></linearGradient>' +
      '</defs>';
  }
  function kitchenBase() {
    var o = '', i, row, col;
    o += '<rect width="1280" height="720" fill="url(#kWall)"/>';
    var rnd = H.rng(41);
    for (row = 0; row < 11; row++) {
      for (col = 0; col < 21; col++) {
        var tx = col * 64 - (row % 2 ? 20 : 0) - 8, ty = 42 + row * 52;
        var stain = rnd();
        if (stain > 0.86) o += '<rect x="' + tx + '" y="' + ty + '" width="60" height="48" rx="3" fill="#3a4943" opacity=".55"/>';
        else if (stain > 0.74) o += '<rect x="' + tx + '" y="' + ty + '" width="60" height="48" rx="3" fill="#243230" opacity=".6"/>';
        o += '<rect x="' + tx + '" y="' + ty + '" width="60" height="48" rx="3" fill="none" stroke="#4a5a54" stroke-width="1.6" opacity=".32"/>';
      }
    }
    o += '<rect x="0" y="612" width="1280" height="108" fill="url(#kFloor)"/>' +
      '<path d="M 0 612 L 1280 612" stroke="#0c0907" stroke-width="4"/>';
    for (i = 0; i < 16; i++) {
      var fx = i * 84 - 10;
      o += '<polygon points="' + fx + ',612 ' + (fx + 84) + ',612 ' + (fx + 96) + ',720 ' + (fx - 20) + ',720" fill="' + (i % 2 ? '#2b241d' : '#1f1914') + '" stroke="#0f0c09" stroke-width="2" opacity=".8"/>';
    }
    o += '<rect x="0" y="0" width="1280" height="44" fill="#1a110b" stroke="#0c0806" stroke-width="4"/>' +
      '<path d="M 0 22 L 1280 22" stroke="#0f0a07" stroke-width="2" opacity=".7"/>';
    return o;
  }

  // ============================ 厨房 · 水槽侧 ============================
  Art._scenes['kitchen.west'] = function (s) {
    var f = s.flags, o = kitchenDefs() + kitchenBase(), i;
    // 罐子架
    o += '<g class="rough"><rect x="64" y="250" width="500" height="20" rx="4" fill="#4a3220" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 96 270 L 96 308 L 136 270 Z M 532 270 L 532 308 L 492 270 Z" fill="#2e1f14" stroke="#120d0a" stroke-width="3"/>';
    var jars = [[92, 92, '#33473c'], [168, 108, '#3b322c'], [244, 84, '#4a3d25'], [320, 110, '#2c3f45'], [396, 90, '#46352b'], [472, 100, '#374434']];
    jars.forEach(function (j) {
      var jx = j[0], jh = j[1], jc = j[2], top = 250 - jh;
      o += '<rect x="' + (jx + 6) + '" y="' + (top - 10) + '" width="30" height="12" rx="2" fill="#5a452e" stroke="#120d0a" stroke-width="3"/>' +
        '<rect x="' + jx + '" y="' + top + '" width="42" height="' + jh + '" rx="9" fill="' + jc + '" stroke="#120d0a" stroke-width="3.5"/>' +
        '<path d="M ' + (jx + 7) + ' ' + (top + 12) + ' L ' + (jx + 7) + ' ' + (top + jh - 12) + '" stroke="#ffffff" stroke-width="3" opacity=".14" stroke-linecap="round"/>' +
        '<rect x="' + (jx + 12) + '" y="' + (top + jh * 0.44) + '" width="18" height="14" rx="2" fill="#d9c59c" opacity=".85"/>' +
        '<path d="M ' + (jx + 15) + ' ' + (top + jh * 0.44 + 7) + ' L ' + (jx + 27) + ' ' + (top + jh * 0.44 + 7) + '" stroke="#5a4630" stroke-width="1.8"/>';
    });
    if (s.feathers.indexOf('kitchen') === -1) o += H.feather(548, 236, -58, 0.8);
    o += '</g>';

    // 菜谱板（单张纸 + 图钉）
    o += '<g class="rough2" transform="rotate(-2 770 340)">' +
      '<rect x="660" y="248" width="220" height="184" rx="3" fill="#d9c59c" stroke="#120d0a" stroke-width="4"/>' +
      '<circle cx="688" cy="268" r="4" fill="#3a2a1c"/><circle cx="852" cy="268" r="4" fill="#3a2a1c"/>' +
      '<text x="770" y="302" text-anchor="middle" font-size="26" letter-spacing="4" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#4a3520">黑水鱼汤</text>' +
      '<path d="M 720 314 L 820 314" stroke="#6b5a40" stroke-width="1.8" opacity=".7"/>' +
      '<path d="M 698 336 L 844 336 M 698 354 L 820 354 M 698 372 L 834 372" stroke="#6b5a40" stroke-width="2.2"/>' +
      '<path d="M 706 402 Q 734 384 764 402 Q 734 420 706 402 Z M 764 402 L 782 391 L 782 413 Z" fill="none" stroke="#5a4630" stroke-width="3"/>' +
      '<circle cx="726" cy="395" r="2.6" fill="none" stroke="#5a4630" stroke-width="2"/>' +
      '</g>';

    // 刀架
    o += '<g class="rough"><rect x="916" y="300" width="268" height="18" rx="4" fill="#231710" stroke="#120d0a" stroke-width="4"/>';
    var kx = [962, 1062];
    kx.forEach(function (x) {
      o += '<path d="M ' + x + ' 308 L ' + (x + 11) + ' 308 L ' + (x + 3) + ' 372 L ' + (x - 11) + ' 354 Z" fill="#a9b4b6" stroke="#120d0a" stroke-width="3"/><rect x="' + (x - 6) + '" y="372" width="16" height="26" rx="3" fill="#4a2f1c" stroke="#120d0a" stroke-width="3"/>';
    });
    if (!f.knifeTaken) {
      var x = 1158;
      o += '<path d="M ' + x + ' 308 L ' + (x + 11) + ' 308 L ' + (x + 3) + ' 372 L ' + (x - 11) + ' 354 Z" fill="#b7c2c4" stroke="#120d0a" stroke-width="3"/><rect x="' + (x - 6) + '" y="372" width="16" height="26" rx="3" fill="#4a2f1c" stroke="#120d0a" stroke-width="3"/>';
    }
    o += '</g>';

    // 水槽（上移 46px，让桶露在物品栏上方）
    o += '<g class="rough" transform="translate(0 -46)">' +
      '<rect x="920" y="486" width="280" height="16" rx="3" fill="#2c3532" stroke="#120d0a" stroke-width="4"/>' +
      '<polygon points="908,502 1200,494 1220,556 930,568" fill="#3a4541" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="938,512 1182,506 1196,542 952,550" fill="#1a2321"/>' +
      '<path d="M 1012 494 L 1012 458 Q 1012 436 1036 436 Q 1060 436 1060 458 L 1060 470" fill="none" stroke="#6a6f66" stroke-width="11" stroke-linecap="round"/>' +
      '<rect x="920" y="570" width="280" height="124" fill="#100c09" stroke="#120d0a" stroke-width="5"/>';
    if (!f.bucketTaken) {
      o += '<polygon points="1008,598 1112,598 1096,670 1026,670" fill="#4a3f34" stroke="#120d0a" stroke-width="4"/>' +
        '<path d="M 1006 600 Q 1060 572 1114 600" fill="none" stroke="#120d0a" stroke-width="4"/>' +
        '<ellipse cx="1060" cy="598" rx="52" ry="8" fill="#2c3438" stroke="#120d0a" stroke-width="3.5"/>' +
        '<circle cx="1060" cy="634" r="9" fill="none" stroke="#241c15" stroke-width="3"/>';
    }
    o += '</g>';

    // 长凳（装饰）
    o += '<g class="rough"><rect x="300" y="600" width="170" height="16" rx="3" fill="#4a3220" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="314" y="616" width="14" height="46" fill="#33200f" stroke="#120d0a" stroke-width="3.5"/>' +
      '<rect x="442" y="616" width="14" height="46" fill="#33200f" stroke="#120d0a" stroke-width="3.5"/></g>';

    o += '<circle cx="1060" cy="600" r="150" fill="#06120f" opacity=".25" filter="url(#blur16)" pointer-events="none"/>';
    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('k_shelf', hit(58, 150, 512, 122));
    if (s.feathers.indexOf('kitchen') === -1) o += hs('feather_kitchen', hit(530, 176, 70, 78));
    o += hs('k_recipe', hit(648, 232, 248, 214));
    o += hs('k_knife', hit(906, 272, 288, 136));
    o += hs('k_bucket', hit(916, 520, 288, 132));
    return o;
  };

  // ============================ 厨房 · 灶台侧 ============================
  Art._scenes['kitchen.east'] = function (s) {
    var pot = s.pot, heatedP = pot.heated, o = kitchenDefs() + kitchenBase(), i;

    // 窗
    o += '<g class="rough"><rect x="170" y="120" width="290" height="260" fill="url(#kwinG)" stroke="#120d0a" stroke-width="7"/>' +
      '<circle cx="398" cy="192" r="22" fill="#d8cfa6"/><circle cx="405" cy="185" r="5" fill="#bcb188" opacity=".7"/>' +
      '<rect x="170" y="274" width="290" height="106" fill="#0a1a20" opacity=".9"/>' +
      '<path d="M 366 288 L 432 288 M 380 304 L 418 304 M 390 320 L 408 320" stroke="#c9c69b" stroke-width="3" opacity=".4" stroke-linecap="round"/>' +
      '<path d="M 315 120 L 315 380 M 170 250 L 460 250" stroke="#120d0a" stroke-width="9"/>' +
      '<rect x="158" y="380" width="314" height="18" rx="3" fill="#4a3220" stroke="#120d0a" stroke-width="4"/></g>' +
      '<path d="M 172 122 Q 192 200 182 290 Q 178 330 194 380 L 170 380 L 170 122 Z" fill="#3f3a2a" opacity=".85"/>' +
      '<path d="M 458 122 Q 438 200 448 290 Q 452 330 436 380 L 460 380 L 460 122 Z" fill="#38331f" opacity=".85"/>';

    // 挂钩上的湖鱼
    o += '<line x1="560" y1="44" x2="560" y2="146" stroke="#6b5537" stroke-width="4"/>' +
      '<path d="M 560 146 Q 574 162 560 172 Q 546 162 560 146 Z" fill="none" stroke="#8a744a" stroke-width="4.5"/>';
    if (!s.flags.fishTaken) {
      o += '<g class="rough2">' +
        '<path d="M 560 170 C 598 192 598 242 560 270 C 522 242 522 192 560 170 Z" fill="#8fa3a0" stroke="#120d0a" stroke-width="4.5"/>' +
        '<path d="M 560 270 L 536 292 L 556 278 L 566 294 L 580 278 L 584 292 Z" fill="#7b918e" stroke="#120d0a" stroke-width="3.5"/>' +
        '<path d="M 545 200 Q 535 222 545 246" stroke="#566b69" stroke-width="3" fill="none"/>' +
        '<circle cx="541" cy="200" r="7.5" fill="#e9e2d0" stroke="#120d0a" stroke-width="2.5"/><circle cx="540" cy="200" r="3.2" fill="#120d0a"/>' +
        '<path d="M 570 222 Q 588 238 572 254" stroke="#6f8784" stroke-width="2.5" fill="none"/></g>';
    }

    // 桌子（正常餐桌高度：桌面约 y≈440-500，桌腿落地）
    o += '<g class="rough"><polygon points="90,452 548,438 600,478 70,498" fill="#5a3d26" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="70,498 600,478 600,498 70,520" fill="#33200f" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="94" y="520" width="22" height="126" fill="#33200f" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="552" y="498" width="22" height="148" fill="#33200f" stroke="#120d0a" stroke-width="4"/>' +
      '<polygon points="196,450 344,442 360,474 186,484" fill="#7a5a38" stroke="#120d0a" stroke-width="3.5"/>' +
      '<path d="M 220 468 Q 248 454 282 468 Q 248 482 220 468 Z M 282 468 L 302 458 L 302 478 Z" fill="none" stroke="#4a3520" stroke-width="2.5"/></g>';

    // 炉子 + 锅（原坐标整体左移 60）
    var stove = '<rect x="924" y="112" width="40" height="216" fill="#262220" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="916" y="248" width="56" height="12" rx="3" fill="#35302c" stroke="#120d0a" stroke-width="3"/><rect x="916" y="150" width="56" height="12" rx="3" fill="#35302c" stroke="#120d0a" stroke-width="3"/>' +
      '<rect x="806" y="336" width="318" height="312" rx="14" fill="url(#stoveG)" stroke="#120d0a" stroke-width="6"/>' +
      '<rect x="790" y="324" width="350" height="24" rx="6" fill="#3a3531" stroke="#120d0a" stroke-width="5"/>' +
      '<circle cx="822" cy="352" r="4" fill="#5c554d"/><circle cx="1110" cy="352" r="4" fill="#5c554d"/><circle cx="820" cy="630" r="4" fill="#5c554d"/><circle cx="1112" cy="630" r="4" fill="#5c554d"/>' +
      '<ellipse cx="1080" cy="400" rx="26" ry="12" fill="#6b3f26" opacity=".3"/><ellipse cx="840" cy="592" rx="18" ry="9" fill="#6b3f26" opacity=".28"/>' +
      '<rect x="884" y="452" width="152" height="122" rx="6" fill="#0c0908" stroke="#443c35" stroke-width="5"/>';
    if (heatedP) {
      stove += '<rect x="888" y="456" width="144" height="114" rx="4" fill="url(#fireG)" opacity=".92"/>' +
        '<g class="flicker"><path d="M 910 566 Q 900 520 924 496 Q 930 528 942 540 Q 944 500 966 478 Q 968 520 984 538 Q 992 512 1006 502 Q 1012 540 1006 566 Z" fill="#ffca5e" opacity=".85"/></g>' +
        '<g class="flicker" style="animation-delay:.25s"><path d="M 930 566 Q 926 536 944 516 Q 950 544 962 546 Q 966 520 978 512 Q 986 544 990 566 Z" fill="#fff0a8" opacity=".8"/></g>';
    }
    for (i = 0; i < 6; i++) stove += '<line x1="' + (904 + i * 23) + '" y1="456" x2="' + (904 + i * 23) + '" y2="568" stroke="#3a332d" stroke-width="6"/>';
    stove += '<rect x="884" y="596" width="152" height="32" rx="4" fill="#211d1a" stroke="#120d0a" stroke-width="4"/><rect x="940" y="608" width="40" height="7" rx="3" fill="#4a423a"/>' +
      '<rect x="1042" y="498" width="12" height="34" rx="4" fill="#54493f" stroke="#120d0a" stroke-width="3"/>';

    // 锅
    var soupFill = '#241b14';
    if (pot.water) soupFill = pot.mushroom ? '#0b0f0f' : '#1d3439';
    if (pot.fish && pot.water && !pot.mushroom) soupFill = '#22383c';
    if (heatedP) stove += '<ellipse cx="966" cy="330" rx="70" ry="14" fill="#f5b455" opacity=".35" filter="url(#blur6)"/>';
    stove += '<g class="rough2">' +
      '<path d="M 878 268 L 1052 268 Q 1048 324 1006 328 L 926 328 Q 884 324 878 268 Z" fill="url(#potG)" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 870 282 Q 852 284 856 300 Q 862 310 876 304 M 1062 282 Q 1080 284 1076 300 Q 1070 310 1056 304" fill="none" stroke="#120d0a" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="965" cy="268" rx="87" ry="14" fill="#1a1715" stroke="#120d0a" stroke-width="5"/>' +
      '<ellipse cx="965" cy="269" rx="74" ry="9" fill="' + soupFill + '"/>';
    if (pot.fish || pot.mushroom) {
      stove += '<ellipse cx="' + (pot.mushroom ? 950 : 965) + '" cy="268" rx="' + (pot.mushroom ? 58 : 34) + '" ry="5" fill="' + (pot.mushroom ? '#050707' : '#5d7370') + '" opacity=".85"/>';
    }
    if (pot.water && !pot.fish && !pot.mushroom) stove += '<ellipse cx="942" cy="267" rx="18" ry="2.5" fill="#5f8a92" opacity=".5"/>';
    stove += '</g>';
    if (heatedP) {
      stove += '<g fill="none" stroke="#d6ddd6" stroke-width="5" stroke-linecap="round" opacity=".4" filter="url(#blur6)">' +
        '<path d="M 930 248 Q 916 220 936 196 Q 950 178 936 152" class="steam"/>' +
        '<path d="M 968 244 Q 984 216 964 190 Q 950 170 970 142" class="steam" style="animation-delay:1.2s"/>' +
        '<path d="M 1000 248 Q 990 224 1006 200 Q 1018 184 1004 162" class="steam" style="animation-delay:2.1s"/></g>';
    }
    o += '<g class="rough" transform="translate(-60 0)">' + stove + '</g>';

    // 出口门（回大厅）
    o += '<g class="rough"><rect x="1152" y="252" width="126" height="410" fill="#1d120b" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="1166" y="270" width="100" height="382" fill="#3d2a1a" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 1196 274 L 1196 648 M 1232 274 L 1232 648" stroke="#170f0a" stroke-width="2.5" opacity=".6"/>' +
      '<circle cx="1184" cy="480" r="8" fill="#2c1d12" stroke="#c79a55" stroke-width="4"/>' +
      '<rect x="1172" y="204" width="88" height="40" rx="4" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="1216" y="233" text-anchor="middle" font-size="22" letter-spacing="6" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d1a85e">大厅</text></g>';

    // 灶台暖光 & 压暗
    o += '<circle cx="900" cy="430" r="220" fill="#f2a04a" opacity="' + (heatedP ? '.10' : '.05') + '" filter="url(#blur16)" pointer-events="none"/>';
    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('k_window', hit(156, 112, 320, 292));
    o += hs('k_fish', hit(516, 146, 92, 158));
    o += hs('k_pot', hit(804, 242, 204, 104));
    o += hs('k_door', hit(1142, 198, 138, 472));
    return o;
  };

  // ============================ 7号房公共底图 ============================
  function r7Defs() {
    return '<defs>' +
      '<linearGradient id="rWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#201b15"/><stop offset=".35" stop-color="#3a3126"/><stop offset="1" stop-color="#2a231b"/></linearGradient>' +
      '<linearGradient id="rFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e1f14"/><stop offset="1" stop-color="#150e09"/></linearGradient>' +
      '<linearGradient id="blanketG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63402a"/><stop offset="1" stop-color="#40261a"/></linearGradient>' +
      '<linearGradient id="mirrorG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#243a42"/><stop offset=".5" stop-color="#111e24"/><stop offset="1" stop-color="#0a1216"/></linearGradient>' +
      '<linearGradient id="wardG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d311c"/><stop offset="1" stop-color="#2c1b0f"/></linearGradient>' +
      '<linearGradient id="rwinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060f18"/><stop offset=".6" stop-color="#10222a"/><stop offset="1" stop-color="#0a161b"/></linearGradient>' +
      '</defs>';
  }
  function r7Base() {
    var o = '', i;
    o += '<rect width="1280" height="720" fill="url(#rWall)"/>';
    for (i = 0; i < 23; i++) {
      o += '<rect x="' + (i * 56 + 10) + '" y="36" width="18" height="580" fill="#ffffff" opacity=".022"/>';
      o += '<line x1="' + (i * 56 + 38) + '" y1="36" x2="' + (i * 56 + 38) + '" y2="612" stroke="#000" stroke-width="1.5" opacity=".14"/>';
    }
    o += '<polygon points="0,0 1280,0 1280,40 0,92" fill="#19110b" stroke="#0c0806" stroke-width="5"/>' +
      '<polygon points="0,92 1280,40 1280,58 0,112" fill="#0f0a07" opacity=".8"/>' +
      '<path d="M 180 74 L 180 120 M 520 56 L 520 104 M 860 40 L 860 86 M 1120 28 L 1120 70" stroke="#120c08" stroke-width="7"/>';
    o += '<rect x="0" y="604" width="1280" height="116" fill="url(#rFloor)"/>' +
      '<path d="M 0 604 L 1280 604" stroke="#0d0906" stroke-width="4"/><path d="M 0 648 L 1280 648 M 0 692 L 1280 692" stroke="#0e0906" stroke-width="2.5" opacity=".7"/>';
    for (i = 0; i < 18; i++) o += '<line x1="' + (i * 76 + (i % 2) * 24) + '" y1="604" x2="' + (i * 78 + 12) + '" y2="720" stroke="#0e0906" stroke-width="2" opacity=".55"/>';
    return o;
  }

  // ============================ 7号房 · 衣柜与窗 ============================
  Art._scenes['room7.wardrobe'] = function (s) {
    var f = s.flags, o = r7Defs() + r7Base(), i;
    // 剥落墙皮（一处）
    o += '<path d="M 566 86 L 600 96 L 592 124 L 560 116 Z" fill="#231d16" opacity=".65"/>';

    // 镜子（墙上梳妆镜：收小并挂在半墙高度）
    o += '<g class="rough">' +
      '<rect x="120" y="200" width="200" height="250" rx="26" fill="#6b4a28" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="133" y="213" width="174" height="224" rx="18" fill="none" stroke="#c29558" stroke-width="2.5" opacity=".55"/>' +
      '<rect x="140" y="220" width="160" height="210" rx="14" fill="url(#mirrorG)" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 160 410 L 246 240 L 264 256 L 178 418 Z" fill="#ffffff" opacity=".05"/>' +
      '<ellipse cx="220" cy="326" rx="32" ry="44" fill="#263a42" opacity=".75"/>' +
      '<path d="M 200 340 Q 220 354 240 340" stroke="#16252b" stroke-width="3.5" fill="none" opacity=".7"/>' +
      '<circle cx="220" cy="188" r="13" fill="#6b4a28" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 196 194 Q 220 170 244 194" stroke="#c29558" stroke-width="3" fill="none" opacity=".6"/>' +
      '</g>';

    // 衣柜（略收窄，与房门、镜子比例协调）
    o += '<g class="rough">' +
      '<rect x="400" y="216" width="360" height="422" fill="url(#wardG)" stroke="#120d0a" stroke-width="6"/>' +
      '<rect x="388" y="202" width="384" height="26" rx="4" fill="#52351f" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="386" y="638" width="388" height="14" rx="3" fill="#2a1a0e" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="422" y="254" width="148" height="356" rx="4" fill="none" stroke="#24160c" stroke-width="4"/>' +
      '<rect x="590" y="254" width="148" height="356" rx="4" fill="none" stroke="#24160c" stroke-width="4"/>' +
      '<path d="M 580 228 L 580 642" stroke="#150d08" stroke-width="4"/>';
    if (f.wardrobeUnlocked) {
      o += '<polygon points="580,228 616,238 618,638 580,640" fill="#090605"/>' +
        '<path d="M 590 262 Q 602 248 616 264" stroke="#6b5537" stroke-width="3.5" fill="none"/>' +
        '<path d="M 588 292 L 602 272 L 610 286 L 618 344 L 592 348 Z" fill="#241a12" stroke="#0c0806" stroke-width="2.5"/>';
    }
    o += '<circle cx="570" cy="452" r="7" fill="#9a7a3a" stroke="#120d0a" stroke-width="2.5"/><circle cx="590" cy="452" r="7" fill="#9a7a3a" stroke="#120d0a" stroke-width="2.5"/>';
    if (!f.wardrobeUnlocked) {
      o += '<path d="M 562 428 Q 562 402 580 402 Q 598 402 598 428" fill="none" stroke="#b09356" stroke-width="8"/>' +
        '<rect x="548" y="426" width="64" height="56" rx="6" fill="#9a7a3a" stroke="#120d0a" stroke-width="4"/>' +
        '<circle cx="564" cy="445" r="6" fill="#1e160c" stroke="#3a2a14" stroke-width="2"/><circle cx="580" cy="445" r="6" fill="#1e160c" stroke="#3a2a14" stroke-width="2"/><circle cx="596" cy="445" r="6" fill="#1e160c" stroke="#3a2a14" stroke-width="2"/>' +
        '<rect x="557" y="460" width="46" height="16" rx="2" fill="#c9a45c"/><text x="580" y="473" text-anchor="middle" font-size="13" font-weight="bold" font-family="serif" fill="#2a1c0c">691</text>';
    }
    o += '</g>';

    // 窗 + 窗帘（右上）
    o += '<g class="rough">' +
      '<rect x="958" y="104" width="226" height="216" fill="url(#rwinG)" stroke="#120d0a" stroke-width="6"/>' +
      '<circle cx="1136" cy="156" r="18" fill="#d8cfa6"/><circle cx="1143" cy="150" r="5" fill="#bcb188" opacity=".7"/>' +
      '<rect x="958" y="226" width="226" height="94" fill="#0a1a20" opacity=".9"/>' +
      '<path d="M 1112 240 L 1164 240 M 1122 256 L 1152 256" stroke="#c9c69b" stroke-width="3" opacity=".35" stroke-linecap="round"/>' +
      '<path d="M 1071 104 L 1071 320 M 958 214 L 1184 214" stroke="#120d0a" stroke-width="7"/>' +
      '<rect x="948" y="316" width="246" height="15" rx="2" fill="#4a3220" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 940 92 L 1000 100 Q 984 190 992 260 Q 996 296 984 330 L 930 336 Z" fill="#4b3826" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 958 106 Q 950 210 958 322 M 976 106 Q 972 210 976 308" stroke="#2a1e13" stroke-width="2.5" fill="none" opacity=".7"/>' +
      '<path d="M 1194 92 L 1160 100 Q 1174 190 1168 260 Q 1164 296 1172 322 L 1200 326 Z" fill="#42301f" stroke="#120d0a" stroke-width="4"/>' +
      '</g>';
    if (s.feathers.indexOf('room') === -1) o += H.feather(966, 296, 82, 0.72);

    // 房门（下楼：修长比例，落在窗下）
    o += '<g class="rough"><rect x="1020" y="352" width="180" height="312" fill="#1a100a" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="1032" y="364" width="156" height="288" fill="#3a2717" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 1084 366 L 1084 650 M 1136 366 L 1136 650" stroke="#170f0a" stroke-width="2.5" opacity=".6"/>' +
      '<circle cx="1052" cy="516" r="8" fill="#2c1d12" stroke="#c79a55" stroke-width="3.5"/></g>';

    // 蛛网 & 压暗
    o += '<g stroke="#b8ad94" stroke-width="1.5" fill="none" opacity=".18"><path d="M 1280 60 L 1214 122 M 1280 82 L 1236 122 M 1280 60 Q 1248 82 1214 122 M 1280 78 Q 1256 98 1236 122"/></g>';
    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('r_mirror', hit(104, 170, 232, 296));
    o += hs('r_wardrobe', hit(384, 196, 392, 462));
    o += hs('r_window', hit(946, 98, 250, 236));
    if (s.feathers.indexOf('room') === -1) o += hs('feather_room', hit(944, 262, 78, 90));
    o += hs('r_door', hit(1012, 346, 196, 322));
    return o;
  };

  // ============================ 7号房 · 床铺 ============================
  Art._scenes['room7.bed'] = function (s) {
    var f = s.flags, o = r7Defs() + r7Base(), i;
    // 剥落墙皮（一处）
    o += '<path d="M 566 86 L 600 96 L 592 124 L 560 116 Z" fill="#231d16" opacity=".65"/>';

    // 地毯
    o += '<ellipse cx="520" cy="686" rx="250" ry="32" fill="#4a1f18" stroke="#22100c" stroke-width="4"/>' +
      '<ellipse cx="520" cy="686" rx="194" ry="23" fill="none" stroke="#7a3a2a" stroke-width="3" opacity=".7"/>' +
      '<ellipse cx="520" cy="686" rx="126" ry="14" fill="none" stroke="#7a3a2a" stroke-width="2.5" opacity=".6"/>';

    // 床与床头柜（整组上移 46px，避开底部物品栏的遮挡带）
    o += '<g transform="translate(0 -46)">';
    // 床
    o += '<g class="rough">' +
      '<rect x="100" y="330" width="58" height="322" rx="8" fill="#3a2617" stroke="#120d0a" stroke-width="5"/>' +
      '<circle cx="129" cy="322" r="20" fill="#3a2617" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="780" y="440" width="42" height="182" rx="6" fill="#3a2617" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="130" y="570" width="692" height="80" rx="4" fill="#2c1c11" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 168 524 C 168 462 220 442 300 438 L 740 432 C 786 432 812 458 816 496 L 820 580 L 168 582 Z" fill="url(#blanketG)" stroke="#120d0a" stroke-width="5"/>' +
      // 被面压线 + 一块补丁
      '<path d="M 182 512 L 816 504 M 182 554 L 818 548" stroke="#2c1a10" stroke-width="2.5" opacity=".5"/>' +
      '<rect x="270" y="524" width="112" height="32" fill="none" stroke="#2c1a10" stroke-width="2.5" stroke-dasharray="6 4" opacity=".6"/>' +
      // 被子下的鼓起
      '<path d="M 470 438 C 480 400 540 394 570 416 C 600 398 640 410 648 438 Z" fill="#5c3a26" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 512 422 Q 536 404 558 420 M 582 418 Q 606 408 626 426" stroke="#3a2418" stroke-width="2.5" fill="none" opacity=".8"/>' +
      '</g>';
    // 枕头
    o += '<g class="rough2" transform="rotate(-5 282 470)"><rect x="172" y="432" width="220" height="78" rx="34" fill="#cfc2a4" stroke="#120d0a" stroke-width="4.5"/>' +
      '<path d="M 198 454 Q 236 466 272 454 M 216 484 Q 256 492 306 480" stroke="#a5977c" stroke-width="2.5" fill="none"/>' +
      '<path d="M 182 444 L 192 448 M 380 476 L 390 480" stroke="#8a7c62" stroke-width="2.5"/></g>';
    // 床底
    o += '<path d="M 150 640 L 836 632 L 824 668 L 166 672 Z" fill="#0b0806" opacity=".92"/>';
    if (!f.underbedTaken) {
      o += '<g><rect x="740" y="622" width="13" height="28" rx="4" fill="#d6ccb4" stroke="#120d0a" stroke-width="2.5"/>' +
        '<path d="M 706 632 Q 746 578 786 632 Q 746 650 706 632 Z" fill="#232a33" stroke="#0a0c0f" stroke-width="3"/>' +
        '<circle cx="727" cy="621" r="3.4" fill="#7d8b9c"/><circle cx="748" cy="607" r="3" fill="#7d8b9c"/><circle cx="763" cy="622" r="3.6" fill="#7d8b9c"/><circle cx="739" cy="634" r="2.4" fill="#5f6c7c"/></g>';
    }
    o += '<path d="M 180 660 Q 194 646 208 660 Q 222 648 236 660" stroke="#241c16" stroke-width="3" fill="none" opacity=".8"/>';

    // 床头柜 + 蜡烛 + 日记
    o += '<g class="rough"><rect x="884" y="556" width="162" height="104" fill="#352417" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="874" y="544" width="182" height="18" rx="3" fill="#46301f" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="902" y="590" width="126" height="32" rx="3" fill="#2a1b11" stroke="#120d0a" stroke-width="3"/><circle cx="965" cy="606" r="4.5" fill="#8a6a3a"/>' +
      '<ellipse cx="916" cy="544" rx="16" ry="4" fill="#2e2620" stroke="#120d0a" stroke-width="2"/><rect x="912" y="522" width="8" height="22" fill="#3a312a" rx="2"/>' +
      '<rect x="906" y="492" width="18" height="32" rx="3" fill="#d8ccb0" stroke="#120d0a" stroke-width="2.5"/>' +
      '<circle cx="916" cy="480" r="64" fill="#f5b455" opacity=".16" filter="url(#blur16)"/>' +
      '<ellipse cx="916" cy="481" rx="6" ry="11" fill="#ffd978" class="flicker"/><ellipse cx="916" cy="484" rx="3" ry="6" fill="#fff5cc"/>' +
      '<g transform="rotate(6 1004 538)"><rect x="976" y="520" width="56" height="36" rx="3" fill="#6a2a22" stroke="#120d0a" stroke-width="3.5"/><rect x="984" y="525" width="46" height="26" fill="#d9c59c" opacity=".25"/><path d="M 1004 520 L 1004 556" stroke="#120d0a" stroke-width="2.5"/><path d="M 1010 554 L 1018 568 L 1006 563 Z" fill="#b23a2a"/></g></g>';
    o += '</g>';

    // 墙面裂纹 & 压暗
    o += '<path d="M 320 190 L 354 212 M 760 150 L 788 176 M 1080 300 L 1112 326" stroke="#150e0a" stroke-width="2.5" fill="none" opacity=".5"/>';
    o += '<rect width="1280" height="720" fill="url(#vig)" opacity=".5" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('r_pillow', hit(160, 368, 248, 102));
    o += hs('r_bed', hit(450, 346, 214, 66));
    o += hs('r_underbed', hit(698, 540, 148, 94));
    o += hs('r_diary', hit(962, 458, 92, 68));
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
