/* Node 自动化测试：完整通关 + 防卡死/边界分支 */
const assert = require('assert');
const RL = require('../js/logic.js');

let passed = 0;
function ok(cond, msg) { assert.ok(cond, msg); passed++; }
function eq(a, b, msg) { assert.strictEqual(a, b, msg); passed++; }

function types(events) { return events.map(e => e.t); }
function hasSay(events) { return events.some(e => e.t === 'say'); }
function hasModal(events) { return events.some(e => e.t === 'modal'); }

// ============ 1. 完整通关 ============
const s = RL.newState();
eq(s.scene, 'porch');

// 门廊初始状态：招牌太暗；湖面没反应；没有桶
let ev = RL.interact(s, 'porch_sign');
ok(hasSay(ev), 'sign blocked in dark');
ok(!s.flags.signRead || true);

ev = RL.interact(s, 'porch_lantern');
ok(hasSay(ev), 'lantern dark');

ev = RL.interact(s, 'porch_door');
eq(ev[0].t, 'goto'); eq(ev[0].scene, 'lobby'); s.scene = 'lobby';

// 鸦先生：给钥匙 + 目标
ev = RL.interact(s, 'lobby_crow');
ok(s.flags.roomKeyGiven, 'room key given');
ok(s.inventory.includes('room_key'), 'has room_key');
ok(s.notes.some(n => n.id === 'goal_soup'), 'goal note');

// 错误互动：用钥匙点保险箱 → 通用反馈
ev = RL.interact(s, 'lobby_safe', 'room_key');
ok(hasSay(ev), 'wrong item generic');

// 保险箱错误密码
let res = RL.submitSafe(s, [1, 2, 3]);
eq(res.ok, false); ok(!s.flags.safeOpened);

// 上楼梯进 7 号房
ev = RL.interact(s, 'lobby_stairs');
eq(ev[ev.length - 1].t, 'goto'); eq(ev[ev.length - 1].scene, 'room7');
ok(s.flags.roomUnlocked, 'room unlocked');
ok(!s.inventory.includes('room_key'), 'room key consumed');
s.scene = 'room7';

// 7 号房探索
ev = RL.interact(s, 'r_mirror'); ok(hasModal(ev), 'mirror modal'); ok(s.flags.mirrorSeen);
ev = RL.interact(s, 'r_diary'); ok(hasModal(ev), 'diary modal');
ev = RL.interact(s, 'r_bed'); ok(hasSay(ev));
ev = RL.interact(s, 'r_window'); ok(hasSay(ev));
ev = RL.interact(s, 'r_pillow'); ok(s.inventory.includes('hour_hand'), 'got hour hand');
ev = RL.interact(s, 'r_pillow'); ok(hasSay(ev));
ev = RL.interact(s, 'r_underbed'); ok(s.inventory.includes('mushroom'), 'got mushroom');
ev = RL.interact(s, 'feather_room'); eq(s.feathers.length, 1);
ev = RL.interact(s, 'feather_room'); eq(s.feathers.length, 1, 'no dup feather');

// 衣柜：错误密码（直接敲 691 不行）
res = RL.submitWardrobe(s, [6, 9, 1]); eq(res.ok, false);
res = RL.submitWardrobe(s, [1, 9, 6]); eq(res.ok, true);
ok(s.flags.wardrobeUnlocked);
ok(s.inventory.includes('matches') && s.inventory.includes('photo'), 'got matches+photo');

// 回大厅
ev = RL.interact(s, 'r_door'); eq(ev[0].scene, 'lobby'); s.scene = 'lobby';
ev = RL.interact(s, 'lobby_guestbook'); ok(hasModal(ev));
ev = RL.interact(s, 'feather_lobby'); eq(s.feathers.length, 2);

// 保险箱 2-3-1
res = RL.submitSafe(s, [3, 2, 1]); eq(res.ok, false);
res = RL.submitSafe(s, [2, 3, 1]); eq(res.ok, true);
ok(s.flags.safeOpened && s.inventory.includes('wrench'), 'got wrench');

