/* 弹窗美术：镜子 / 登记簿 / 日记 / 保险箱 / 衣柜 / 挂钟 / 管路 */
(function (root) {
  'use strict';
  var Art = root.Art = root.Art || {};
  var H = Art._;

  function glyphSVG(kind) {
    return '<svg viewBox="-16 -16 32 32" class="glyph-svg">' + H.glyph(kind, 0, 0, 1.15, '#e0b866') + '</svg>';
  }

  // ---------- 镜子 ----------
  Art.modalMirror = function () {
    var d = '<defs>' +
      '<radialGradient id="mirB" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="#2f4d57"/><stop offset=".6" stop-color="#13242b"/><stop offset="1" stop-color="#070d11"/></radialGradient>' +
      '<filter id="mirRough" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter>' +
      '</defs>';
    var s = '<svg viewBox="0 0 560 430" class="mirror-svg">' + d +
      '<ellipse cx="280" cy="212" rx="218" ry="202" fill="#5c3f22" stroke="#120d0a" stroke-width="8"/>' +
      '<ellipse cx="280" cy="212" rx="196" ry="180" fill="none" stroke="#c29558" stroke-width="4" opacity=".55"/>' +
      '<ellipse cx="280" cy="212" rx="172" ry="156" fill="url(#mirB)" stroke="#120d0a" stroke-width="6"/>' +
      '<g opacity=".5"><path d="M 190 300 L 320 110 L 356 138 L 226 330 Z" fill="#ffffff" opacity=".05"/>' +
      '<ellipse cx="280" cy="222" rx="62" ry="88" fill="#1d323a"/><path d="M 244 250 Q 280 276 316 250" stroke="#0e1a1f" stroke-width="5" fill="none"/></g>' +
      '<g filter="url(#mirRough)"><text x="280" y="252" text-anchor="middle" font-family="\'KaiTi\',\'STKaiti\',\'SimSun\',serif" font-weight="bold" font-size="108" letter-spacing="14" fill="#9fe4ef" opacity=".35" filter="url(#glowM)">196</text>' +
      '<text x="280" y="252" text-anchor="middle" font-family="\'KaiTi\',\'STKaiti\',\'SimSun\',serif" font-weight="bold" font-size="108" letter-spacing="14" fill="#d7f6fb">196</text></g>' +
      '<circle cx="280" cy="34" r="16" fill="#5c3f22" stroke="#120d0a" stroke-width="5"/><path d="M 250 44 Q 280 10 310 44" stroke="#c29558" stroke-width="3.5" fill="none" opacity=".6"/>' +
      '</svg>';
    return s + '<p class="modal-cap">镜子里的你慢了半拍才抬头。玻璃深处，一行发光的数字慢慢浮现出来。</p>';
  };

  // ---------- 登记簿 ----------
  Art.modalGuestbook = function () {
    return '<div class="book">' +
      '<div class="book-page">' +
      '<div class="book-head">渡鸦旅馆 · 住客登记</div>' +
      '<p>「鱼先生」—— 已退房</p>' +
      '<p class="mark">退房时间：3:15</p>' +
      '<p class="margin">页边小字：钟停在客人离开的时刻。</p>' +
      '<p>「鸦先生」—— 长住</p>' +
      '<p class="small">备注：不收房费，只收汤。</p>' +
      '</div>' +
      '<div class="book-page">' +
      '<p>「无名氏」—— 7号房</p>' +
      '<p>状态：未退房</p>' +
      '<p class="small">行李：无。</p>' +
      '<p class="small">记忆：暂存前台。</p>' +
      '<p class="small">备注：客人似乎不记得自己是谁。先给他一碗汤。</p>' +
      '<p class="sign">—— 登记人：鸦</p>' +
      '</div>' +
      '</div>';
  };

  // ---------- 日记 ----------
  Art.modalDiary = function () {
    return '<div class="diary">' +
      '<div class="diary-head">7号房 · 手记</div>' +
      '<p>· 钟停在客人离开的时刻——鱼先生走的时候，钟明明是 <b>3:15</b>。</p>' +
      '<p>· 衣柜密码我总记不住。锁上的数字要<span class="mark">反着念</span>——镜子从不骗人。</p>' +
      '<p>· 鸦先生只肯用床底长的黑菇熬汤。</p>' +
      '<p>· 厨房的鱼什么都吃，连钟表的零件都吃。剖开它，别嫌腥。</p>' +
      '<p>· 别靠近湖。尤其别碰水里伸出来的手。</p>' +
      '<p class="sign">—— 无名氏</p>' +
      '</div>';
  };

  // ---------- 通用数字表盘 ----------
  function dial(kind, i, prefix, val) {
    return '<div class="dial">' +
      '<div class="dial-icon">' + (kind ? glyphSVG(kind) : '') + '</div>' +
      '<button class="dial-btn" data-' + prefix + '-up="' + i + '" aria-label="加一">▲</button>' +
      '<div class="dial-num" id="' + prefix + '-d' + i + '">' + val + '</div>' +
      '<button class="dial-btn" data-' + prefix + '-down="' + i + '" aria-label="减一">▼</button>' +
      '</div>';
  }

  // ---------- 保险箱 ----------
  Art.safeHTML = function () {
    return '<div class="safe-wrap">' +
      '<div class="safe-panel">' +
      '<div class="safe-title">渡鸦旅馆 · 保险箱</div>' +
      '<div class="safe-dials">' +
      dial('crow', 0, 'safe', 0) + dial('fish', 1, 'safe', 0) + dial('moon', 2, 'safe', 0) +
      '</div>' +
      '<div class="safe-wheel" aria-hidden="true"><span></span></div>' +
      '</div>' +
      '<div class="modal-msg" id="modal-msg"></div>' +
      '<button class="btn btn-primary" data-safe-confirm>拉开门闩</button>' +
      '</div>';
  };

  // ---------- 衣柜 ----------
  Art.wardrobeHTML = function () {
    return '<div class="ward-wrap">' +
      '<div class="ward-plate">' +
      '<div class="ward-hint">衣柜挂锁 · 黄铜三位锁</div>' +
      '<div class="ward-lock">' + dial(null, 0, 'ward', 0) + dial(null, 1, 'ward', 0) + dial(null, 2, 'ward', 0) + '</div>' +
      '<div class="ward-engrave">锁面刻字：<b>691</b></div>' +
      '</div>' +
      '<div class="modal-msg" id="modal-msg"></div>' +
      '<button class="btn btn-primary" data-ward-confirm>试着开锁</button>' +
      '</div>';
  };

  // ---------- 挂钟 ----------
  Art.clockHTML = function (h, m) {
    var cx = 190, cy = 190, i, ticks = '';
    for (i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, major = i % 5 === 0;
      ticks += '<line x1="' + (cx + Math.sin(a) * (major ? 132 : 138)).toFixed(1) + '" y1="' + (cy - Math.cos(a) * (major ? 132 : 138)).toFixed(1) + '" x2="' + (cx + Math.sin(a) * 148).toFixed(1) + '" y2="' + (cy - Math.cos(a) * 148).toFixed(1) + '" stroke="' + (major ? '#1d140c' : '#5a4a36') + '" stroke-width="' + (major ? 6 : 2.5) + '"/>';
    }
    var nums = '';
    for (i = 1; i <= 12; i++) {
      var na = i * 30 * Math.PI / 180;
      nums += '<text x="' + (cx + Math.sin(na) * 108).toFixed(1) + '" y="' + (cy - Math.cos(na) * 108 + 23).toFixed(1) + '" text-anchor="middle" font-size="46" font-family="\'KaiTi\',\'STKaiti\',\'SimSun\',serif" font-weight="bold" fill="#2a1c10">' + i + '</text>';
    }
    var d = '<defs><radialGradient id="faceG" cx="50%" cy="46%" r="65%"><stop offset="0" stop-color="#e2d2ac"/><stop offset=".8" stop-color="#c3b089"/><stop offset="1" stop-color="#9c8a66"/></radialGradient></defs>';
    var svg = '<svg viewBox="0 0 380 380" class="clock-svg">' + d +
      '<circle cx="190" cy="190" r="182" fill="#3a2415" stroke="#120d0a" stroke-width="8"/>' +
      '<circle cx="190" cy="190" r="164" fill="none" stroke="#8a6a3a" stroke-width="4" opacity=".6"/>' +
      '<circle cx="190" cy="190" r="158" fill="url(#faceG)" stroke="#1d140c" stroke-width="5"/>' +
      ticks + nums +
      '<line id="hour-hand" x1="190" y1="190" x2="190" y2="98" stroke="#120d0a" stroke-width="13" stroke-linecap="round" transform="rotate(0 190 190)"/>' +
      '<line id="minute-hand" x1="190" y1="190" x2="190" y2="58" stroke="#120d0a" stroke-width="8" stroke-linecap="round" transform="rotate(0 190 190)"/>' +
      '<circle cx="190" cy="190" r="13" fill="#8a6a32" stroke="#120d0a" stroke-width="4"/>' +
      '</svg>';
    var ctrls = '<div class="clock-ctrls">' +
      '<div class="clock-row"><span class="clock-lab">时针</span><button class="dial-btn" data-clock="hour:-1">◀</button><span class="clock-val" id="clock-h">' + h + '</span><button class="dial-btn" data-clock="hour:1">▶</button></div>' +
      '<div class="clock-row"><span class="clock-lab">分针</span><button class="dial-btn" data-clock="min:-5">◀</button><span class="clock-val" id="clock-m">' + (m === 0 ? '00' : m) + '</span><button class="dial-btn" data-clock="min:5">▶</button></div>' +
      '</div>';
    return '<div class="clock-wrap">' + svg + ctrls + '<div class="modal-msg" id="modal-msg"></div>' +
      '<button class="btn btn-primary" data-clock-confirm>拨好了</button></div>';
  };

  // ---------- 管路 ----------
  function pipePath(mask, cx, cy, half) {
    var dirs = [{ b: 1, x: 0, y: -1 }, { b: 2, x: 1, y: 0 }, { b: 4, x: 0, y: 1 }, { b: 8, x: -1, y: 0 }];
    var on = dirs.filter(function (d) { return mask & d.b; });
    if (on.length !== 2) return '';
    var a = on[0], b = on[1];
    var ax = cx + a.x * half, ay = cy + a.y * half, bx = cx + b.x * half, by = cy + b.y * half;
    if (a.x === -b.x && a.y === -b.y) return 'M ' + ax + ' ' + ay + ' L ' + bx + ' ' + by;
    return 'M ' + ax + ' ' + ay + ' L ' + cx + ' ' + cy + ' L ' + bx + ' ' + by;
  }
  Art.pipesHTML = function (state) {
    var RL = root.RL, T = 88, GX = 70, GY = 46;
    var pw = 4, ph = 4, half = 44, i, r, c, o = '';
    var solved = !!state.flags.pipeSolved;
    var bodyCol = solved ? '#3f8a96' : '#8a5b36';
    // 背景管道：进水（左）→ 出水（右）
    o += '<path d="M 0 ' + (GY + half) + ' L ' + GX + ' ' + (GY + half) + '" fill="none" stroke="#0c0907" stroke-width="26" stroke-linecap="round"/><path d="M 0 ' + (GY + half) + ' L ' + GX + ' ' + (GY + half) + '" fill="none" stroke="' + bodyCol + '" stroke-width="15" stroke-linecap="round"/><path d="M 0 ' + (GY + half) + ' L ' + GX + ' ' + (GY + half) + '" fill="none" stroke="' + (solved ? '#9adfe8' : '#c9955c') + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
    o += '<path d="M ' + (GX + pw * T) + ' ' + (GY + half) + ' L ' + (GX + pw * T + 46) + ' ' + (GY + half) + '" fill="none" stroke="#0c0907" stroke-width="26" stroke-linecap="round"/><path d="M ' + (GX + pw * T) + ' ' + (GY + half) + ' L ' + (GX + pw * T + 46) + ' ' + (GY + half) + '" fill="none" stroke="' + bodyCol + '" stroke-width="15" stroke-linecap="round"/><path d="M ' + (GX + pw * T) + ' ' + (GY + half) + ' L ' + (GX + pw * T + 46) + ' ' + (GY + half) + '" fill="none" stroke="' + (solved ? '#9adfe8' : '#c9955c') + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
    // 锅炉
    o += '<rect x="' + (GX + pw * T + 36) + '" y="40" width="44" height="330" rx="16" fill="#2c2824" stroke="#120d0a" stroke-width="5"/>' +
      '<rect x="' + (GX + pw * T + 42) + '" y="' + (solved ? 190 : 300) + '" width="32" height="' + (solved ? 174 : 64) + '" rx="6" fill="' + (solved ? '#3f8a96' : '#151210') + '" opacity=".85"/>' +
      '<circle cx="' + (GX + pw * T + 58) + '" cy="70" r="9" fill="' + (solved ? '#6fd0e0' : '#1a1715') + '" stroke="#0e0c0a" stroke-width="3"/>' +
      '<text x="' + (GX + pw * T + 58) + '" y="392" text-anchor="middle" font-size="14" font-family="\'KaiTi\',\'STKaiti\',serif" fill="#c9b891">锅炉</text>';
    // 底板
    o += '<rect x="' + (GX - 10) + '" y="' + (GY - 10) + '" width="' + (pw * T + 20) + '" height="' + (ph * T + 20) + '" rx="14" fill="#161310" stroke="#0a0806" stroke-width="4"/>';
    for (r = 0; r < ph; r++) for (c = 0; c < pw; c++) {
      var idx = r * pw + c, cx = GX + c * T + half, cy = GY + r * T + half;
      var mask = solved ? RL.pipeMask(state, idx) : RL.pipeMask(state, idx);
      var pd = pipePath(mask, cx, cy, half);
      o += '<g class="pipe-tile" data-pipe="' + idx + '">' +
        '<rect x="' + (cx - 43) + '" y="' + (cy - 43) + '" width="86" height="86" rx="9" fill="#26231f" stroke="#3a342e" stroke-width="2.5"/>' +
        '<circle cx="' + (cx - 34) + '" cy="' + (cy - 34) + '" r="3" fill="#4a433b"/><circle cx="' + (cx + 34) + '" cy="' + (cy - 34) + '" r="3" fill="#4a433b"/>' +
        '<circle cx="' + (cx - 34) + '" cy="' + (cy + 34) + '" r="3" fill="#4a433b"/><circle cx="' + (cx + 34) + '" cy="' + (cy + 34) + '" r="3" fill="#4a433b"/>' +
        '<path d="' + pd + '" fill="none" stroke="#0c0907" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + pd + '" fill="none" stroke="' + (solved ? '#3f8a96' : '#8a5b36') + '" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + pd + '" fill="none" stroke="' + (solved ? '#9adfe8' : '#c9955c') + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>' +
        '<rect x="' + (cx - 43) + '" y="' + (cy - 43) + '" width="86" height="86" fill="rgba(0,0,0,0)" pointer-events="all"/>' +
        '</g>';
    }
    var wrapCls = 'pipes-svg' + (solved ? ' solved' : '');
    var tip = solved ? '<div class="modal-msg ok">管路接通了！水流冲过铁管，锅炉的水位表升了起来。</div>' : '<div class="modal-msg">点击管道让它顺时针旋转 90°。把左上角的进水口，一路接到右上角的出水口。</div>';
    return '<div class="pipes-wrap"><svg viewBox="0 0 520 440" class="' + wrapCls + '">' + o + '</svg>' + tip +
      (solved ? '<button class="btn btn-primary" data-close-modal>离开</button>' : '') + '</div>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
