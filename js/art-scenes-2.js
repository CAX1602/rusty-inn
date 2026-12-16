/* 场景三：厨房 kitchen ｜ 场景四：7号房 room7 */
(function (root) {
  'use strict';
  var Art = root.Art = root.Art || {};
  var H = Art._, P = Art.P, hs = H.hs, hit = H.hit, hitPoly = H.hitPoly;
  Art._scenes = Art._scenes || {};

  // ============================ 厨房 ============================
  Art._scenes.kitchen = function (s) {
    var f = s.flags, pot = s.pot, o = '', i;
    o += '<defs>' +
      '<linearGradient id="kWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2724"/><stop offset=".4" stop-color="#2f3c38"/><stop offset="1" stop-color="#232c29"/></linearGradient>' +
      '<linearGradient id="kFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a231d"/><stop offset="1" stop-color="#120f0c"/></linearGradient>' +
      '<linearGradient id="stoveG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#332f2b"/><stop offset="1" stop-color="#161412"/></linearGradient>' +
      '<linearGradient id="potG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38332e"/><stop offset="1" stop-color="#12100e"/></linearGradient>' +
      '<linearGradient id="kwinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07101a"/><stop offset=".65" stop-color="#12242c"/><stop offset="1" stop-color="#0b171c"/></linearGradient>' +
      '</defs>';

    // 墙 + 瓷砖
    o += '<rect width="1280" height="720" fill="url(#kWall)"/>';
    var rnd = H.rng(41);
    for (var row = 0; row < 11; row++) {
      for (var col = 0; col < 21; col++) {
        var tx = col * 64 - (row % 2 ? 20 : 0) - 8, ty = 42 + row * 52;
        var stain = rnd();
        if (stain > 0.86) o += '<rect x="' + tx + '" y="' + ty + '" width="60" height="48" rx="3" fill="#3a4943" opacity=".55"/>';
        else if (stain > 0.74) o += '<rect x="' + tx + '" y="' + ty + '" width="60" height="48" rx="3" fill="#243230" opacity=".6"/>';
        o += '<rect x="' + tx + '" y="' + ty + '" width="60" height="48" rx="3" fill="none" stroke="#4a5a54" stroke-width="1.6" opacity=".32"/>';
      }
    }
    // 地板
    o += '<rect x="0" y="612" width="1280" height="108" fill="url(#kFloor)"/>' +
      '<path d="M 0 612 L 1280 612" stroke="#0c0907" stroke-width="4"/>';
    for (i = 0; i < 16; i++) {
      var fx = i * 84 - 10;
      o += '<polygon points="' + fx + ',612 ' + (fx + 84) + ',612 ' + (fx + 96) + ',720 ' + (fx - 20) + ',720" fill="' + (i % 2 ? '#2b241d' : '#1f1914') + '" stroke="#0f0c09" stroke-width="2" opacity=".8"/>';
    }
    // 天花梁
    o += '<rect x="0" y="0" width="1280" height="44" fill="#1a110b" stroke="#0c0806" stroke-width="4"/>' +
      '<path d="M 0 22 L 1280 22" stroke="#0f0a07" stroke-width="2" opacity=".7"/>';

    // 窗
    o += '<g class="rough"><rect x="428" y="108" width="214" height="224" fill="url(#kwinG)" stroke="#120d0a" stroke-width="7"/>' +
      '<circle cx="590" cy="172" r="20" fill="#d8cfa6"/><circle cx="596" cy="166" r="5" fill="#bcb188" opacity=".7"/>' +
      '<rect x="428" y="258" width="214" height="74" fill="#0a1a20" opacity=".9"/>' +
      '<path d="M 560 268 L 620 268 M 574 282 L 606 282 M 584 296 L 596 296" stroke="#c9c69b" stroke-width="3" opacity=".4" stroke-linecap="round"/>' +
      '<path d="M 535 108 L 535 332 M 428 218 L 642 218" stroke="#120d0a" stroke-width="8"/>' +
      '<rect x="418" y="330" width="234" height="16" rx="2" fill="#4a3220" stroke="#120d0a" stroke-width="4"/></g>' +
      '<path d="M 430 110 Q 444 180 436 250 Q 432 290 446 330 L 428 330 L 428 110 Z" fill="#3f3a2a" opacity=".85"/>' +
      '<path d="M 642 110 Q 628 180 636 250 Q 640 290 626 330 L 642 330 L 642 110 Z" fill="#38331f" opacity=".85"/>';

    // 菜谱板
    o += '<g class="rough2" transform="rotate(-1.5 160 366)">' +
      '<rect x="60" y="304" width="118" height="126" fill="#cdb88e" stroke="#120d0a" stroke-width="3.5"/>' +
      '<rect x="128" y="296" width="122" height="132" fill="#d9c59c" stroke="#120d0a" stroke-width="3.5"/>' +
      '<circle cx="86" cy="314" r="3.5" fill="#3a2a1c"/><circle cx="236" cy="306" r="3.5" fill="#3a2a1c"/>' +
      '<text x="190" y="326" text-anchor="middle" font-size="16" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#4a3520">黑水鱼汤</text>' +
      '<path d="M 142 338 L 238 338 M 142 350 L 224 350 M 142 362 L 234 362" stroke="#6b5a40" stroke-width="2"/>' +
      '<path d="M 142 382 Q 162 370 184 382 Q 162 394 142 382 Z M 184 382 L 198 374 L 198 390 Z" fill="none" stroke="#5a4630" stroke-width="2.5"/>' +
      '<path d="M 206 384 Q 218 376 232 384 Q 218 396 206 384 Z" fill="none" stroke="#5a4630" stroke-width="2.5"/>' +
      '<path d="M 76 334 L 162 334 M 76 348 L 150 348 M 76 362 L 158 362 M 76 376 L 140 376 M 76 390 L 154 390" stroke="#6b5a40" stroke-width="2" opacity=".8"/>' +
      '</g>';

    // 挂钩上的鱼
    o += '<line x1="720" y1="44" x2="720" y2="170" stroke="#6b5537" stroke-width="3.5"/>';
    if (!f.fishTaken) {
      o += '<g class="rough2"><path d="M 720 170 Q 732 184 720 192 Q 708 184 720 170 Z" fill="none" stroke="#8a744a" stroke-width="4"/>' +
        '<path d="M 720 188 C 752 206 752 250 720 276 C 688 250 688 206 720 188 Z" fill="#8fa3a0" stroke="#120d0a" stroke-width="4"/>' +
        '<path d="M 720 276 L 700 294 L 716 282 L 724 296 L 736 282 L 740 294 Z" fill="#7b918e" stroke="#120d0a" stroke-width="3"/>' +
        '<path d="M 708 214 Q 700 232 708 252" stroke="#566b69" stroke-width="2.5" fill="none"/>' +
        '<circle cx="705" cy="214" r="6" fill="#e9e2d0" stroke="#120d0a" stroke-width="2"/><circle cx="704" cy="214" r="2.6" fill="#120d0a"/>' +
        '<path d="M 726 232 Q 740 244 728 258" stroke="#6f8784" stroke-width="2" fill="none"/></g>';
    } else {
      o += '<path d="M 720 170 Q 732 184 720 192 Q 708 184 720 170 Z" fill="none" stroke="#8a744a" stroke-width="4"/>';
    }

    // 罐子架
    o += '<g class="rough"><rect x="40" y="236" width="332" height="16" rx="3" fill="#4a3220" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 70 252 L 70 286 L 96 252 Z M 340 252 L 340 286 L 314 252 Z" fill="#2e1f14" stroke="#120d0a" stroke-width="3"/>';
    var jars = [[62, 70, '#33473c'], [102, 84, '#3b322c'], [142, 62, '#4a3d25'], [182, 90, '#2c3f45'], [222, 72, '#46352b'], [262, 82, '#374434'], [302, 66, '#3f3a2a']];
    jars.forEach(function (j, k) {
      var jx = j[0], jh = j[1], jc = j[2], top = 236 - jh;
      o += '<rect x="' + (jx + 4) + '" y="' + (top - 8) + '" width="24" height="10" rx="2" fill="#5a452e" stroke="#120d0a" stroke-width="3"/>' +
        '<rect x="' + jx + '" y="' + top + '" width="32" height="' + jh + '" rx="7" fill="' + jc + '" stroke="#120d0a" stroke-width="3.5"/>' +
        '<path d="M ' + (jx + 5) + ' ' + (top + 10) + ' L ' + (jx + 5) + ' ' + (top + jh - 10) + '" stroke="#ffffff" stroke-width="2.5" opacity=".14" stroke-linecap="round"/>' +
        '<rect x="' + (jx + 8) + '" y="' + (top + jh * 0.42) + '" width="16" height="15" rx="1.5" fill="#d9c59c" opacity=".85"/>' +
        '<path d="M ' + (jx + 10) + ' ' + (top + jh * 0.42 + 5) + ' L ' + (jx + 22) + ' ' + (top + jh * 0.42 + 5) + ' M ' + (jx + 10) + ' ' + (top + jh * 0.42 + 10) + ' L ' + (jx + 19) + ' ' + (top + jh * 0.42 + 10) + '" stroke="#5a4630" stroke-width="1.6"/>';
    });
    if (s.feathers.indexOf('kitchen') === -1) o += H.feather(330, 218, -58, 0.68);
    o += '</g>';

    // 刀架
    o += '<g class="rough"><rect x="292" y="332" width="146" height="14" rx="3" fill="#231710" stroke="#120d0a" stroke-width="3"/>' +
      '<path d="M 322 338 L 330 338 L 326 372 L 318 364 Z" fill="#a9b4b6" stroke="#120d0a" stroke-width="2.5"/><rect x="320" y="372" width="12" height="18" rx="2" fill="#4a2f1c" stroke="#120d0a" stroke-width="2.5"/>' +
      '<path d="M 384 338 L 392 338 L 388 380 L 378 366 Z" fill="#a9b4b6" stroke="#120d0a" stroke-width="2.5"/><rect x="382" y="380" width="12" height="18" rx="2" fill="#4a2f1c" stroke="#120d0a" stroke-width="2.5"/>';
    if (!f.knifeTaken) {
      o += '<path d="M 430 340 L 436 340 L 434 370 L 426 358 Z" fill="#b7c2c4" stroke="#120d0a" stroke-width="2.5"/><rect x="428" y="370" width="11" height="17" rx="2" fill="#4a2f1c" stroke="#120d0a" stroke-width="2.5"/>';
    }
    o += '</g>';

    // 水槽
    o += '<g class="rough"><rect x="44" y="520" width="178" height="16" rx="3" fill="#2c3532" stroke="#120d0a" stroke-width="4"/>' +
      '<polygon points="36,536 224,530 240,568 52,578" fill="#3a4541" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="60,542 214,538 224,560 66,566" fill="#1a2321"/>' +
      '<path d="M 112 530 L 112 502 Q 112 486 130 486 Q 148 486 148 502 L 148 512" fill="none" stroke="#6a6f66" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M 148 512 Q 144 524 148 534" stroke="#3f6a6e" stroke-width="3" fill="none" opacity=".55" stroke-dasharray="3 5"/>' +
      '<rect x="48" y="580" width="184" height="78" fill="#100c09" stroke="#120d0a" stroke-width="4"/>';
    if (!f.bucketTaken) {
      o += '<polygon points="100,598 172,598 162,650 110,650" fill="#4a3f34" stroke="#120d0a" stroke-width="3.5"/>' +
        '<path d="M 98 600 Q 136 574 174 600" fill="none" stroke="#120d0a" stroke-width="3.5"/>' +
        '<ellipse cx="136" cy="598" rx="36" ry="6" fill="#2c3438" stroke="#120d0a" stroke-width="3"/>' +
        '<circle cx="136" cy="630" r="7" fill="none" stroke="#241c15" stroke-width="2.5"/>';
    }
    o += '</g>';

    // 桌子
    o += '<g class="rough"><polygon points="246,508 602,500 642,536 230,546" fill="#5a3d26" stroke="#120d0a" stroke-width="5"/>' +
      '<polygon points="230,546 642,536 642,552 230,562" fill="#33200f" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="248" y="558" width="18" height="86" fill="#33200f" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="598" y="548" width="18" height="92" fill="#33200f" stroke="#120d0a" stroke-width="4"/>' +
      '<polygon points="310,510 418,504 430,528 306,534" fill="#7a5a38" stroke="#120d0a" stroke-width="3.5"/>' +
      '<path d="M 330 522 Q 350 512 372 522 Q 350 530 330 522 Z M 372 522 L 386 516 L 386 528 Z" fill="none" stroke="#4a3520" stroke-width="2.5"/>' +
      '<ellipse cx="520" cy="512" rx="34" ry="9" fill="#4a3a28" stroke="#120d0a" stroke-width="3"/><ellipse cx="520" cy="510" rx="24" ry="5" fill="#2a2018"/>' +
      '<path d="M 468 516 L 480 496 M 474 500 L 490 500" stroke="#9a8a6a" stroke-width="3" stroke-linecap="round"/></g>';

    // 炉子
    var heatedP = pot.heated;
    o += '<g class="rough">' +
      '<rect x="924" y="112" width="40" height="216" fill="#262220" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="916" y="248" width="56" height="12" rx="3" fill="#35302c" stroke="#120d0a" stroke-width="3"/><rect x="916" y="150" width="56" height="12" rx="3" fill="#35302c" stroke="#120d0a" stroke-width="3"/>' +
      '<rect x="806" y="336" width="318" height="312" rx="14" fill="url(#stoveG)" stroke="#120d0a" stroke-width="6"/>' +
      '<rect x="790" y="324" width="350" height="24" rx="6" fill="#3a3531" stroke="#120d0a" stroke-width="5"/>' +
      '<circle cx="822" cy="352" r="4" fill="#5c554d"/><circle cx="1110" cy="352" r="4" fill="#5c554d"/><circle cx="820" cy="630" r="4" fill="#5c554d"/><circle cx="1112" cy="630" r="4" fill="#5c554d"/>' +
      '<ellipse cx="1080" cy="400" rx="26" ry="12" fill="#6b3f26" opacity=".3"/><ellipse cx="840" cy="592" rx="18" ry="9" fill="#6b3f26" opacity=".28"/>' +
      '<rect x="884" y="452" width="152" height="122" rx="6" fill="#0c0908" stroke="#443c35" stroke-width="5"/>';
    if (heatedP) {
      o += '<rect x="888" y="456" width="144" height="114" rx="4" fill="url(#fireG)" opacity=".92"/>' +
        '<g class="flicker"><path d="M 910 566 Q 900 520 924 496 Q 930 528 942 540 Q 944 500 966 478 Q 968 520 984 538 Q 992 512 1006 502 Q 1012 540 1006 566 Z" fill="#ffca5e" opacity=".85"/></g>' +
        '<g class="flicker" style="animation-delay:.25s"><path d="M 930 566 Q 926 536 944 516 Q 950 544 962 546 Q 966 520 978 512 Q 986 544 990 566 Z" fill="#fff0a8" opacity=".8"/></g>';
    }
    for (i = 0; i < 6; i++) o += '<line x1="' + (904 + i * 23) + '" y1="456" x2="' + (904 + i * 23) + '" y2="568" stroke="#3a332d" stroke-width="6"/>';
    o += '<rect x="884" y="596" width="152" height="32" rx="4" fill="#211d1a" stroke="#120d0a" stroke-width="4"/><rect x="940" y="608" width="40" height="7" rx="3" fill="#4a423a"/>' +
      '<rect x="1042" y="498" width="12" height="34" rx="4" fill="#54493f" stroke="#120d0a" stroke-width="3"/>' +
      '</g>';

    // 锅
    var soupFill = '#241b14';
    if (pot.water) soupFill = pot.mushroom ? '#0b0f0f' : '#1d3439';
    if (pot.fish && pot.water && !pot.mushroom) soupFill = '#22383c';
    if (heatedP) o += '<ellipse cx="966" cy="330" rx="70" ry="14" fill="#f5b455" opacity=".35" filter="url(#blur6)"/>';
    o += '<g class="rough2">' +
      '<path d="M 878 268 L 1052 268 Q 1048 324 1006 328 L 926 328 Q 884 324 878 268 Z" fill="url(#potG)" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 870 282 Q 852 284 856 300 Q 862 310 876 304 M 1062 282 Q 1080 284 1076 300 Q 1070 310 1056 304" fill="none" stroke="#120d0a" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="965" cy="268" rx="87" ry="14" fill="#1a1715" stroke="#120d0a" stroke-width="5"/>' +
      '<ellipse cx="965" cy="269" rx="74" ry="9" fill="' + soupFill + '"/>';
    if (pot.fish || pot.mushroom) {
      o += '<ellipse cx="' + (pot.mushroom ? 950 : 965) + '" cy="268" rx="' + (pot.mushroom ? 58 : 34) + '" ry="5" fill="' + (pot.mushroom ? '#050707' : '#5d7370') + '" opacity=".85"/>';
    }
    if (pot.water && !pot.fish && !pot.mushroom) o += '<ellipse cx="942" cy="267" rx="18" ry="2.5" fill="#5f8a92" opacity=".5"/>';
    o += '</g>';
    if (heatedP) {
      o += '<g fill="none" stroke="#d6ddd6" stroke-width="5" stroke-linecap="round" opacity=".4" filter="url(#blur6)">' +
        '<path d="M 930 248 Q 916 220 936 196 Q 950 178 936 152" class="steam"/>' +
        '<path d="M 968 244 Q 984 216 964 190 Q 950 170 970 142" class="steam" style="animation-delay:1.2s"/>' +
        '<path d="M 1000 248 Q 990 224 1006 200 Q 1018 184 1004 162" class="steam" style="animation-delay:2.1s"/></g>';
    }

    // 出口门
    o += '<g class="rough"><rect x="1152" y="252" width="126" height="410" fill="#1d120b" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="1166" y="270" width="100" height="382" fill="#3d2a1a" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 1196 274 L 1196 648 M 1232 274 L 1232 648" stroke="#170f0a" stroke-width="2.5" opacity=".6"/>' +
      '<circle cx="1184" cy="480" r="8" fill="#2c1d12" stroke="#c79a55" stroke-width="4"/>' +
      '<rect x="1172" y="204" width="88" height="40" rx="4" fill="#2c1d12" stroke="#120d0a" stroke-width="4"/>' +
      '<text x="1216" y="232" text-anchor="middle" font-size="21" letter-spacing="6" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#d1a85e">大厅</text></g>';

    // 灶台暖光 & 冷色调压暗
    o += '<circle cx="960" cy="430" r="210" fill="#f2a04a" opacity="' + (heatedP ? '.10' : '.05') + '" filter="url(#blur16)" pointer-events="none"/>';
    o += '<rect width="1280" height="720" fill="#06120f" opacity=".10" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('k_recipe', hit(54, 292, 218, 148));
    o += hs('k_shelf', hit(40, 150, 334, 112));
    if (s.feathers.indexOf('kitchen') === -1) o += hs('feather_kitchen', hit(296, 158, 78, 74));
    o += hs('k_knife', hit(294, 304, 166, 82));
    o += hs('k_window', hit(424, 104, 222, 248));
    o += hs('k_fish', hit(678, 164, 84, 140));
    o += hs('k_bucket', hit(48, 576, 196, 90));
    o += hs('k_pot', hit(864, 242, 204, 104));
    o += hs('k_door', hit(1142, 198, 138, 472));
    return o;
  };

  // ============================ 7号房 ============================
  Art._scenes.room7 = function (s) {
    var f = s.flags, o = '', i;
    o += '<defs>' +
      '<linearGradient id="rWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#201b15"/><stop offset=".35" stop-color="#3a3126"/><stop offset="1" stop-color="#2a231b"/></linearGradient>' +
      '<linearGradient id="rFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e1f14"/><stop offset="1" stop-color="#150e09"/></linearGradient>' +
      '<linearGradient id="blanketG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63402a"/><stop offset="1" stop-color="#40261a"/></linearGradient>' +
      '<linearGradient id="mirrorG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#243a42"/><stop offset=".5" stop-color="#111e24"/><stop offset="1" stop-color="#0a1216"/></linearGradient>' +
      '<linearGradient id="wardG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d311c"/><stop offset="1" stop-color="#2c1b0f"/></linearGradient>' +
      '<linearGradient id="rwinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060f18"/><stop offset=".6" stop-color="#10222a"/><stop offset="1" stop-color="#0a161b"/></linearGradient>' +
      '</defs>';

    // 墙
    o += '<rect width="1280" height="720" fill="url(#rWall)"/>';
    for (i = 0; i < 23; i++) {
      o += '<rect x="' + (i * 56 + 10) + '" y="36" width="18" height="580" fill="#ffffff" opacity=".022"/>';
      o += '<line x1="' + (i * 56 + 38) + '" y1="36" x2="' + (i * 56 + 38) + '" y2="612" stroke="#000" stroke-width="1.5" opacity=".14"/>';
    }
    // 剥落的墙皮
    o += '<path d="M 560 80 L 600 92 L 590 128 L 552 118 Z" fill="#231d16" opacity=".7"/><path d="M 800 520 L 848 512 L 856 548 L 812 556 Z" fill="#221b14" opacity=".6"/><path d="M 30 540 L 66 530 L 72 560 L 38 570 Z" fill="#211a13" opacity=".6"/>';
    // 斜屋顶梁
    o += '<polygon points="0,0 1280,0 1280,40 0,92" fill="#19110b" stroke="#0c0806" stroke-width="5"/>' +
      '<polygon points="0,92 1280,40 1280,58 0,112" fill="#0f0a07" opacity=".8"/>' +
      '<path d="M 180 74 L 180 120 M 520 56 L 520 104 M 860 40 L 860 86 M 1120 28 L 1120 70" stroke="#120c08" stroke-width="7"/>';
    // 地板
    o += '<rect x="0" y="604" width="1280" height="116" fill="url(#rFloor)"/>' +
      '<path d="M 0 604 L 1280 604" stroke="#0d0906" stroke-width="4"/><path d="M 0 648 L 1280 648 M 0 692 L 1280 692" stroke="#0e0906" stroke-width="2.5" opacity=".7"/>';
    for (i = 0; i < 18; i++) o += '<line x1="' + (i * 76 + (i % 2) * 24) + '" y1="604" x2="' + (i * 78 + 12) + '" y2="720" stroke="#0e0906" stroke-width="2" opacity=".55"/>';
    // 地毯
    o += '<ellipse cx="690" cy="674" rx="182" ry="32" fill="#4a1f18" stroke="#22100c" stroke-width="4"/>' +
      '<ellipse cx="690" cy="674" rx="140" ry="23" fill="none" stroke="#7a3a2a" stroke-width="3" opacity=".7"/>' +
      '<ellipse cx="690" cy="674" rx="92" ry="14" fill="none" stroke="#7a3a2a" stroke-width="2.5" opacity=".6"/>';

    // 床
    o += '<g class="rough">' +
      '<rect x="52" y="352" width="42" height="282" rx="6" fill="#3a2617" stroke="#120d0a" stroke-width="5"/>' +
      '<circle cx="73" cy="346" r="15" fill="#3a2617" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="468" y="468" width="30" height="160" rx="5" fill="#3a2617" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="70" y="566" width="430" height="58" rx="4" fill="#2c1c11" stroke="#120d0a" stroke-width="5"/>' +
      '<path d="M 96 522 C 96 470 140 454 210 450 L 432 446 C 468 446 488 468 490 500 L 492 574 L 96 576 Z" fill="url(#blanketG)" stroke="#120d0a" stroke-width="5"/>' +
      // 拼布格
      '<path d="M 180 452 L 172 576 M 262 448 L 258 576 M 344 448 L 346 576 M 426 448 L 432 572 M 100 500 L 490 494 M 100 542 L 492 538" stroke="#2c1a10" stroke-width="2.5" opacity=".65"/>' +
      '<rect x="182" y="500" width="76" height="36" fill="#6d4630" opacity=".5"/><rect x="348" y="454" width="76" height="38" fill="#503121" opacity=".55"/><rect x="186" y="544" width="72" height="28" fill="#4a2c1c" opacity=".5"/>' +
      // 被子下的鼓起
      '<path d="M 298 452 C 306 420 350 416 372 434 C 394 420 422 430 428 452 Z" fill="#5c3a26" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 330 440 Q 350 426 368 438 M 380 438 Q 398 430 412 442" stroke="#3a2418" stroke-width="2.5" fill="none" opacity=".8"/>' +
      '</g>';
    // 枕头
    o += '<g class="rough2" transform="rotate(-5 180 466)"><rect x="102" y="438" width="152" height="54" rx="24" fill="#cfc2a4" stroke="#120d0a" stroke-width="4.5"/>' +
      '<path d="M 122 452 Q 150 462 178 452 M 136 474 Q 168 480 206 470" stroke="#a5977c" stroke-width="2.5" fill="none"/>' +
      '<path d="M 110 448 L 118 452 M 238 476 L 246 480" stroke="#8a7c62" stroke-width="2.5"/></g>';
    // 床底
    o += '<path d="M 96 624 L 500 622 L 492 646 L 106 648 Z" fill="#0b0806" opacity=".92"/>';
    if (!f.underbedTaken) {
      o += '<g><rect x="432" y="612" width="9" height="18" rx="3" fill="#b9ad97" stroke="#120d0a" stroke-width="2.5"/>' +
        '<path d="M 414 616 Q 436 584 460 616 Q 436 626 414 616 Z" fill="#181b20" stroke="#08090b" stroke-width="3"/>' +
        '<circle cx="430" cy="608" r="2.2" fill="#4a5260"/><circle cx="442" cy="602" r="2" fill="#4a5260"/><circle cx="448" cy="612" r="2.4" fill="#4a5260"/></g>';
    }
    o += '<path d="M 120 640 Q 132 628 144 640 Q 156 630 168 640" stroke="#241c16" stroke-width="3" fill="none" opacity=".8"/>';

    // 床头柜 + 蜡烛 + 日记
    o += '<g class="rough"><rect x="510" y="540" width="108" height="100" fill="#352417" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="502" y="530" width="124" height="16" rx="3" fill="#46301f" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="522" y="566" width="84" height="26" rx="3" fill="#2a1b11" stroke="#120d0a" stroke-width="3"/><circle cx="564" cy="579" r="4" fill="#8a6a3a"/>' +
      '<ellipse cx="552" cy="532" rx="16" ry="4" fill="#2e2620" stroke="#120d0a" stroke-width="2"/><rect x="548" y="500" width="9" height="30" fill="#3a312a" rx="2"/>' +
      '<rect x="544" y="474" width="16" height="28" rx="3" fill="#d8ccb0" stroke="#120d0a" stroke-width="2.5"/>' +
      '<circle cx="552" cy="460" r="56" fill="#f5b455" opacity=".16" filter="url(#blur16)"/>' +
      '<ellipse cx="552" cy="461" rx="5.5" ry="10" fill="#ffd978" class="flicker"/><ellipse cx="552" cy="464" rx="2.5" ry="5" fill="#fff5cc"/>' +
      '<g transform="rotate(6 596 522)"><rect x="576" y="506" width="42" height="30" rx="3" fill="#6a2a22" stroke="#120d0a" stroke-width="3.5"/><rect x="583" y="510" width="34" height="22" fill="#d9c59c" opacity=".25"/><path d="M 596 506 L 596 542" stroke="#120d0a" stroke-width="2.5"/><path d="M 600 540 L 606 552 L 596 548 Z" fill="#b23a2a"/></g></g>';

    // 镜子
    o += '<g class="rough">' +
      '<rect x="628" y="196" width="152" height="232" rx="26" fill="#6b4a28" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="640" y="208" width="128" height="208" rx="18" fill="none" stroke="#c29558" stroke-width="3" opacity=".55"/>' +
      '<rect x="648" y="216" width="112" height="192" rx="14" fill="url(#mirrorG)" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 662 406 L 740 228 L 758 244 L 682 412 Z" fill="#ffffff" opacity=".05"/>' +
      '<ellipse cx="704" cy="308" rx="30" ry="42" fill="#263a42" opacity=".75"/>' +
      '<path d="M 684 322 Q 704 336 724 322" stroke="#16252b" stroke-width="3" fill="none" opacity=".7"/>' +
      '<circle cx="704" cy="184" r="13" fill="#6b4a28" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 684 190 Q 704 168 724 190" stroke="#c29558" stroke-width="3" fill="none" opacity=".6"/>' +
      '</g>';

    // 衣柜
    o += '<g class="rough">' +
      '<rect x="812" y="206" width="288" height="442" fill="url(#wardG)" stroke="#120d0a" stroke-width="6"/>' +
      '<rect x="802" y="194" width="308" height="26" rx="4" fill="#52351f" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="800" y="638" width="312" height="14" rx="3" fill="#2a1a0e" stroke="#120d0a" stroke-width="4"/>' +
      '<rect x="828" y="240" width="114" height="370" rx="3" fill="none" stroke="#24160c" stroke-width="4"/>' +
      '<rect x="972" y="240" width="114" height="370" rx="3" fill="none" stroke="#24160c" stroke-width="4"/>' +
      '<path d="M 956 222 L 956 640" stroke="#150d08" stroke-width="4"/>';
    if (f.wardrobeUnlocked) {
      o += '<polygon points="956,222 986,232 986,640 956,640" fill="#090605"/>' +
        '<path d="M 966 250 Q 976 238 986 252" stroke="#6b5537" stroke-width="3" fill="none"/>' +
        '<path d="M 962 278 L 976 262 L 982 274 L 986 330 L 966 334 Z" fill="#241a12" stroke="#0c0806" stroke-width="2.5"/>';
    }
    o += '<circle cx="946" cy="446" r="6" fill="#9a7a3a" stroke="#120d0a" stroke-width="2.5"/><circle cx="968" cy="446" r="6" fill="#9a7a3a" stroke="#120d0a" stroke-width="2.5"/>';
    if (!f.wardrobeUnlocked) {
      o += '<path d="M 946 414 Q 946 392 962 392 Q 978 392 978 414" fill="none" stroke="#b09356" stroke-width="7"/>' +
        '<rect x="934" y="412" width="54" height="50" rx="5" fill="#9a7a3a" stroke="#120d0a" stroke-width="4"/>' +
        '<circle cx="947" cy="430" r="5" fill="#1e160c" stroke="#3a2a14" stroke-width="2"/><circle cx="961" cy="430" r="5" fill="#1e160c" stroke="#3a2a14" stroke-width="2"/><circle cx="975" cy="430" r="5" fill="#1e160c" stroke="#3a2a14" stroke-width="2"/>' +
        '<rect x="942" y="442" width="38" height="15" rx="2" fill="#c9a45c"/><text x="961" y="454" text-anchor="middle" font-size="12" font-weight="bold" font-family="serif" fill="#2a1c0c">691</text>';
    }
    o += '</g>';

    // 窗 + 窗帘
    o += '<g class="rough">' +
      '<rect x="1136" y="150" width="132" height="190" fill="url(#rwinG)" stroke="#120d0a" stroke-width="6"/>' +
      '<circle cx="1230" cy="196" r="15" fill="#d8cfa6"/><circle cx="1236" cy="191" r="4" fill="#bcb188" opacity=".7"/>' +
      '<rect x="1136" y="258" width="132" height="82" fill="#0a1a20" opacity=".9"/>' +
      '<path d="M 1200 270 L 1244 270 M 1208 284 L 1236 284" stroke="#c9c69b" stroke-width="3" opacity=".35" stroke-linecap="round"/>' +
      '<path d="M 1202 150 L 1202 340 M 1136 246 L 1268 246" stroke="#120d0a" stroke-width="7"/>' +
      '<rect x="1128" y="336" width="148" height="14" rx="2" fill="#4a3220" stroke="#120d0a" stroke-width="4"/>' +
      // 窗帘
      '<path d="M 1118 132 L 1166 138 Q 1150 220 1158 300 Q 1162 336 1150 366 L 1112 372 Z" fill="#4b3826" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 1136 142 Q 1128 250 1134 366 M 1150 142 Q 1144 250 1148 350" stroke="#2a1e13" stroke-width="2.5" fill="none" opacity=".7"/>' +
      '<path d="M 1268 132 L 1226 138 Q 1240 220 1234 300 Q 1230 336 1240 362 L 1272 366 Z" fill="#42301f" stroke="#120d0a" stroke-width="4"/>' +
      '</g>';
    if (s.feathers.indexOf('room') === -1) o += H.feather(1136, 300, 82, 0.62);

    // 房门（下楼）
    o += '<g class="rough"><rect x="1146" y="448" width="122" height="214" fill="#1a100a" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="1158" y="460" width="98" height="192" fill="#3a2717" stroke="#120d0a" stroke-width="4"/>' +
      '<path d="M 1190 462 L 1190 650 M 1224 462 L 1224 650" stroke="#170f0a" stroke-width="2.5" opacity=".6"/>' +
      '<circle cx="1176" cy="560" r="7" fill="#2c1d12" stroke="#c79a55" stroke-width="3.5"/></g>';

    // 角落蛛网 & 压暗
    o += '<g stroke="#b8ad94" stroke-width="1.5" fill="none" opacity=".18"><path d="M 1280 60 L 1214 122 M 1280 82 L 1236 122 M 1280 60 Q 1248 82 1214 122 M 1280 78 Q 1256 98 1236 122"/></g>' +
      '<rect width="1280" height="720" fill="#05070c" opacity=".08" pointer-events="none"/>';

    // ---------- 热点 ----------
    o += hs('r_pillow', hit(98, 428, 162, 74));
    o += hs('r_bed', hit(284, 408, 152, 62));
    o += hs('r_underbed', hit(388, 574, 104, 80));
    o += hs('r_diary', hit(552, 488, 78, 58));
    o += hs('r_mirror', hit(616, 174, 176, 268));
    o += hs('r_wardrobe', hit(800, 186, 312, 470));
    o += hs('r_window', hit(1128, 142, 146, 204));
    if (s.feathers.indexOf('room') === -1) o += hs('feather_room', hit(1118, 270, 62, 82));
    o += hs('r_door', hit(1138, 442, 142, 224));
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