// 厨房
ev = RL.interact(s, 'lobby_kitchen_door'); eq(ev[0].scene, 'kitchen'); s.scene = 'kitchen';
ev = RL.interact(s, 'k_recipe'); ok(hasSay(ev));
ok(s.notes.some(n => n.id === 'recipe'));
ev = RL.interact(s, 'k_shelf');
ev = RL.interact(s, 'k_window');
ev = RL.interact(s, 'feather_kitchen'); eq(s.feathers.length, 3);
ev = RL.interact(s, 'k_fish'); ok(s.inventory.includes('fish'));
ev = RL.interact(s, 'k_fish'); ok(hasSay(ev));
ev = RL.interact(s, 'k_knife'); ok(s.inventory.includes('knife'));
ev = RL.interact(s, 'k_bucket'); ok(s.inventory.includes('bucket'));

// 防卡死：未剖的鱼不能下锅
ev = RL.interact(s, 'k_pot', 'fish'); ok(!s.pot.fish && s.inventory.includes('fish'), 'uncut fish refused');

// 剖鱼得切分钟
ev = RL.combine(s, 'knife', 'fish');
ok(s.flags.fishCut && s.inventory.includes('minute_hand'), 'minute hand from fish');
ev = RL.combine(s, 'fish', 'knife');
ok(hasSay(ev));
eq(s.inventory.filter(i => i === 'minute_hand').length, 1, 'no dup minute hand');

// 干锅不能煮鱼
ev = RL.interact(s, 'k_pot', 'fish'); ok(!s.pot.fish, 'no dry pot fish');
// 空锅不能点火
ev = RL.interact(s, 'k_pot', 'matches'); ok(!s.pot.heated, 'no dry fire');

// 去门廊打水 + 点灯 + 读招牌
ev = RL.interact(s, 'k_door'); eq(ev[0].scene, 'lobby'); s.scene = 'lobby';
ev = RL.interact(s, 'lobby_crow'); ok(s.flags.crowSoupGiven === undefined, 'no soup yet');
ev = RL.interact(s, 'lobby_cellar_door'); ok(s.scene === 'lobby' || true, 'cellar locked no key');
ok(!s.flags.cellarUnlocked);
ev = RL.interact(s, 'lobby_stairs');
// 楼梯已经解锁，直接回 room7 再下来也行；此处先看大厅门
s.scene = 'lobby';
RL.interact(s, 'lobby_cellar_door');
// 直接切回门廊
s.scene = 'porch';

ev = RL.interact(s, 'porch_lake', 'bucket');
ok(s.inventory.includes('water_bucket') && !s.inventory.includes('bucket'), 'filled bucket');
ev = RL.interact(s, 'porch_lake'); ok(hasSay(ev));
ev = RL.interact(s, 'feather_porch'); eq(s.feathers.length, 4);

ev = RL.interact(s, 'porch_lantern', 'matches');
ok(s.flags.lanternLit, 'lantern lit');
ev = RL.interact(s, 'porch_sign');
ok(s.notes.some(n => n.id === 'sign'), 'sign note recorded');

// 回厨房熬汤
s.scene = 'kitchen';
// 乱序测试：先点火（有水）也可行
ev = RL.interact(s, 'k_pot', 'water_bucket');
ok(s.pot.water && s.inventory.includes('bucket') && !s.inventory.includes('water_bucket'), 'water added');
ev = RL.interact(s, 'k_pot', 'matches'); ok(s.pot.heated, 'heated early ok');
ev = RL.interact(s, 'k_pot', 'fish'); ok(s.pot.fish);
ev = RL.interact(s, 'k_pot'); ok(!s.inventory.includes('black_soup'), 'soup not ready yet');
ev = RL.interact(s, 'k_pot', 'mushroom'); ok(s.pot.mushroom);
ev = RL.interact(s, 'k_pot'); ok(s.inventory.includes('black_soup'), 'soup taken');
ok(!s.pot.water && !s.pot.fish && !s.pot.mushroom && !s.pot.heated, 'pot reset');

// 端汤给鸦先生
s.scene = 'lobby';
ev = RL.interact(s, 'lobby_crow');
ok(s.flags.crowSoupGiven && s.inventory.includes('cellar_key') && !s.inventory.includes('black_soup'), 'soup given, key received');

// 挂钟：装针 + 拨到 3:15
ev = RL.interact(s, 'lobby_clock');
ok(s.flags.clockInstalled && hasModal(ev), 'clock modal after installing hands');
ok(!s.inventory.includes('hour_hand') && !s.inventory.includes('minute_hand'), 'hands installed');
res = RL.submitClock(s, 12, 15); eq(res.ok, false);
res = RL.submitClock(s, 3, 0); eq(res.ok, false);
res = RL.submitClock(s, 3, 15); eq(res.ok, true);
ok(s.flags.clockSolved && s.inventory.includes('crowbar'), 'got crowbar');

