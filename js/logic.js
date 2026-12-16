/* 《锈色湖畔：渡鸦旅馆》核心逻辑层 —— 纯状态机，可在浏览器与 Node 中共用 */
(function (root) {
  'use strict';

  var ITEMS = {
    room_key:     { name: '7号房钥匙', desc: '一把挂着木牌的铜钥匙，木牌上刻着「7」。' },
    matches:      { name: '火柴', desc: '半盒受潮的火柴，但愿还能划着。' },
    wrench:       { name: '阀门扳手', desc: '一把沉重的红色扳手，上面沾着干掉的机油。' },
    crowbar:      { name: '撬棍', desc: '撬棍的弯头磨得发亮，像被很多人用过。' },
    knife:        { name: '小刀', desc: '厨房里的旧餐刀，刃口意外地锋利。' },
    fish:         { name: '湖鱼', desc: '一条灰白的湖鱼，眼睛直勾勾地瞪着。' },
    bucket:       { name: '空水桶', desc: '一只旧铁桶，桶底焊着个看不懂的记号。' },
    water_bucket: { name: '一桶湖水', desc: '桶里的水黑得像墨，却并不浑浊。' },
    mushroom:     { name: '黑菇', desc: '一朵长在床底的黑蘑菇，闻起来像旧记忆发霉的味道。' },
    hour_hand:    { name: '时针', desc: '一根黄铜时针，背面刻着「7号房」。' },
    minute_hand:  { name: '分针', desc: '从鱼肚子里掉出来的分针，带着一股腥味。' },
    black_soup:   { name: '黑水鱼汤', desc: '一碗漆黑滚烫的汤，表面浮着一只鱼眼。' },
    cellar_key:   { name: '地窖钥匙', desc: '一把生锈的大钥匙，木牌上写着「地窖」。' },
    coal:         { name: '煤块', desc: '一块沉甸甸的黑煤，沾了满手煤灰。' },
    memory_cube:  { name: '记忆方块', desc: '一块温热的黑色方块。贴着它，你听见有人在湖底叫你的名字。' },
    photo:        { name: '旧照片', desc: '照片上是年轻的你和一位戴鸦面具的人，站在同一片湖边。' }
  };

  var SCENE_NAMES = {
    porch:   '渡口 · 门廊',
    lobby:   '旅馆 · 大厅',
    kitchen: '旅馆 · 厨房',
    room7:   '二楼 · 7号房',
    cellar:  '地下 · 地窖'
  };

  // 多视角：每个房间拆成若干“转身视角”，left/right 为左右转的相邻视角（按房间成环）
  var VIEWS = {
    'porch.dock':     { room: 'porch',   title: '渡口 · 栈桥',       left: 'porch.front',  right: 'porch.front' },
    'porch.front':    { room: 'porch',   title: '渡口 · 旅馆正门',   left: 'porch.dock',   right: 'porch.dock' },
    'lobby.west':     { room: 'lobby',   title: '旅馆 · 大厅 · 西墙', left: 'lobby.east',   right: 'lobby.desk' },
    'lobby.desk':     { room: 'lobby',   title: '旅馆 · 大厅 · 前台', left: 'lobby.west',   right: 'lobby.east' },
    'lobby.east':     { room: 'lobby',   title: '旅馆 · 大厅 · 东墙', left: 'lobby.desk',   right: 'lobby.west' },
    'kitchen.west':   { room: 'kitchen', title: '旅馆 · 厨房 · 水槽', left: 'kitchen.east', right: 'kitchen.east' },
    'kitchen.east':   { room: 'kitchen', title: '旅馆 · 厨房 · 灶台', left: 'kitchen.west', right: 'kitchen.west' },
    'room7.bed':      { room: 'room7',   title: '7号房 · 床铺',       left: 'room7.wardrobe', right: 'room7.wardrobe' },
    'room7.wardrobe': { room: 'room7',   title: '7号房 · 衣柜与窗',   left: 'room7.bed',    right: 'room7.bed' },
    'cellar.boiler':  { room: 'cellar',  title: '地窖 · 锅炉',        left: 'cellar.storage', right: 'cellar.storage' },
    'cellar.storage': { room: 'cellar',  title: '地窖 · 储物角',      left: 'cellar.boiler', right: 'cellar.boiler' }
  };
  // 旧存档（无 view 字段）进入各房间时的默认视角
  var VIEW_DEFAULT = { porch: 'porch.front', lobby: 'lobby.desk', kitchen: 'kitchen.east', room7: 'room7.wardrobe', cellar: 'cellar.boiler' };

  var HOTSPOT_NAMES = {
    porch_door: '旅馆大门', porch_sign: '招牌', porch_lantern: '油灯', porch_lake: '湖面', porch_boat: '渡船',
    lobby_crow: '渡鸦先生', lobby_safe: '保险箱', lobby_clock: '挂钟', lobby_guestbook: '登记簿', lobby_bell: '按铃',
    lobby_kitchen_door: '厨房', lobby_front_door: '大门 · 门廊', lobby_stairs: '楼梯 · 7号房', lobby_cellar_door: '地窖的门',
    k_door: '回到大厅', k_fish: '挂着的湖鱼', k_knife: '刀架', k_bucket: '水槽底下',
    k_pot: '灶台上的锅', k_shelf: '罐子架', k_recipe: '菜谱', k_window: '窗',
    r_door: '下楼', r_pillow: '枕头', r_bed: '床', r_underbed: '床底', r_mirror: '镜子',
    r_wardrobe: '衣柜', r_diary: '日记', r_window: '窗',
    c_stairs: '回到大厅', c_crate: '木箱', c_panel: '检修盖', c_furnace: '铸铁炉', c_barrels: '酒桶', c_puddle: '水洼'
  };

  var FEATHER_TOTAL = 5;
  var FEATHER_TEXT = {
    porch:   '栈桥木板的缝隙里，夹着一根油亮的渡鸦羽毛。',
    lobby:   '墙上相框背后的缝隙里，卡着一根渡鸦羽毛。',
    kitchen: '罐子架最深处，卡着一根渡鸦羽毛。',
    room:    '窗帘的褶皱里，别着一根渡鸦羽毛。',
    cellar:  '酒桶顶上，落着一根渡鸦羽毛。'
  };

  // ---------------- 管路谜题 ----------------
  // 方向位：U=1 R=2 D=4 L=8 ；旋转 r 表示顺时针转 90°*r
  var U = 1, R = 2, D = 4, L = 8;
  var PIPE_W = 4, PIPE_H = 4;
  // 4x4 网格（按行优先）。elbow 基准形为 U|R，straight 基准形为 U|D。
  // sol 为谜题通路格在答案中的旋转值；init 为初始旋转值。
  var PIPE_DEF = [
    /* r0 */ { type: 'elbow',    sol: 2, init: 0 },  // (0,0) L+D  入口格
             { type: 'straight',        init: 1 },  // (0,1) 干扰
             { type: 'elbow',           init: 0 },  // (0,2) 干扰
             { type: 'elbow',    sol: 1, init: 3 },  // (0,3) D+R  出口格
    /* r1 */ { type: 'elbow',    sol: 0, init: 2 },  // (1,0) U+R
             { type: 'elbow',    sol: 2, init: 1 },  // (1,1) L+D
             { type: 'elbow',    sol: 1, init: 3 },  // (1,2) D+R
             { type: 'elbow',    sol: 3, init: 0 },  // (1,3) L+U
    /* r2 */ { type: 'straight',        init: 0 },  // (2,0) 干扰
             { type: 'elbow',    sol: 0, init: 3 },  // (2,1) U+R
             { type: 'elbow',    sol: 3, init: 1 },  // (2,2) L+U
             { type: 'elbow',           init: 2 },  // (2,3) 干扰
    /* r3 */ { type: 'elbow',           init: 1 },  // (3,0) 干扰
             { type: 'straight',        init: 1 },  // (3,1) 干扰
             { type: 'elbow',           init: 0 },  // (3,2) 干扰
             { type: 'straight',        init: 0 }   // (3,3) 干扰
  ];
  var PIPE_INIT = PIPE_DEF.map(function (d) { return d.init; });

  function rotMask(mask, r) {
    var out = 0;
    for (var d = 0; d < 4; d++) {
      if (mask & (1 << d)) out |= (1 << ((d + r) % 4));
    }
    return out;
  }
  function baseMask(type) { return type === 'elbow' ? (U | R) : (U | D); }
  function pipeMask(state, idx) {
    return rotMask(baseMask(PIPE_DEF[idx].type), state.pipes[idx]);
  }
  function pipeSolved(state) {
    if (!state.pipes) return false;
    var seen = {}, queue = [[0, 0, 3]]; // 从左侧进入 (0,0)，from=3 表示 L
    var dirs = [
      { d: 0, dr: -1, dc: 0, opp: 2 },
      { d: 1, dr: 0, dc: 1, opp: 3 },
      { d: 2, dr: 1, dc: 0, opp: 0 },
      { d: 3, dr: 0, dc: -1, opp: 1 }
    ];
    while (queue.length) {
      var cur = queue.shift();
      var r = cur[0], c = cur[1], from = cur[2];
      var key = r + ',' + c + ',' + from;
      if (seen[key]) continue;
      seen[key] = true;
      var m = pipeMask(state, r * PIPE_W + c);
      if (!(m & (1 << from))) continue;
      for (var i = 0; i < 4; i++) {
        var dir = dirs[i];
        if (dir.d === from) continue;
        if (!(m & (1 << dir.d))) continue;
        var nr = r + dir.dr, nc = c + dir.dc;
        if (nr < 0 || nr >= PIPE_H || nc < 0 || nc >= PIPE_W) {
          if (dir.d === 1 && r === 0 && c === PIPE_W - 1) return true; // 右侧出口
          continue;
        }
        queue.push([nr, nc, dir.opp]);
      }
    }
    return false;
  }
  function rotatePipe(state, idx) {
    if (state.flags.pipeSolved) return false;
    state.pipes[idx] = (state.pipes[idx] + 1) % 4;
    if (pipeSolved(state)) { state.flags.pipeSolved = true; return true; }
    return false;
  }

  // ---------------- 基础工具 ----------------
  function newState() {
    return {
      v: 1,
      scene: 'porch',
      view: 'porch.dock',
      inventory: [],
      flags: {},
      pot: { water: false, fish: false, mushroom: false, heated: false },
      pipes: null,
      notes: [],
      hintsUsed: 0,
      elapsed: 0,
      feathers: []
    };
  }
  function has(state, id) { return state.inventory.indexOf(id) !== -1; }
  function addItem(state, id) { if (!has(state, id)) state.inventory.push(id); }
  function removeItem(state, id) {
    var i = state.inventory.indexOf(id);
    if (i !== -1) state.inventory.splice(i, 1);
  }
  function addNote(state, note) {
    for (var i = 0; i < state.notes.length; i++) if (state.notes[i].id === note.id) return;
    state.notes.push(note);
  }
  function say(lines) {
    if (typeof lines === 'string') lines = [{ who: 'narr', text: lines }];
    else if (Array.isArray(lines)) lines = lines.map(function (l) { return typeof l === 'string' ? { who: 'narr', text: l } : l; });
    else if (lines) lines = [lines];
    return { t: 'say', lines: lines };
  }
  function S(lines) { return [say(lines)]; }

  // ---------------- 各交互点 ----------------
  function takeFeather(state, room) {
    if (state.feathers.indexOf(room) !== -1) return S('这里已经没有别的东西了。');
    state.feathers.push(room);
    var n = state.feathers.length;
    var ev = [{ who: 'narr', text: FEATHER_TEXT[room] + '（渡鸦羽毛 ' + n + '/' + FEATHER_TOTAL + '）' }];
    if (n === FEATHER_TOTAL) ev.push({ who: 'narr', text: '五根羽毛凑齐了。你隐约觉得，湖在看着你。' });
    return [say(ev)];
  }

  // ----- 门廊 -----
  function signHandler(state, item) {
    if (item) return null;
    if (!state.flags.lanternLit) return S('招牌挂在屋檐的阴影里，太暗了，看不清上面写了什么。得有点光才行。');
    state.flags.signRead = true;
    addNote(state, { id: 'sign', title: '门廊招牌上的民谣', text: '「二鸦栖枯枝，三鱼跃黑水，一月沉湖底。」\n招牌下的小木牌：「以记忆，换一夜安眠。」' });
    return S([
      { who: 'narr', text: '灯光照亮了招牌。招牌上刻着一首歪歪扭扭的民谣：' },
      { who: 'narr', text: '「二鸦栖枯枝，三鱼跃黑水，一月沉湖底。」' },
      { who: 'narr', text: '招牌下面还钉着一块小木牌：「以记忆，换一夜安眠。」' }
    ]);
  }
  function lanternHandler(state, item) {
    if (state.flags.lanternLit) return S('油灯安静地亮着，火苗一动不动，像画上去的。');
    if (item === 'matches') {
      state.flags.lanternLit = true;
      return S([
        { who: 'narr', text: '你划亮一根火柴，点亮了油灯。暖黄的光一下子铺满门廊。' },
        { who: 'narr', text: '灯一亮，头顶那块招牌上的字迹忽然清晰了起来。' }
      ]);
    }
    if (item) return null;
    return S('一盏老式油灯，灯罩里还有半截蜡烛——可惜是灭的。');
  }
  function lakeHandler(state, item) {
    if (item === 'bucket') {
      removeItem(state, 'bucket'); addItem(state, 'water_bucket');
      return S([
        { who: 'narr', text: '你从湖里打了一桶水。水色黑得像墨，却清亮得能照见桶底。' },
        { who: 'narr', text: '（有什么东西在水下轻轻碰了碰桶底。你决定不去想它。）' }
      ]);
    }
    if (item === 'water_bucket') return S('桶里的水已经装满了。');
    if (item) return null;
    return S('湖水黑得发亮。倒影里的旅馆，窗户比现实多了一扇。');
  }
  function boatHandler(state, item) {
    if (item === 'memory_cube') {
      removeItem(state, 'memory_cube');
      state.flags.endingSeen = true;
      return [{ t: 'ending' }];
    }
    if (item) return null;
    return S('渡船拴在栈桥边，船身一下一下撞着木桩。船舱里空空的，只有一个方方正正的凹槽——大小刚好能放进一块方块。');
  }

  // ----- 大厅 -----
  function giveSoup(state) {
    var f = state.flags;
    f.crowSoupGiven = true;
    removeItem(state, 'black_soup');
    addItem(state, 'cellar_key');
    addNote(state, { id: 'goal_cellar', title: '地窖里的炉子', text: '鸦先生说：记忆方块和煤一起锁在地窖的炉子里。「水通了，炉子才肯干活。」地窖门在大厅楼梯下面。' });
    return S([
      { who: 'you', text: '你的黑水鱼汤，鸦先生。' },
      { who: 'crow', text: '……火候不错。' },
      { who: 'narr', text: '（他端起碗，一饮而尽。烛火晃了一下，碗已经不见了。）' },
      { who: 'crow', text: '按约定，地窖的钥匙——接着。' },
      { who: 'crow', text: '你要找的记忆方块？我把它和煤一起，锁在地窖的炉子里了。' },
      { who: 'crow', text: '记住：水通了，炉子才肯干活。' },
      { who: 'narr', text: '（得到：地窖钥匙）' }
    ]);
  }
  function crowHandler(state, item) {
    var f = state.flags;
    if (item) {
      if (item === 'black_soup') return giveSoup(state);
      return S({ who: 'crow', text: '这东西对我没用。我只要一碗热腾腾的黑水鱼汤。' });
    }
    if (has(state, 'black_soup') && !f.crowSoupGiven) return giveSoup(state);
    if (!f.roomKeyGiven) {
      f.roomKeyGiven = true;
      addItem(state, 'room_key');
      addNote(state, { id: 'goal_soup', title: '鸦先生的条件', text: '熬一碗「黑水鱼汤」端给鸦先生（菜谱贴在厨房墙上）。你的房间是 7 号房，厨房在大厅左手边。' });
      return S([
        { who: 'crow', text: '……欢迎光临渡鸦旅馆。' },
        { who: 'crow', text: '这年头，肯来锈色湖畔的客人不多了。' },
        { who: 'you', text: '我为什么会在这里？' },
        { who: 'crow', text: '你来付房费——用一段记忆。别担心，你的记忆被我锁得很好，一块漆黑的方块。' },
        { who: 'crow', text: '想拿回它？先替我熬一碗黑水鱼汤。' },
        { who: 'crow', text: '厨房在左手边。汤要好喝，得用湖水、湖鱼，还有床底下的黑菇。' },
        { who: 'crow', text: '你住 7 号房。钥匙拿去，别弄丢了。' },
        { who: 'narr', text: '（得到：7号房钥匙）' }
      ]);
    }
    if (!f.crowSoupGiven) {
      var lines = [{ who: 'crow', text: '汤呢？湖水、湖鱼、黑菇，大火煮沸，一样都不能少。' }];
      if (!f.cellarUnlocked) lines.push({ who: 'crow', text: '把汤端来，地窖的钥匙就是你的。' });
      return S(lines);
    }
    if (state.feathers.length >= FEATHER_TOTAL && !f.crowFeatherLine) {
      f.crowFeatherLine = true;
      return S([
        { who: 'crow', text: '五根羽毛……看来湖已经认得你了。' },
        { who: 'crow', text: '把炉灰里的方块放回渡船的凹槽。剩下的路，湖会替你走。' }
      ]);
    }
    return S({ who: 'crow', text: '炉灰里的东西，就是你丢掉的那段记忆。把它放回湖里，你就能想起来了。' });
  }
  function safeHandler(state, item) {
    if (item) return null;
    if (state.flags.safeOpened) return S('保险箱敞着门，里面只剩一块空荡荡的绒布。');
    return [{ t: 'modal', id: 'safe' }];
  }
  function submitSafe(state, digits) {
    if (state.flags.safeOpened) return { ok: true, events: [] };
    if (digits[0] === 2 && digits[1] === 3 && digits[2] === 1) {
      state.flags.safeOpened = true;
      addItem(state, 'wrench');
      addNote(state, { id: 'safe_done', title: '保险箱里的纸条', text: '密码 2-3-1。箱里有一把阀门扳手和一张纸条：「钟停在客人离开的时刻。」' });
      return {
        ok: true,
        events: S([
          { who: 'narr', text: '咔哒。保险箱的门弹开了。' },
          { who: 'narr', text: '里面躺着一把沉甸甸的红色扳手，压在一张纸条上——「钟停在客人离开的时刻。」' },
          { who: 'narr', text: '（得到：阀门扳手）' }
        ])
      };
    }
    return { ok: false, msg: '三个表盘空转了一圈，又弹了回来。' };
  }
  function clockHandler(state, item) {
    var f = state.flags;
    if (item) return null;
    if (f.clockSolved) return S('挂钟走得很稳，滴答，滴答。布谷鸟偶尔探出头，看看有没有新客人。');
    if (f.clockInstalled) return [{ t: 'modal', id: 'clock' }];
    if (has(state, 'hour_hand') && has(state, 'minute_hand')) {
      f.clockInstalled = true;
      removeItem(state, 'hour_hand'); removeItem(state, 'minute_hand');
      return [
        say({ who: 'narr', text: '你把时针和分针「咔哒」一声按回轴上。指针开始走动了——还得把时间拨对。' }),
        { t: 'modal', id: 'clock' }
      ];
    }
    var ev = [{ who: 'narr', text: '挂钟光秃秃的，只剩两根空轴：时针和分针都不见了。' }];
    ev.push({ who: 'narr', text: '钟框内侧刻着一行潦草的小字：「枕头与鱼。」' });
    return S(ev);
  }
  function submitClock(state, h, m) {
    if (state.flags.clockSolved) return { ok: true, events: [] };
    if (h === 3 && m === 15) {
      state.flags.clockSolved = true;
      addItem(state, 'crowbar');
      addNote(state, { id: 'clock_done', title: '挂钟吐出的东西', text: '把钟拨到 3:15 后，布谷鸟吐出一把撬棍。' });
      return {
        ok: true,
        events: S([
          { who: 'narr', text: '当——当——当——挂钟敲了三下，又轻轻「嘀」了一声。' },
          { who: 'narr', text: '顶上的木门弹开，布谷鸟探出头，吐出一把沉甸甸的撬棍，又缩了回去。' },
          { who: 'narr', text: '（得到：撬棍）' }
        ])
      };
    }
    return { ok: false, msg: '指针走了几格，挂钟却一声不吭。时间不对。' };
  }
  function bellHandler(state, item) {
    if (item) return null;
    if (!state.flags.crowSoupGiven) return S('叮——鸦先生头也不抬：「别按了。汤呢？」');
    return S('叮——鸦先生慢慢抬起眼皮：「东西在炉灰里。别按了。」');
  }
  function guestbookHandler(state, item) {
    if (item) return null;
    addNote(state, { id: 'guestbook', title: '住客登记簿', text: '「鱼先生」——已退房，退房时间：3:15。\n页边小字：钟停在客人离开的时刻。\n「无名氏」——7号房，未退房。\n「鸦先生」——长住，不收房费，只收汤。' });
    return [{ t: 'modal', id: 'guestbook' }];
  }
  function stairsHandler(state, item) {
    if (item) return null;
    var f = state.flags;
    if (f.roomUnlocked) return [{ t: 'goto', scene: 'room7', view: 'room7.wardrobe' }];
    if (has(state, 'room_key')) {
      removeItem(state, 'room_key'); f.roomUnlocked = true;
      return [say({ who: 'narr', text: '你用7号房钥匙打开了楼梯尽头的房门。' }), { t: 'goto', scene: 'room7', view: 'room7.wardrobe' }];
    }
    return S('木楼梯通向二楼的客房，7号房的门锁着。钥匙应该在鸦先生那里。');
  }
  function cellarDoorHandler(state, item) {
    if (item) return null;
    var f = state.flags;
    if (f.cellarUnlocked) return [{ t: 'goto', scene: 'cellar', view: 'cellar.boiler' }];
    if (has(state, 'cellar_key')) {
      removeItem(state, 'cellar_key'); f.cellarUnlocked = true;
      return [say({ who: 'narr', text: '生锈的大钥匙在锁孔里转了一圈，地窖的门吱呀一声开了。' }), { t: 'goto', scene: 'cellar', view: 'cellar.boiler' }];
    }
    return S('楼梯下面有一扇低矮的门，门上挂着一把生锈的大锁。钥匙应该在鸦先生那里。');
  }

  // ----- 厨房 -----
  function fishHandler(state, item) {
    if (item) return null;
    if (state.flags.fishTaken) return S('挂钩上空空荡荡，只剩一圈鱼鳞的反光。');
    state.flags.fishTaken = true;
    addItem(state, 'fish');
    return S([
      { who: 'narr', text: '你摘下挂在铁钩上的湖鱼。它居然还是温的。' },
      { who: 'narr', text: '（得到：湖鱼）' }
    ]);
  }
  function knifeHandler(state, item) {
    if (item) return null;
    if (state.flags.knifeTaken) return S('刀架上空了一个位置。');
    state.flags.knifeTaken = true;
    addItem(state, 'knife');
    return S([
      { who: 'narr', text: '刀架上插着一把小刀。你把它抽了出来，刃口映出一道冷光。' },
      { who: 'narr', text: '（得到：小刀）' }
    ]);
  }
  function bucketHandler(state, item) {
    if (item) return null;
    if (state.flags.bucketTaken) return S('水槽底下只剩下几根锈掉的管子。');
    state.flags.bucketTaken = true;
    addItem(state, 'bucket');
    return S([
      { who: 'narr', text: '水槽底下塞着一只旧铁桶，桶底焊着个看不懂的记号。' },
      { who: 'narr', text: '（得到：空水桶）' }
    ]);
  }
  function potDesc(state) {
    var p = state.pot;
    if (!p.water && !p.fish && !p.mushroom && !p.heated) return '灶台上架着一口大铁锅，锅底干干净净。';
    var parts = [];
    if (p.water) parts.push('湖水');
    if (p.fish) parts.push('湖鱼');
    if (p.mushroom) parts.push('黑菇');
    var s = '锅里：' + (parts.length ? parts.join('、') : '什么都没有') + '。';
    s += p.heated ? '灶膛里的火正烧着。' : '还没点火。';
    if (!p.water) s += '还缺湖水。';
    if (!p.fish) s += '还缺湖鱼。';
    if (!p.mushroom) s += '还缺黑菇。';
    if (p.water && p.fish && p.mushroom && !p.heated) s += '就差一把火了。';
    return s;
  }
  function potHandler(state, item) {
    var f = state.flags, pot = state.pot;
    if (item === 'water_bucket') {
      if (pot.water) return S('锅里已经有水了。');
      pot.water = true; removeItem(state, 'water_bucket'); addItem(state, 'bucket');
      return S('你把一桶湖水倒进锅里。水色发黑，却出奇地清亮。');
    }
    if (item === 'fish') {
      if (!f.fishCut) return S('鱼还没收拾干净。先用小刀剖开看看——锈湖的鱼，肚子里总藏着点什么。');
      if (pot.fish) return S('锅里已经有一条鱼了。');
      if (!pot.water) return S('干锅可不能直接煮鱼。先倒点水。');
      pot.fish = true; removeItem(state, 'fish');
      var ev1 = ['鱼滑进锅里，眼睛还直勾勾地瞪着你。'];
      if (pot.mushroom && pot.heated) ev1.push('汤熬好了——黑水鱼汤，正冒着热气。');
      return S(ev1);
    }
    if (item === 'mushroom') {
      if (pot.mushroom) return S('锅里已经有一朵黑菇了。');
      if (!pot.water) return S('先往锅里倒水。');
      pot.mushroom = true; removeItem(state, 'mushroom');
      var ev2 = ['黑菇一碰到水，整锅水立刻化成了墨一样的黑。'];
      if (pot.fish && pot.heated) ev2.push('汤熬好了——黑水鱼汤，正冒着热气。');
      return S(ev2);
    }
    if (item === 'matches') {
      if (pot.heated) return S('灶火已经烧着了。');
      if (!pot.water) return S('空锅可不能干烧。先倒点水进去。');
      pot.heated = true;
      var ev3 = ['你划亮火柴，灶膛里腾起一小团橙红色的火。'];
      if (pot.fish && pot.mushroom) ev3.push('汤很快滚开了——黑水鱼汤，正冒着热气。');
      else ev3.push('水滚了，可汤里还缺东西。');
      return S(ev3);
    }
    if (item) return null;
    if (pot.water && pot.fish && pot.mushroom && pot.heated) {
      addItem(state, 'black_soup');
      pot.water = pot.fish = pot.mushroom = pot.heated = false;
      addNote(state, { id: 'goal_crow', title: '该上汤了', text: '黑水鱼汤熬好了。把它端给大厅柜台后的鸦先生。' });
      return S([
        { who: 'narr', text: '你盛起一碗浓稠的黑汤。汤面倒映出的，不是你的脸。' },
        { who: 'narr', text: '（得到：黑水鱼汤）' }
      ]);
    }
    return S(potDesc(state));
  }
  function shelfHandler(state, item) {
    if (item) return null;
    return S('架子上摆着一排罐子：盐、胡椒、湖泥、无名之泪。最里面那罐的标签被水泡烂了，辨不出字。');
  }
  function recipeHandler(state, item) {
    if (item) return null;
    addNote(state, { id: 'recipe', title: '菜谱：黑水鱼汤', text: '湖水一桶 + 湖鱼一尾 + 黑菇一朵，大火煮沸。\n页脚小字：别回头看锅。' });
    return S([
      { who: 'narr', text: '墙上钉着一张发黄的菜谱：' },
      { who: 'narr', text: '「黑水鱼汤——湖水一桶，湖鱼一尾，黑菇一朵，大火煮沸。」' },
      { who: 'narr', text: '页脚还有一行小字：「别回头看锅。」' }
    ]);
  }
  function kitchenWindowHandler(state, item) {
    if (item) return null;
    return S('窗外是黑沉沉的湖。有个影子在水面上停了一会儿，又慢慢沉了下去。');
  }

  // ----- 7号房 -----
  function pillowHandler(state, item) {
    if (item) return null;
    if (state.flags.pillowTaken) return S('枕头瘪瘪的，什么也没有了。');
    state.flags.pillowTaken = true;
    addItem(state, 'hour_hand');
    return S([
      { who: 'narr', text: '你掀开枕头——下面压着一根黄铜时针，背面刻着「7号房」。' },
      { who: 'narr', text: '（得到：时针）' }
    ]);
  }
  function underbedHandler(state, item) {
    if (item) return null;
    if (state.flags.underbedTaken) return S('床底只剩一团灰扑扑的霉斑。');
    state.flags.underbedTaken = true;
    addItem(state, 'mushroom');
    return S([
      { who: 'narr', text: '床底又暗又潮，墙角长着一朵黑蘑菇，菌盖上有一圈一圈的纹路，像年轮。' },
      { who: 'narr', text: '（得到：黑菇）' }
    ]);
  }
  function bedHandler(state, item) {
    if (item) return null;
    return S('被子下面鼓起一团奇怪的轮廓……你掀开一看，只是一只被卷成一团的旧枕头。大概吧。');
  }
  function mirrorHandler(state, item) {
    if (item) return null;
    state.flags.mirrorSeen = true;
    addNote(state, { id: 'mirror', title: '镜子里的数字', text: '衣柜锁上刻着 691，镜子里浮现的却是反过来的数字——196。' });
    return [{ t: 'modal', id: 'mirror' }];
  }
  function wardrobeHandler(state, item) {
    if (item) return null;
    if (state.flags.wardrobeUnlocked) return S('衣柜里只剩几件空荡荡的旧外套，袖口里灌满了冷风。');
    return [{ t: 'modal', id: 'wardrobe' }];
  }
  function submitWardrobe(state, digits) {
    if (state.flags.wardrobeUnlocked) return { ok: true, events: [] };
    if (digits[0] === 1 && digits[1] === 9 && digits[2] === 6) {
      state.flags.wardrobeUnlocked = true;
      addItem(state, 'matches'); addItem(state, 'photo');
      addNote(state, { id: 'photo', title: '旧照片', text: '照片上是年轻的你，和一位戴鸦面具的人，站在同一片湖边。背面写着：「献给下一个我。」' });
      return {
        ok: true,
        events: S([
          { who: 'narr', text: '锁扣「啪」地弹开。衣柜里挂着一件旧外套，口袋里摸出半盒火柴，还有一张旧照片。' },
          { who: 'narr', text: '照片上是年轻的你和一位戴鸦面具的人，站在同一片湖边。背面写着：「献给下一个我。」' },
          { who: 'narr', text: '（得到：火柴、旧照片）' }
        ])
      };
    }
    return { ok: false, msg: '锁纹丝不动。锁面上刻着的「691」在烛光里泛着冷光。' };
  }
  function diaryHandler(state, item) {
    if (item) return null;
    addNote(state, {
      id: 'diary', title: '7号房的日记',
      text: '· 钟停在客人离开的时刻——鱼先生走的时候，钟明明是 3:15。\n· 衣柜密码记不住？锁上的数字反着念（镜子从不骗人）。\n· 鸦先生只肯用床底长的黑菇熬汤。\n· 厨房的鱼什么都吃，连钟表零件都吃。\n· 别靠近湖。尤其别碰水里伸出来的手。'
    });
    return [{ t: 'modal', id: 'diary' }];
  }
  function roomWindowHandler(state, item) {
    if (item) return null;
    return S('从这里能看见渡口。木船在雾里一起一伏，像在呼吸。');
  }

  // ----- 地窖 -----
  function crateHandler(state, item) {
    var f = state.flags;
    if (f.crateOpened) return S('木箱已经空了，只剩一层黑色的煤灰。');
    if (item === 'crowbar') {
      f.crateOpened = true;
      addItem(state, 'coal');
      return S([
        { who: 'narr', text: '撬棍卡进木板缝，吱呀一声——木箱裂开了。' },
        { who: 'narr', text: '里面躺着一块乌黑的煤，和一堆更碎的木头。' },
        { who: 'narr', text: '（得到：煤块）' }
      ]);
    }
    if (item) return null;
    return S('一只钉得死死的木箱，缝隙里露出一点黑色的东西。得找个家伙把它撬开。');
  }
  function panelHandler(state, item) {
    var f = state.flags;
    if (f.pipeSolved) return S('管路已经通了，水在铁管里咕嘟咕嘟地唱。锅炉的水位表稳稳停在红色刻度上。');
    if (item && item !== 'wrench') return null;
    if (!f.panelOpened) {
      if (!has(state, 'wrench')) return S('墙上钉着一块铁皮检修盖，四角的螺栓锈死了。得找一把合适的扳手。');
      f.panelOpened = true;
      if (!state.pipes) state.pipes = PIPE_INIT.slice();
      return [
        say([
          { who: 'narr', text: '你用扳手拧开四角的螺栓，掀开检修盖——里面是一团拧得乱七八糟的铁管。' },
          { who: 'narr', text: '（点击管道可以旋转它们。把左上角的进水口和右上角的出水口接起来。）' }
        ]),
        { t: 'modal', id: 'pipes' }
      ];
    }
    if (!state.pipes) state.pipes = PIPE_INIT.slice();
    return [{ t: 'modal', id: 'pipes' }];
  }
  function pipeSolvedEvents(state) {
    addNote(state, { id: 'pipes_done', title: '水管接通了', text: '地窖的管路接通了，锅炉的水位表升了起来——现在炉子可以生火了。' });
    return S([
      { who: 'narr', text: '咔、咔、咔——最后一节管子咬合上了。' },
      { who: 'narr', text: '轰隆隆……水流冲过铁管，锅炉的水位表缓缓升了起来。' },
      { who: 'narr', text: '现在，炉子可以生火了。' }
    ]);
  }
  function furnaceHandler(state, item) {
    var f = state.flags;
    if (item === 'coal') {
      if (f.coalInFurnace || f.furnaceLit) return S('炉膛里已经有煤了。');
      f.coalInFurnace = true; removeItem(state, 'coal');
      return S('你把煤块推进炉膛。它滚了两圈，停在炉栅上。');
    }
    if (item === 'matches') {
      if (f.furnaceLit) return S('炉火已经烧得够旺了。');
      if (!f.pipeSolved) return S('炉门纹丝不动——锅炉里一滴水都没有。这时候点火，只会炸膛。');
      if (!f.coalInFurnace) return S('你划亮火柴凑近炉口，可炉膛是空的。得先放进能烧的东西。');
      f.furnaceLit = true; f.cubeReady = true;
      addNote(state, { id: 'furnace', title: '炉灰里的东西', text: '炉火熄灭后，灰烬里露出一块漆黑的方块——记忆方块。' });
      return S([
        { who: 'narr', text: '火苗舔上煤块。轰的一声，炉膛里烧得通红，热浪扑面而来。' },
        { who: 'narr', text: '火焰渐渐矮了下去。灰烬里，露出一块漆黑的、方方正正的东西。' }
      ]);
    }
    if (item) return null;
    if (f.cubeTaken) return S('炉膛已经冷透了，只剩一层温热的灰。');
    if (f.cubeReady) {
      f.cubeReady = false; f.cubeTaken = true;
      addItem(state, 'memory_cube');
      addNote(state, { id: 'goal_end', title: '最后一步', text: '带着记忆方块回到门廊，把它放进渡船船舱的凹槽里。' });
      return S([
        { who: 'narr', text: '你从炉灰里拾起记忆方块。它还是温的，贴着掌心轻轻震动——像是有什么东西想要出来。' },
        { who: 'narr', text: '（得到：记忆方块）' }
      ]);
    }
    if (f.furnaceLit) return S('炉火正旺，火光里好像有什么东西正在成形。');
    var ev = ['一座老式的铸铁炉，炉门紧锁着。'];
    ev.push(f.coalInFurnace ? '煤块躺在炉膛里，就差一把火了。' : '炉膛是空的。');
    if (!f.pipeSolved) ev.push('锅炉的水位表一动不动——墙上的水管里还没有水。');
    return S(ev);
  }
  function barrelsHandler(state, item) {
    if (item) return null;
    return S('几只橡木桶摞在墙角。其中一只贴着手写标签：「无名氏——1924 年——不要打开」。你决定听劝。');
  }
  function puddleHandler(state, item) {
    if (item) return null;
    return S('地上积着一滩黑水。倒影里的你，慢了半拍才抬起头。');
  }

  var HANDLERS = {
    porch_sign: signHandler, porch_lantern: lanternHandler, porch_lake: lakeHandler, porch_boat: boatHandler,
    feather_porch: function (s, it) { return it ? null : takeFeather(s, 'porch'); },
    porch_door: function (s, it) { return it ? null : [{ t: 'goto', scene: 'lobby', view: 'lobby.west' }]; },

    lobby_crow: crowHandler, lobby_safe: safeHandler, lobby_clock: clockHandler, lobby_guestbook: guestbookHandler, lobby_bell: bellHandler,
    lobby_stairs: stairsHandler, lobby_cellar_door: cellarDoorHandler,
    lobby_kitchen_door: function (s, it) { return it ? null : [{ t: 'goto', scene: 'kitchen', view: 'kitchen.east' }]; },
    lobby_front_door: function (s, it) { return it ? null : [{ t: 'goto', scene: 'porch', view: 'porch.front' }]; },
    feather_lobby: function (s, it) { return it ? null : takeFeather(s, 'lobby'); },

    k_door: function (s, it) { return it ? null : [{ t: 'goto', scene: 'lobby', view: 'lobby.west' }]; },
    k_fish: fishHandler, k_knife: knifeHandler, k_bucket: bucketHandler, k_pot: potHandler,
    k_shelf: shelfHandler, k_recipe: recipeHandler, k_window: kitchenWindowHandler,
    feather_kitchen: function (s, it) { return it ? null : takeFeather(s, 'kitchen'); },

    r_door: function (s, it) { return it ? null : [{ t: 'goto', scene: 'lobby', view: 'lobby.east' }]; },
    r_pillow: pillowHandler, r_underbed: underbedHandler, r_bed: bedHandler,
    r_mirror: mirrorHandler, r_wardrobe: wardrobeHandler, r_diary: diaryHandler, r_window: roomWindowHandler,
    feather_room: function (s, it) { return it ? null : takeFeather(s, 'room'); },

    c_stairs: function (s, it) { return it ? null : [{ t: 'goto', scene: 'lobby', view: 'lobby.east' }]; },
    c_crate: crateHandler, c_panel: panelHandler, c_furnace: furnaceHandler,
    c_barrels: barrelsHandler, c_puddle: puddleHandler,
    feather_cellar: function (s, it) { return it ? null : takeFeather(s, 'cellar'); }
  };

  // ---------------- 总入口 ----------------
  function interact(state, hs, item) {
    item = item || null;
    var fn = HANDLERS[hs];
    if (!fn) return [];
    var events = fn(state, item);
    if (events === null || events === undefined) {
      return S(item ? '这样东西用不到那儿。' : '什么也没有发生。');
    }
    return events;
  }

  // 背包内物品组合
  function combine(state, a, b) {
    if (!a || !b || a === b) return [];
    var pair = [a, b].sort().join('+');
    if (pair === 'fish+knife') {
      if (state.flags.fishCut) return S('鱼已经被剖开了，肚子里空空如也。');
      state.flags.fishCut = true;
      addItem(state, 'minute_hand');
      addNote(state, { id: 'minute_hand', title: '鱼肚里的分针', text: '剖开湖鱼后，从它肚子里掉出一根黄铜分针。' });
      return S([
        { who: 'narr', text: '你用刀尖剖开鱼腹——里面没有内脏，只有一根黄铜分针，裹着黏滑的液体。' },
        { who: 'narr', text: '（得到：分针。鱼……应该还能下锅。）' }
      ]);
    }
    return S('这两样东西凑不到一块儿。');
  }

  // ---------------- 提示系统 ----------------
  function getHint(state, deep) {
    var f = state.flags, pot = state.pot;
    function hasItem(id) { return has(state, id); }

    if (!f.roomKeyGiven) return '柜台后面那位「鸦先生」似乎在等你。先去找他聊聊。';
    if (!f.roomUnlocked && !f.wardrobeUnlocked && !f.mirrorSeen) {
      return deep ? '用7号房钥匙上二楼：点击大厅右侧的楼梯。' : '鸦先生给了你 7 号房的钥匙。去二楼房间看看。';
    }
    if (!f.wardrobeUnlocked) {
      if (!f.mirrorSeen) return deep ? '去 7 号房看镜子：镜中会浮现倒过来的数字。衣柜锁上刻着 691，倒过来念就是密码。' : '7 号房里有面镜子，先去照一照。';
      return deep ? '衣柜锁的密码是 196（把锁上刻的 691 倒过来念）。' : '镜子里的数字，和衣柜锁上的数字正好反过来。';
    }
    if (!f.lanternLit) return deep ? '选中背包里的火柴，再点门廊那盏灭着的油灯。' : '门廊的招牌藏在阴影里看不清。得先弄点光——比如那盏油灯。';
    if (!f.signRead) return '灯亮了。读一读门廊上被照亮的招牌。';
    if (!f.safeOpened) return deep ? '保险箱三个表盘依次对应「鸦、鱼、月」：二鸦、三鱼、一月 → 2、3、1。' : '招牌上的民谣是谜语：数一数「鸦、鱼、月」各有几个，就是大厅保险箱的密码。';

    if (!f.crowSoupGiven) {
      if (hasItem('black_soup')) return '把黑水鱼汤端给大厅的鸦先生。';
      if (!pot.water) {
        if (hasItem('water_bucket')) return '选中「一桶湖水」，倒进厨房灶台上的锅里。';
        if (hasItem('bucket')) return '选中「空水桶」，去门廊点湖面打一桶湖水。';
        return deep ? '厨房水槽底下藏着一只空水桶。带着它去门廊的湖边取水。' : '熬汤要用水。厨房里找找能盛水的东西。';
      }
      if (!f.fishCut) {
        if (hasItem('fish')) return deep ? '在背包里先点「小刀」，再点「湖鱼」，把鱼剖开。' : '湖鱼还没收拾干净。厨房里那把刀正合适。';
        return deep ? '厨房墙上（灶台旁）的挂钩上挂着一条湖鱼。' : '汤里还缺一条湖鱼。';
      }
      if (!pot.fish) return deep ? '在背包重选「湖鱼」，再点厨房灶台上的锅。' : '把收拾好的湖鱼放进锅里。';
      if (!pot.mushroom) {
        if (hasItem('mushroom')) return '把黑菇放进锅里。';
        return deep ? '7 号房床底下长着一朵黑蘑菇。点床底把它摘下来。' : '汤里还缺黑菇。日记里说，它长在潮湿阴暗的地方。';
      }
      if (!pot.heated) return deep ? '选中火柴，点击灶台上的锅。' : '食材都齐了，用火柴点燃灶台。';
      return '汤熬好了。点击锅，把黑水鱼汤盛出来。';
    }

    if (!f.cellarUnlocked) return deep ? '点击大厅楼梯下面的那扇矮门。' : '鸦先生给了钥匙。地窖门在大厅楼梯下面。';

    if (!f.clockSolved) {
      if (!f.clockInstalled) {
        var miss = [];
        if (!hasItem('hour_hand')) miss.push(deep ? '时针在 7 号房的枕头下面。' : '时针');
        if (!hasItem('minute_hand')) miss.push(deep ? '用背包里的小刀剖开湖鱼（先点小刀再点湖鱼），鱼肚子里有分针。' : '分针');
        return '大厅的挂钟还缺零件：' + miss.join('；') + '。';
      }
      return deep ? '选中/点击挂钟，把时针拨到 3，分针拨到 15（3:15）。' : '钟要停在客人离开的时刻——登记簿上写着鱼先生的退房时间是 3:15。';
    }

    if (!f.crateOpened) return deep ? '选中撬棍，点击地窖左边的木箱。' : '地窖里的木箱钉得死死的。挂钟吐出来的撬棍正好合用。';
    if (!f.coalInFurnace) return deep ? '选中「煤块」，点击地窖的铸铁炉。' : '把木箱里的煤块放进炉膛。';
    if (!f.pipeSolved) {
      if (!f.panelOpened) return deep ? '选中「阀门扳手」，点击地窖墙上的铁皮检修盖。' : '地窖墙上有一块锈死的检修盖。保险箱里那把扳手正好合用。';
      return deep ? '点击每节管道旋转它们：让水从左上角进入，沿首尾相接的水管，从右上角流进锅炉。' : '把墙上的管路接通：从左上角的进水口，一路接到右上角的出水口。';
    }
    if (!f.furnaceLit) return deep ? '选中火柴，点击放好煤的铸铁炉。' : '水管通了，煤也放好了。用火柴点燃炉膛。';
    if (f.cubeReady) return '炉火熄了。点一点炉膛，看看炉灰里剩下了什么。';
    if (hasItem('memory_cube')) return deep ? '回到门廊：选中背包里的「记忆方块」，点击栈桥边的渡船。' : '带着记忆方块回门廊的渡船，把它放进船舱的凹槽里。';
    if (!f.cellarUnlocked) return '地窖的门还锁着。';
    return '到处走走，和旅馆里的东西说说话。';
  }

  var RL = {
    ITEMS: ITEMS, SCENE_NAMES: SCENE_NAMES, VIEWS: VIEWS, VIEW_DEFAULT: VIEW_DEFAULT, HOTSPOT_NAMES: HOTSPOT_NAMES,
    FEATHER_TOTAL: FEATHER_TOTAL, FEATHER_TEXT: FEATHER_TEXT,
    PIPE_DEF: PIPE_DEF, PIPE_INIT: PIPE_INIT, PIPE_W: PIPE_W, PIPE_H: PIPE_H,
    rotMask: rotMask, pipeMask: pipeMask, pipeSolved: pipeSolved, rotatePipe: rotatePipe,
    newState: newState, interact: interact, combine: combine,
    submitSafe: submitSafe, submitWardrobe: submitWardrobe, submitClock: submitClock,
    pipeSolvedEvents: pipeSolvedEvents, getHint: getHint
  };

  if (typeof module !== 'undefined' && module.exports) { module.exports = RL; }
  else { root.RL = RL; }
})(typeof window !== 'undefined' ? window : globalThis);
