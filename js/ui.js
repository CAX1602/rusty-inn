/* UI 交互层：渲染、事件队列、对话、物品栏、弹窗、过场与结局 */
(function () {
  'use strict';
  var RL = window.RL, Art = window.Art;
  var SAVE_KEY = 'rusty_inn_save_v2';

  var state = null;
  var selected = null;
  var busy = false;
  var inGame = false;
  var modalCtl = null;
  var dlg = null;
  var cine = null;
  var hintState = null;

  var $ = function (id) { return document.getElementById(id); };
  var stage, tooltip, dlgEl, inventoryEl, invInfo, modalLayer, fade, cinema, titleScreen, gameEl, roomName;
  var turnLeftEl, turnRightEl, turnLeftLabel, turnRightLabel;

  function show(el) { el.classList.remove('hidden'); }
  function hide(el) { el.classList.add('hidden'); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ---------------- 存档 ----------------
  function save() { if (!state) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  function loadSave() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || s.v !== 1 || !RL.SCENE_NAMES[s.scene]) return null;
      if (!s.view || !RL.VIEWS[s.view] || RL.VIEWS[s.view].room !== s.scene) s.view = RL.VIEW_DEFAULT[s.scene] || 'porch.front';
      return s;
    } catch (e) { return null; }
  }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ } }

  // ---------------- 计时 ----------------
  setInterval(function () {
    if (state && inGame && !document.hidden && !state.flags.endingSeen) {
      state.elapsed = (state.elapsed || 0) + 1;
      if (state.elapsed % 15 === 0) save();
    }
  }, 1000);

  // ---------------- 渲染 ----------------
  function viewOf() {
    if (!state) return null;
    var v = RL.VIEWS[state.view];
    if (!v || v.room !== state.scene) {
      state.view = RL.VIEW_DEFAULT[state.scene] || 'porch.front';
      v = RL.VIEWS[state.view];
    }
    return v;
  }
  function renderTopbar() {
    var v = viewOf();
    roomName.textContent = v ? v.title : (RL.SCENE_NAMES[state.scene] || '');
  }
  function renderScene() {
    viewOf();
    stage.innerHTML = Art.scene(state.view, state);
  }
  function renderTurnButtons() {
    if (!state) return;
    var v = viewOf(); if (!v) return;
    var l = RL.VIEWS[v.left], r = RL.VIEWS[v.right];
    turnLeftLabel.textContent = l ? '向左转 · ' + l.title : '';
    turnRightLabel.textContent = r ? '向右转 · ' + r.title : '';
    turnLeftEl.title = l ? '向左转：' + l.title + '（← 方向键）' : '';
    turnRightEl.title = r ? '向右转：' + r.title + '（→ 方向键）' : '';
    turnLeftEl.classList.toggle('hidden', !l);
    turnRightEl.classList.toggle('hidden', !r);
  }
  function turnView(dir) {
    if (!state || busy || modalCtl || !inGame) return;
    var v = viewOf(); if (!v) return;
    var target = dir < 0 ? v.left : v.right;
    if (!target || !RL.VIEWS[target]) return;
    state.view = target;
    save();
    renderScene(); renderTopbar(); renderTurnButtons();
    tooltip.classList.add('hidden');
    stage.classList.remove('turn-l', 'turn-r');
    void stage.offsetWidth;
    stage.classList.add(dir < 0 ? 'turn-l' : 'turn-r');
    setTimeout(function () { stage.classList.remove('turn-l', 'turn-r'); }, 300);
  }
  function renderInventory() {
    var html = '';
    state.inventory.forEach(function (id) {
      var it = RL.ITEMS[id];
      if (!it) return;
      html += '<div class="inv-slot' + (selected === id ? ' selected' : '') + '" data-item="' + id + '" title="' + esc(it.name) + '">' +
        Art.itemIcon(id) + '<span class="inv-label">' + esc(it.name) + '</span></div>';
    });
    if (!state.inventory.length) html = '<div class="inv-empty">背包空空的——四处点点看吧。</div>';
    inventoryEl.innerHTML = html;
    updateInvInfo();
  }
  function updateInvInfo() {
    if (selected && RL.ITEMS[selected]) {
      invInfo.textContent = '已选中「' + RL.ITEMS[selected].name + '」：' + RL.ITEMS[selected].desc;
      invInfo.style.color = '#ffd98a';
    } else {
      invInfo.textContent = '点击物品选中，再点击场景中的东西使用；两件物品可以互相组合。';
      invInfo.style.color = '';
    }
  }
  function renderAll() {
    if (!state) return;
    renderTurnButtons();
    renderTopbar();
    renderScene();
    renderInventory();
    tooltip.classList.add('hidden');
  }

  // ---------------- 对话（字幕式：自动播放、不阻塞操作） ----------------
  var WHO_NAMES = { crow: '渡鸦先生', you: '你', hint: '提示' };
  var dlgTimer = null;
  var dlgHover = false;
  function clearDlgTimer() {
    if (dlgTimer) { clearTimeout(dlgTimer); dlgTimer = null; }
  }
  function scheduleAdvance() {
    clearDlgTimer();
    if (!dlg || dlgHover) return;
    var line = dlg.lines[dlg.idx];
    var len = (line && line.text) ? line.text.length : 10;
    var dur = Math.max(1600, Math.min(6200, 1200 + len * 95));
    dlgTimer = setTimeout(function () { advanceDialogue(); }, dur);
  }
  function flushDialogue() {
    clearDlgTimer();
    dlg = null;
    hide(dlgEl);
  }
  function showDialogue(lines, cb) {
    clearDlgTimer();
    dlg = { lines: lines, idx: 0, cb: cb || null };
    show(dlgEl);
    renderDlgLine();
  }
  function renderDlgLine() {
    if (!dlg) return;
    var line = dlg.lines[dlg.idx] || { who: 'narr', text: '' };
    var whoEl = $('dlg-who'), textEl = $('dlg-text');
    if (line.who && WHO_NAMES[line.who]) {
      whoEl.textContent = WHO_NAMES[line.who];
      whoEl.className = 'who-' + line.who;
      whoEl.style.display = '';
    } else {
      whoEl.style.display = 'none';
    }
    textEl.textContent = line.text;
    textEl.className = (line.who === 'narr' || !line.who) ? 'narr' : '';
    textEl.style.animation = 'none';
    void textEl.offsetWidth;
    textEl.style.animation = '';
    scheduleAdvance();
  }
  function advanceDialogue() {
    if (!dlg) return;
    dlg.idx++;
    if (dlg.idx >= dlg.lines.length) {
      var cb = dlg.cb;
      clearDlgTimer();
      dlg = null;
      hide(dlgEl);
      if (cb) cb();
    } else {
      renderDlgLine();
    }
  }

  // ---------------- 场景切换淡入淡出 ----------------
  function fadeTransition(mid, cb) {
    fade.classList.add('active');
    setTimeout(function () {
      try { if (mid) mid(); } finally {
        setTimeout(function () {
          fade.classList.remove('active');
          if (cb) cb();
        }, 360);
      }
    }, 310);
  }

  // ---------------- 事件队列 ----------------
  function startEvents(events, done) {
    events = events || [];
    var i = 0;
    busy = true;
    function next() {
      if (i >= events.length) {
        busy = false; save(); renderAll();
        if (done) done();
        return;
      }
      var e = events[i++];
      if (e.t === 'say') {
        // 字幕式台词：自动播放、不等待点击，事件队列直接继续
        showDialogue(e.lines, null);
        next();
      } else if (e.t === 'goto') {
        busy = true;
        fadeTransition(function () {
          state.scene = e.scene;
          state.view = (e.view && RL.VIEWS[e.view]) ? e.view : (RL.VIEW_DEFAULT[e.scene] || 'porch.front');
          renderAll();
          save();
        }, next);
      } else if (e.t === 'modal') {
        flushDialogue();
        busy = true;
        openModal(e.id, next);
      } else if (e.t === 'ending') {
        busy = false;
        flushDialogue();
        hide(gameEl);
        playEnding();
      } else {
        next();
      }
    }
    next();
  }

  // ---------------- 弹窗 ----------------
  function openModal(id, onClose) {
    modalCtl = { id: id, onClose: onClose || null };
    var html = '', title = '', sub = '';
    if (id === 'safe') {
      title = '保险箱'; sub = '三个表盘上方各刻着一个记号';
      modalCtl.digits = [0, 0, 0]; html = Art.safeHTML();
    } else if (id === 'wardrobe') {
      title = '衣柜挂锁'; sub = '一把老式黄铜三位锁';
      modalCtl.digits = [0, 0, 0]; html = Art.wardrobeHTML();
    } else if (id === 'clock') {
      title = '挂钟'; sub = '把指针拨到正确的时间';
      modalCtl.h = 12; modalCtl.m = 0; html = Art.clockHTML(12, 0);
    } else if (id === 'pipes') {
      title = '锅炉水管 · 检修口'; sub = '接通水路';
      html = Art.pipesHTML(state);
    } else if (id === 'mirror') {
      title = '镜子'; html = Art.modalMirror();
    } else if (id === 'guestbook') {
      title = '住客登记簿'; html = Art.modalGuestbook();
    } else if (id === 'diary') {
      title = '7号房 · 日记'; html = Art.modalDiary();
    }
    modalLayer.innerHTML = '<div class="modal-card modal-' + id + '" data-modal-id="' + id + '">' +
      '<button class="modal-close" data-close-modal aria-label="关闭">×</button>' +
      '<div class="modal-title">' + title + '</div>' +
      (sub ? '<div class="modal-sub">' + sub + '</div>' : '') + html + '</div>';
    modalLayer.classList.remove('hidden');
  }
  function hideModalLayer() {
    modalLayer.classList.add('hidden');
    modalLayer.innerHTML = '';
  }
  function modalSuccess(events) {
    var ctl = modalCtl; if (!ctl) return;
    modalCtl = null; hideModalLayer();
    var outer = ctl.onClose; ctl.onClose = null;
    startEvents(events || [], function () { if (outer) outer(); });
  }
  function closeModalGeneric() {
    var ctl = modalCtl; if (!ctl) return;
    modalCtl = null; hideModalLayer();
    if (ctl.id === 'pipes' && ctl.justSolved && ctl.onClose) {
      var outer = ctl.onClose; ctl.onClose = null;
      startEvents(RL.pipeSolvedEvents(state), function () { if (outer) outer(); });
    } else if (ctl.onClose) {
      var f = ctl.onClose; ctl.onClose = null; f();
    } else {
      save(); renderAll();
    }
  }
  function modalMsg(text, bad) {
    var el = $('modal-msg');
    if (el) { el.textContent = text || ''; el.className = 'modal-msg' + (text === 'ok' ? ' ok' : ''); }
    if (bad) {
      var card = modalLayer.querySelector('.modal-card');
      if (card) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); }
    }
  }
  function bumpDigit(prefix, idx, delta) {
    if (!modalCtl || !modalCtl.digits) return;
    modalCtl.digits[idx] = (modalCtl.digits[idx] + delta + 10) % 10;
    var el = document.getElementById(prefix + '-d' + idx);
    if (el) el.textContent = modalCtl.digits[idx];
    var msg = $('modal-msg'); if (msg && msg.textContent) { msg.textContent = ''; }
  }
  function updateClockUI() {
    if (!modalCtl) return;
    var hEl = document.getElementById('clock-h'), mEl = document.getElementById('clock-m');
    if (hEl) hEl.textContent = modalCtl.h;
    if (mEl) mEl.textContent = modalCtl.m === 0 ? '00' : (modalCtl.m < 10 ? '0' + modalCtl.m : modalCtl.m);
    var hh = document.getElementById('hour-hand'), mh = document.getElementById('minute-hand');
    if (hh) hh.setAttribute('transform', 'rotate(' + ((modalCtl.h % 12) * 30) + ' 190 190)');
    if (mh) mh.setAttribute('transform', 'rotate(' + (modalCtl.m * 6) + ' 190 190)');
    var msg = $('modal-msg'); if (msg && msg.textContent) { msg.textContent = ''; }
  }
  function rerenderPipes() {
    var old = modalLayer.querySelector('.pipes-wrap');
    if (old) old.outerHTML = Art.pipesHTML(state);
  }

  // ---------------- 笔记 ----------------
  function journalHTML() {
    var s = state;
    var notes = s.notes.map(function (n) {
      return '<div class="note-item"><h4>' + esc(n.title) + '</h4><p>' + esc(n.text) + '</p></div>';
    }).join('');
    if (!notes) notes = '<div class="note-item"><p>还没有记下任何线索。和场景里的东西互动会自动记在这里。</p></div>';
    var t = s.elapsed || 0, mins = Math.floor(t / 60), secs = t % 60;
    return '<div class="journal">' +
      '<div class="journal-meta">渡鸦羽毛 ' + s.feathers.length + ' / ' + RL.FEATHER_TOTAL + '　·　已游玩 ' + mins + ' 分 ' + (secs < 10 ? '0' : '') + secs + ' 秒　·　使用提示 ' + s.hintsUsed + ' 次</div>' +
      '<div class="journal-notes">' + notes + '</div>' +
      '<div class="journal-foot">' +
      '<button class="btn btn-small btn-danger" data-restart>' + (modalCtl && modalCtl.confirmRestart ? '再点一次：确认重新开始' : '重新开始游戏') + '</button>' +
      '<button class="btn btn-small btn-primary" data-close-modal>合上笔记</button>' +
      '</div></div>';
  }
  function openJournal() {
    modalCtl = { id: 'journal', onClose: null, confirmRestart: false };
    renderJournalModal();
    show(modalLayer);
  }
  function renderJournalModal() {
    modalLayer.innerHTML = '<div class="modal-card modal-journal">' +
      '<button class="modal-close" data-close-modal aria-label="关闭">×</button>' +
      '<div class="modal-title">线索笔记</div>' + journalHTML() + '</div>';
  }

  // ---------------- 提示 ----------------
  function onHint() {
    if (!state || busy || modalCtl || !inGame) return;
    var shallow = RL.getHint(state, false), deep = RL.getHint(state, true);
    var text;
    if (hintState === shallow && deep && deep !== shallow) text = deep;
    else { text = shallow; hintState = shallow; }
    state.hintsUsed = (state.hintsUsed || 0) + 1;
    save();
    showDialogue([{ who: 'hint', text: text }], function () { });
  }

  // ---------------- 过场 / 结局 ----------------
  var INTRO_LINES = [
    '雾很大。渡船把你放在一座木栈桥边，就掉头离开了。',
    '湖对岸什么都没有——只有一座歪斜的旅馆，和它窗里的一点烛光。',
    '招牌上写着：「渡鸦旅馆 · 以记忆换取一夜安眠」。',
    '你摸了摸口袋，空的。连自己的名字都想不起来了。',
    '——欢迎来到锈色湖畔。'
  ];
  function startCinema(lines, finalHTML, cb) {
    cine = { lines: lines, idx: 0, finalHTML: finalHTML || '', cb: cb || null, phase: 'lines' };
    cinema.innerHTML = '';
    show(cinema);
    showCineLine();
  }
  function showCineLine() {
    if (!cine) return;
    if (cine.idx >= cine.lines.length) {
      if (cine.finalHTML) {
        cinema.innerHTML = '<div class="end-card">' + cine.finalHTML + '</div>';
        cine.phase = 'final';
      } else {
        var cb = cine.cb; cine = null;
        hide(cinema); cinema.innerHTML = '';
        if (cb) cb();
      }
      return;
    }
    cinema.innerHTML = '<div class="cine-line">' + esc(cine.lines[cine.idx]) + '</div><div class="cine-hint">点击 / 空格 继续</div>';
  }
  function advanceCinema() {
    if (!cine || cine.phase === 'final') return;
    cine.idx++;
    showCineLine();
  }
  function playEnding() {
    clearSave();
    var feathers = state.feathers.length;
    var lines = [
      '你把记忆方块放进船头的凹槽。',
      '它无声地沉了下去，连同整片湖面一起。',
      '雾散了。',
      '你想起了自己的名字——还有你为什么会在这里。'
    ];
    if (feathers >= RL.FEATHER_TOTAL) lines.push('五根渡鸦羽毛在船板上轻轻颤动，指向对岸的灯火。');
    lines.push('渡船自己解开了缆绳。');
    lines.push('渡鸦旅馆的窗边，鸦先生举着那只空碗，朝你点了点头。');
    lines.push('「欢迎下次光临。」');
    var t = state.elapsed || 0, mm = Math.floor(t / 60), ss = t % 60;
    var rank = (state.hintsUsed === 0 && feathers >= RL.FEATHER_TOTAL) ? '记忆收藏家'
      : (state.hintsUsed === 0 ? '独行湖畔' : (state.hintsUsed <= 2 ? '湖畔侦探' : '迷途的住客'));
    var finalHTML = '<div class="end-pre">— 通 关 —</div>' +
      '<h1 class="end-title">锈色湖畔 · 渡鸦旅馆</h1>' +
      '<div class="end-rank">「' + rank + '」</div>' +
      '<div class="end-stats"><span>用时 ' + mm + ' 分 ' + (ss < 10 ? '0' : '') + ss + ' 秒</span><span>提示 ' + (state.hintsUsed || 0) + ' 次</span><span>渡鸦羽毛 ' + feathers + ' / ' + RL.FEATHER_TOTAL + '</span></div>' +
      '<div class="end-quote">「以记忆换一夜安眠。现在，你付过账了。」</div>' +
      '<div class="end-btns"><button class="btn btn-big btn-primary" data-again>再玩一次</button></div>';
    startCinema(lines, finalHTML);
  }

  // ---------------- 开始 / 继续 / 标题 ----------------
  function resetTransient() {
    selected = null; busy = false; modalCtl = null; hintState = null;
    clearDlgTimer(); dlg = null; dlgHover = false;
    hide(dlgEl);
    if (dlgEl) $('dlg-text').textContent = '';
    if (modalLayer) hideModalLayer();
    if (fade) fade.classList.remove('active');
    if (cinema) { hide(cinema); cinema.innerHTML = ''; cine = null; }
  }
  function startNew() {
    clearSave();
    resetTransient();
    state = RL.newState();
    inGame = true;
    $('title-bg').innerHTML = '';
    hide(titleScreen); show(gameEl);
    renderAll(); save();
    startCinema(INTRO_LINES, '', function () { save(); });
  }
  function continueGame() {
    var s = loadSave();
    if (!s) return startNew();
    resetTransient();
    state = s; inGame = true;
    $('title-bg').innerHTML = '';
    hide(titleScreen); show(gameEl);
    renderAll();
  }
  function showTitle() {
    inGame = false; state = null;
    resetTransient();
    hide(gameEl); hide(titleScreen);
    $('title-bg').innerHTML = Art.titleBG();
    var s = loadSave();
    if (s && !s.flags.endingSeen) show($('btn-continue')); else hide($('btn-continue'));
    show(titleScreen);
  }

  // ---------------- 交互事件 ----------------
  function onHotspotClick(id) {
    if (!state || busy || modalCtl || !inGame) return;
    var item = selected;
    flushDialogue();
    var events = RL.interact(state, id, item);
    if (item) selected = null;
    save();
    renderAll();
    startEvents(events);
  }
  function onInventoryClick(ev) {
    if (!state || busy || modalCtl || !inGame) return;
    var slot = ev.target.closest ? ev.target.closest('.inv-slot') : null;
    if (!slot) return;
    var id = slot.getAttribute('data-item');
    if (!selected) { selected = id; renderInventory(); return; }
    if (selected === id) { selected = null; renderInventory(); return; }
    var a = selected, b = id;
    selected = null;
    flushDialogue();
    var events = RL.combine(state, a, b);
    save();
    renderAll();
    startEvents(events);
  }

  // ---------------- 弹窗内点击（事件代理） ----------------
  function onModalClick(ev) {
    var t = ev.target.closest ? ev.target.closest('[data-safe-up],[data-safe-down],[data-safe-confirm],[data-ward-up],[data-ward-down],[data-ward-confirm],[data-clock],[data-clock-confirm],[data-pipe],[data-close-modal],[data-restart]') : null;
    if (!t) {
      if (ev.target === modalLayer) closeModalGeneric();
      return;
    }
    if (t.classList.contains('modal-close') || t.hasAttribute('data-close-modal')) { closeModalGeneric(); return; }
    if (t.hasAttribute('data-restart')) {
      if (!modalCtl) return;
      if (!modalCtl.confirmRestart) { modalCtl.confirmRestart = true; renderJournalModal(); }
      else { modalCtl = null; hideModalLayer(); clearSave(); startNew(); }
      return;
    }
    if (!modalCtl) return;
    var attr;
    if ((attr = t.getAttribute('data-safe-up')) !== null) return bumpDigit('safe', +attr, 1);
    if ((attr = t.getAttribute('data-safe-down')) !== null) return bumpDigit('safe', +attr, -1);
    if ((attr = t.getAttribute('data-ward-up')) !== null) return bumpDigit('ward', +attr, 1);
    if ((attr = t.getAttribute('data-ward-down')) !== null) return bumpDigit('ward', +attr, -1);
    if (t.hasAttribute('data-safe-confirm')) {
      var res = RL.submitSafe(state, modalCtl.digits);
      if (res.ok) modalSuccess(res.events); else modalMsg(res.msg, true);
      return;
    }
    if (t.hasAttribute('data-ward-confirm')) {
      var res2 = RL.submitWardrobe(state, modalCtl.digits);
      if (res2.ok) modalSuccess(res2.events); else modalMsg(res2.msg, true);
      return;
    }
    if ((attr = t.getAttribute('data-clock')) !== null) {
      var parts = attr.split(':'), delta = parseInt(parts[1], 10);
      if (parts[0] === 'hour') modalCtl.h = ((modalCtl.h - 1 + delta + 12) % 12) + 1;
      else modalCtl.m = (modalCtl.m + delta + 60) % 60;
      updateClockUI();
      return;
    }
    if (t.hasAttribute('data-clock-confirm')) {
      var res3 = RL.submitClock(state, modalCtl.h, modalCtl.m);
      if (res3.ok) modalSuccess(res3.events); else modalMsg(res3.msg, true);
      return;
    }
    if ((attr = t.getAttribute('data-pipe')) !== null) {
      if (modalCtl.id !== 'pipes' || state.flags.pipeSolved) return;
      var solvedNow = RL.rotatePipe(state, parseInt(attr, 10));
      if (solvedNow) modalCtl.justSolved = true;
      save();
      rerenderPipes();
      return;
    }
  }

  // ---------------- 初始化 ----------------
  function init() {
    stage = $('stage'); tooltip = $('tooltip'); dlgEl = $('dlg'); inventoryEl = $('inventory');
    invInfo = $('inv-info'); modalLayer = $('modal-layer'); fade = $('fade'); cinema = $('cinema');
    titleScreen = $('title-screen'); gameEl = $('game'); roomName = $('room-name');
    turnLeftEl = $('turn-left'); turnRightEl = $('turn-right');
    turnLeftLabel = $('turn-left-label'); turnRightLabel = $('turn-right-label');

    turnLeftEl.addEventListener('click', function () { turnView(-1); });
    turnRightEl.addEventListener('click', function () { turnView(1); });

    $('btn-new').addEventListener('click', startNew);
    $('btn-continue').addEventListener('click', continueGame);
    $('btn-journal').addEventListener('click', function () {
      if (!state || busy || modalCtl || !inGame) return;
      openJournal();
    });
    $('btn-hint').addEventListener('click', onHint);

    dlgEl.addEventListener('click', advanceDialogue);
    dlgEl.addEventListener('mouseenter', function () { dlgHover = true; clearDlgTimer(); });
    dlgEl.addEventListener('mouseleave', function () { dlgHover = false; scheduleAdvance(); });
    inventoryEl.addEventListener('click', onInventoryClick);
    inventoryEl.addEventListener('mouseover', function (ev) {
      var slot = ev.target.closest ? ev.target.closest('.inv-slot') : null;
      if (slot && state && !selected && RL.ITEMS[slot.getAttribute('data-item')]) {
        var it = RL.ITEMS[slot.getAttribute('data-item')];
        invInfo.textContent = it.name + '：' + it.desc;
        invInfo.style.color = '#e6d4ae';
      }
    });
    inventoryEl.addEventListener('mouseleave', updateInvInfo);

    stage.addEventListener('click', function (ev) {
      var g = ev.target.closest ? ev.target.closest('.hs') : null;
      if (!g) return;
      var id = g.getAttribute('data-hs');
      if (id) onHotspotClick(id);
    });
    stage.addEventListener('mousemove', function (ev) {
      if (!state || busy || modalCtl || !inGame) { tooltip.classList.add('hidden'); return; }
      var g = ev.target.closest ? ev.target.closest('.hs') : null;
      var label = g ? g.getAttribute('data-label') : null;
      if (label) {
        var rect = stage.getBoundingClientRect();
        tooltip.textContent = selected && RL.ITEMS[selected] ? '用「' + RL.ITEMS[selected].name + '」→ ' + label : label;
        tooltip.style.left = (ev.clientX - rect.left) + 'px';
        tooltip.style.top = (ev.clientY - rect.top - 8) + 'px';
        tooltip.classList.remove('hidden');
      } else {
        tooltip.classList.add('hidden');
      }
    });
    stage.addEventListener('mouseleave', function () { tooltip.classList.add('hidden'); });

    modalLayer.addEventListener('click', onModalClick);
    cinema.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('[data-again]')) {
        hide(cinema); cinema.innerHTML = ''; cine = null;
        startNew();
        return;
      }
      advanceCinema();
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === ' ' || ev.key === 'Enter') {
        if (cine && !cinema.classList.contains('hidden')) { ev.preventDefault(); advanceCinema(); return; }
        if (dlg) { ev.preventDefault(); advanceDialogue(); return; }
      } else if (ev.key === 'ArrowLeft') {
        if (inGame && !modalCtl && !(cine && !cinema.classList.contains('hidden'))) { ev.preventDefault(); turnView(-1); }
      } else if (ev.key === 'ArrowRight') {
        if (inGame && !modalCtl && !(cine && !cinema.classList.contains('hidden'))) { ev.preventDefault(); turnView(1); }
      } else if (ev.key === 'Escape') {
        if (modalCtl) { ev.preventDefault(); closeModalGeneric(); }
      }
    });

    // 手机竖屏提示层：尝试全屏 + 锁定横屏（安卓 Chrome 有效；iOS 需用户关闭方向锁定手动旋转）
    var btnLand = $('btn-try-landscape');
    if (btnLand) btnLand.addEventListener('click', function () {
      function lockLandscape() {
        try {
          if (screen.orientation && screen.orientation.lock) {
            var p = screen.orientation.lock('landscape');
            if (p && p.catch) p.catch(function () { });
          }
        } catch (e) { /* ignore */ }
      }
      try {
        var rootEl = document.documentElement;
        if (rootEl.requestFullscreen) {
          var req = rootEl.requestFullscreen();
          if (req && req.then) req.then(lockLandscape, lockLandscape);
          else lockLandscape();
        } else {
          lockLandscape();
        }
      } catch (e) { lockLandscape(); }
    });
    var btnPort = $('btn-portrait-ok');
    if (btnPort) btnPort.addEventListener('click', function () { document.body.classList.add('allow-portrait'); });

    showTitle();
  }

  // 调试 / 自动化测试钩子（不影响正常游玩）
  window.__RustyInn = {
    getState: function () { return state; },
    setState: function (s) { state = s; inGame = true; hide(titleScreen); show(gameEl); resetTransientKeepState(); renderAll(); },
    resetTransientKeepState: resetTransientKeepState,
    clickHotspot: function (id) { onHotspotClick(id); },
    turnView: function (d) { turnView(d); },
    isBusy: function () { return busy; },
    hasDialogue: function () { return !!dlg; },
    hasModal: function () { return !!modalCtl; },
    getModal: function () { return modalCtl; }
  };
  function resetTransientKeepState() { selected = null; busy = false; modalCtl = null; clearDlgTimer(); dlg = null; dlgHover = false; hide(dlgEl); hideModalLayer(); hide(cinema); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