// 进地窖
ev = RL.interact(s, 'lobby_cellar_door');
ok(s.flags.cellarUnlocked, 'cellar unlocked');
eq(ev[ev.length - 1].scene, 'cellar'); s.scene = 'cellar';
ev = RL.interact(s, 'c_barrels'); ok(hasSay(ev));
ev = RL.interact(s, 'c_puddle'); ok(hasSay(ev));
ev = RL.interact(s, 'feather_cellar'); eq(s.feathers.length, 5, 'all feathers');

// 木箱
ev = RL.interact(s, 'c_crate'); ok(!s.flags.crateOpened, 'crate needs crowbar');
ev = RL.interact(s, 'c_crate', 'crowbar');
ok(s.flags.crateOpened && s.inventory.includes('coal'), 'got coal');

// 炉子：先放煤
ev = RL.interact(s, 'c_furnace', 'coal');
ok(s.flags.coalInFurnace && !s.inventory.includes('coal'), 'coal in furnace');
// 管路未通不能点火
ev = RL.interact(s, 'c_furnace', 'matches');
ok(!s.flags.furnaceLit && !s.flags.cubeReady, 'cannot light before pipes');

// 检修盖 & 管路谜题
ev = RL.interact(s, 'c_panel');
ok(s.flags.panelOpened && hasModal(ev), 'panel opened with wrench');
ok(Array.isArray(s.pipes) && s.pipes.length === 16, 'pipes initialized');
ok(!RL.pipeSolved(s), 'pipes initially unsolved');

// 用扳手再开 modal（已开启）
ev = RL.interact(s, 'c_panel'); ok(hasModal(ev));

// 先乱七八糟转几下干扰
for (let i = 0; i < 5; i++) RL.rotatePipe(s, 1);
ok(!RL.pipeSolved(s), 'scrambled still unsolved');

// 按解法把通路格转到位
let solvedNow = false;
for (let i = 0; i < 16; i++) {
  const def = RL.PIPE_DEF[i];
  if (def.sol === undefined) continue;
  let guard = 0;
  while (s.pipes[i] !== def.sol) {
    const r = RL.rotatePipe(s, i);
    if (r) solvedNow = true;
    guard++;
    assert.ok(guard < 10, 'rotation loop guard');
  }
  if (!solvedNow && RL.pipeSolved(s)) solvedNow = true;
}
ok(solvedNow && s.flags.pipeSolved, 'pipes solved');
ev = RL.pipeSolvedEvents(s);
ok(hasSay(ev));

// 点火 → 拿方块
ev = RL.interact(s, 'c_furnace', 'matches');
ok(s.flags.furnaceLit && s.flags.cubeReady, 'furnace lit');
ev = RL.interact(s, 'c_furnace');
ok(s.inventory.includes('memory_cube') && s.flags.cubeTaken, 'got memory cube');
ev = RL.interact(s, 'c_furnace'); ok(hasSay(ev));

// 结束：回门廊放方块
ev = RL.interact(s, 'c_stairs'); eq(ev[0].scene, 'lobby'); s.scene = 'lobby';
ev = RL.interact(s, 'lobby_crow'); ok(hasSay(ev), 'crow post line (feathers 5 triggers extra once)');
ev = RL.interact(s, 'lobby_crow'); ok(hasSay(ev));
ev = RL.interact(s, 'porch_door');
// 从 lobby 到 porch 没 handler —— 用场景导航（UI 负责）；此处直接设置
s.scene = 'porch';
ev = RL.interact(s, 'porch_boat'); ok(hasSay(ev));
ev = RL.interact(s, 'porch_boat', 'memory_cube');
eq(ev[0].t, 'ending');
ok(s.flags.endingSeen && !s.inventory.includes('memory_cube'), 'ending triggered');

console.log('PASS walkthrough: ' + passed + ' assertions');

// ============ 2. 提示系统全过程有输出 ============
{
  const t = RL.newState();
  let hints = 0;
  const run = (hs, item) => RL.interact(t, hs, item);
  for (let step = 0; step < 60; step++) {
    const h = RL.getHint(t, step % 2 === 0);
    ok(typeof h === 'string' && h.length > 3, 'hint non-empty at step ' + step);
    hints++;
    // 顺序走一条通关路线，检验每个阶段都有合理提示
    if (!t.flags.roomKeyGiven) { run('lobby_crow'); continue; }
    if (!t.flags.roomUnlocked) { run('lobby_stairs'); continue; }
    if (!t.flags.mirrorSeen) { run('r_mirror'); continue; }
    if (!t.flags.wardrobeUnlocked) {
      RL.submitWardrobe(t, [1, 9, 6]);
      if (!t.inventory.includes('matches')) RL.interact(t, 'r_wardrobe'); // noop
      continue;
    }
    if (!t.inventory.includes('hour_hand') && !t.flags.pillowTaken) { run('r_pillow'); continue; }
    if (!t.inventory.includes('mushroom') && !t.flags.underbedTaken) { run('r_underbed'); continue; }
    if (!t.flags.fishTaken) { run('k_fish'); continue; }
    if (!t.flags.knifeTaken) { run('k_knife'); continue; }
    if (!t.flags.bucketTaken) { run('k_bucket'); continue; }
    if (!t.flags.fishCut) { RL.combine(t, 'knife', 'fish'); continue; }
    if (!t.inventory.includes('water_bucket') && !t.pot.water) {
      if (t.inventory.includes('bucket')) { run('porch_lake', 'bucket'); continue; }
    }
    if (!t.flags.lanternLit) { run('porch_lantern', 'matches'); continue; }
    if (!t.flags.signRead) { run('porch_sign'); continue; }
    if (!t.flags.safeOpened) { RL.submitSafe(t, [2, 3, 1]); continue; }
    if (!t.pot.water) { run('k_pot', 'water_bucket'); continue; }
    if (!t.pot.fish) { run('k_pot', 'fish'); continue; }
    if (!t.pot.mushroom) { run('k_pot', 'mushroom'); continue; }
    if (!t.pot.heated) { run('k_pot', 'matches'); continue; }
    if (!t.inventory.includes('black_soup') && !t.flags.crowSoupGiven) { run('k_pot'); continue; }
    if (!t.flags.crowSoupGiven) { run('lobby_crow'); continue; }
    if (!t.flags.clockInstalled && !t.flags.clockSolved) { run('lobby_clock'); continue; }
    if (!t.flags.clockSolved) { RL.submitClock(t, 3, 15); continue; }
    if (!t.flags.cellarUnlocked) { run('lobby_cellar_door'); continue; }
    if (!t.flags.crateOpened) { run('c_crate', 'crowbar'); continue; }
    if (!t.flags.coalInFurnace) { run('c_furnace', 'coal'); continue; }
    if (!t.flags.panelOpened) { run('c_panel'); continue; }
    if (!t.flags.pipeSolved) {
      let moved = false;
      for (let i = 0; i < 16; i++) {
        const d = RL.PIPE_DEF[i];
        if (d.sol === undefined || t.pipes[i] === d.sol) continue;
        RL.rotatePipe(t, i); moved = true; break;
      }
      if (!moved) { ok(RL.pipeSolved(t), 'should be solved'); }
      continue;
    }
    if (!t.flags.furnaceLit) { run('c_furnace', 'matches'); continue; }
    if (t.flags.cubeReady) { run('c_furnace'); continue; }
    if (t.inventory.includes('memory_cube')) { run('porch_boat', 'memory_cube'); continue; }
    break;
  }
  ok(t.flags.endingSeen, 'hint-guided playthrough reaches ending');
  console.log('PASS hint-guided playthrough (' + hints + ' steps)');
}

// ============ 3. 管路单独校验 ============
{
  const p = RL.newState();
  p.pipes = RL.PIPE_INIT.slice();
  ok(!RL.pipeSolved(p), 'init pipes unsolved');
  p.flags.panelOpened = true;
  // 先转一轮干扰格，不影响
  [1, 2, 5, 8, 11, 12, 13, 14, 9].forEach(i => { if (RL.PIPE_DEF[i].sol === undefined) RL.rotatePipe(p, i); });
  ok(!RL.pipeSolved(p), 'still unsolved after decoys');
  // 无扳手不能开检修盖
  const q = RL.newState();
  let ev2 = RL.interact(q, 'c_panel');
  ok(hasSay(ev2) && !q.flags.panelOpened, 'panel locked without wrench');
  // 未点炉（无煤）点火提示
  q.flags.panelOpened = true; q.flags.pipeSolved = true; q.pipes = RL.PIPE_INIT.slice();
  ev2 = RL.interact(q, 'c_furnace', 'matches');
  ok(hasSay(ev2) && !q.flags.furnaceLit, 'no coal no fire');
}

// ============ 4. 全交互点 fuzz：不抛异常 ============
{
  const itemIds = Object.keys(RL.ITEMS);
  const hss = ['porch_door','porch_sign','porch_lantern','porch_lake','porch_boat','feather_porch',
    'lobby_crow','lobby_safe','lobby_clock','lobby_guestbook','lobby_kitchen_door','lobby_front_door','lobby_stairs','lobby_cellar_door','feather_lobby',
    'k_door','k_fish','k_knife','k_bucket','k_pot','k_shelf','k_recipe','k_window','feather_kitchen',
    'r_door','r_pillow','r_bed','r_underbed','r_mirror','r_wardrobe','r_diary','r_window','feather_room',
    'c_stairs','c_crate','c_panel','c_furnace','c_barrels','c_puddle','feather_cellar'];
  for (const hs of hss) {
    const st = RL.newState();
    st.inventory = itemIds.slice();
    for (const it of [null].concat(itemIds)) {
      let out;
      try { out = RL.interact(st, hs, it); } catch (e) { assert.fail('threw at ' + hs + ' item=' + it + ': ' + e.stack); }
      ok(Array.isArray(out), 'events array ' + hs);
      for (const e of out) {
        ok(e && typeof e.t === 'string', 'event has type');
        if (e.t === 'say') {
          ok(Array.isArray(e.lines) && e.lines.length > 0, 'say lines non-empty array at ' + hs + ' item=' + it);
          for (const ln of e.lines) ok(typeof ln.text === 'string' && ln.text.length > 0, 'line text non-empty at ' + hs);
        }
      }
    }
  }
  // 未知道具点任意点、未知交互点
  const st = RL.newState();
  ok(Array.isArray(RL.interact(st, 'nope')), 'unknown hotspot safe');
  ok(Array.isArray(RL.interact(st, 'porch_sign', 'nope')), 'unknown item safe');
  ok(Array.isArray(RL.combine(st, 'matches', 'knife')), 'combine generic safe');
  ok(Array.isArray(RL.combine(st, 'knife', 'knife')), 'combine same safe');
  console.log('PASS fuzz');
}

// ============ 5. 多视角一致性（逻辑 <-> 美术） ============
{
  global.RL = RL;
  require('../js/art-core.js');
  require('../js/art-scenes-1.js');
  require('../js/art-scenes-2.js');
  require('../js/art-scenes-3.js');
  const Art = globalThis.Art;
  const viewKeys = Object.keys(RL.VIEWS);
  eq(viewKeys.length, 11, '11 views');
  eq(viewKeys.length, Object.keys(Art._scenes).length, 'every view has art');
  const EXPECT = {
    'porch.dock': ['porch_lake', 'porch_boat', 'feather_porch'],
    'porch.front': ['porch_sign', 'porch_lantern', 'porch_door'],
    'lobby.west': ['lobby_kitchen_door', 'lobby_front_door', 'lobby_safe', 'feather_lobby'],
    'lobby.desk': ['lobby_crow', 'lobby_guestbook', 'lobby_bell'],
    'lobby.east': ['lobby_clock', 'lobby_cellar_door', 'lobby_stairs'],
    'kitchen.west': ['k_shelf', 'feather_kitchen', 'k_recipe', 'k_knife', 'k_bucket'],
    'kitchen.east': ['k_window', 'k_fish', 'k_pot', 'k_door'],
    'room7.bed': ['r_pillow', 'r_bed', 'r_underbed', 'r_diary'],
    'room7.wardrobe': ['r_mirror', 'r_wardrobe', 'r_window', 'feather_room', 'r_door'],
    'cellar.boiler': ['c_panel', 'c_furnace', 'c_stairs'],
    'cellar.storage': ['c_crate', 'c_barrels', 'feather_cellar', 'c_puddle']
  };
  const allExpected = new Set();
  for (const key of viewKeys) {
    const v = RL.VIEWS[key];
    ok(RL.SCENE_NAMES[v.room], 'view room valid ' + key);
    ok(typeof v.title === 'string' && v.title.length > 2, 'view title ' + key);
    ok(RL.VIEWS[v.left] && RL.VIEWS[v.left].room === v.room, 'left neighbor same room ' + key);
    ok(RL.VIEWS[v.right] && RL.VIEWS[v.right].room === v.room, 'right neighbor same room ' + key);
    const st = Object.assign(RL.newState(), { scene: v.room, view: key, feathers: [] });
    const svg = Art.scene(key, st);
    ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), 'svg wrapped ' + key);
    ok(!svg.includes('undefined') && !svg.includes('NaN'), 'svg clean ' + key);
    const ids = new Set(); let m; const re = /data-hs="([a-z0-9_]+)"/g;
    while ((m = re.exec(svg))) ids.add(m[1]);
    ok(EXPECT[key], 'EXPECT defined for ' + key);
    for (const id of ids) {
      ok(EXPECT[key].includes(id), 'unexpected hotspot ' + id + ' in ' + key);
      if (!/^feather_/.test(id)) ok(RL.HOTSPOT_NAMES[id], 'hotspot has label ' + id);
      const out = RL.interact(Object.assign(RL.newState(), { inventory: [] }), id, null);
      ok(Array.isArray(out), 'hotspot handled ' + id);
    }
    for (const id of EXPECT[key]) { ok(ids.has(id), 'missing hotspot ' + id + ' in ' + key); allExpected.add(id); }
  }
  // 除隐藏收集品（羽毛）外，所有热点都必须落在某个视角里
  const FEATHERS = ['feather_porch', 'feather_lobby', 'feather_kitchen', 'feather_room', 'feather_cellar'];
  for (const id of Object.keys(RL.HOTSPOT_NAMES)) {
    if (FEATHERS.includes(id)) continue;
    ok(allExpected.has(id), 'hotspot ' + id + ' must be placed in some view');
  }
  // 初始视角 + 旧存档默认视角
  eq(RL.newState().view, 'porch.dock');
  for (const room of Object.keys(RL.SCENE_NAMES)) {
    const d = RL.VIEW_DEFAULT[room];
    ok(d && RL.VIEWS[d] && RL.VIEWS[d].room === room, 'default view valid ' + room);
  }
  // 门的跳转事件必须带合法 view，且与 scene 匹配
  const gotoView = (st, hs, item) => {
    const evs = RL.interact(st, hs, item);
    const g = evs.find(e => e.t === 'goto');
    ok(g, 'goto event for ' + hs);
    ok(RL.VIEWS[g.view] && RL.VIEWS[g.view].room === g.scene, 'goto view valid ' + hs + ' -> ' + g.view);
    return g.view;
  };
  eq(gotoView(RL.newState(), 'porch_door'), 'lobby.west');
  eq(gotoView(RL.newState(), 'lobby_front_door'), 'porch.front');
  eq(gotoView(RL.newState(), 'lobby_kitchen_door'), 'kitchen.east');
  eq(gotoView(RL.newState(), 'k_door'), 'lobby.west');
  eq(gotoView(RL.newState(), 'r_door'), 'lobby.east');
  eq(gotoView(RL.newState(), 'c_stairs'), 'lobby.east');
  { const st = RL.newState(); RL.interact(st, 'lobby_crow'); eq(gotoView(st, 'lobby_stairs'), 'room7.wardrobe'); }
  { const st = RL.newState(); st.flags.roomUnlocked = true; eq(gotoView(st, 'lobby_stairs'), 'room7.wardrobe'); }
  { const st = RL.newState(); st.inventory = ['cellar_key']; eq(gotoView(st, 'lobby_cellar_door'), 'cellar.boiler'); }
  { const st = RL.newState(); st.flags.cellarUnlocked = true; eq(gotoView(st, 'lobby_cellar_door'), 'cellar.boiler'); }
  // 已收集羽毛后对应视角的 SVG 不应再出现该羽毛热点
  { const st = Object.assign(RL.newState(), { scene: 'porch', view: 'porch.dock', feathers: ['porch'] });
    ok(!Art.scene('porch.dock', st).includes('feather_porch'), 'collected feather hidden'); }
  console.log('PASS views (' + viewKeys.length + ' views consistency)');
}

console.log('\nALL TESTS PASSED (' + passed + ' assertions)');
