"use strict";

// Early holders and the completed board come from the selected guide. Intermediate
// boards are suggestions, scored for that guide's core and combat synergies.
const compLevelCache = new Map();
const compLevelSelections = new Map();
const compLevelFront = [3,2,4,1,5,0,6,10,9,11,8,12,7,13];
const compLevelBack = [21,27,22,26,23,25,24,14,20,15,19,16,18,17];

function compLevelIdentity(comp) {
  return compDetailHash(comp);
}

function compLevelSourceBoard(comp) {
  const emblems = exampleEmblem(comp.id);
  const states = teamBoard(comp);
  return comp.roster.map((row,index) => {
    const member = {...row,star:states[index].star,items:[...row.items]};
    if (units[row.unit].name === "Sona" && emblems[row.unit]) {
      member.grantedTraits = [emblems[row.unit]];
      return member;
    }
    const record = emblems[row.unit] && editorEmblemRecord(emblems[row.unit]);
    if (record && !member.items.some(id => referenceForBoardItem(id)?.id === record.id) && member.items.length < 3) {
      member.items.push(boardItem(record.id));
    }
    return member;
  });
}

function compLevelCore(comp,level,opener) {
  const hero = comp.requiredAugment && units[comp.carries[0]]?.cost <= 2;
  const main = hero ? comp.carries[0] : comp.carries.find(id => !previewUnitRole(id).tank) || comp.carries[0];
  const tanks = comp.roster.filter(row => previewUnitRole(row.unit).tank)
    .sort((a,b) => b.items.length - a.items.length || units[b.unit].cost - units[a.unit].cost);
  const nativeTank = tanks[0]?.unit;
  const canUse = id => units[id] && units[id].cost <= (level <= 6 ? 3 : level === 7 ? 4 : 7) &&
    (units[id].unlock?.level || (id === "da_rakan19" ? 8 : 0)) <= level &&
    (level >= 7 || !units[id].unlock || units[id].cost <= 2 && opener.includes(id));
  const gear = previewStarterGear(comp,opener);
  const carry = canUse(main) && (units[main].cost <= 2 || level >= 6 || opener.includes(main)) ? main :
    opener.find(id => canUse(id) && gear.has(id) && !previewUnitRole(id).tank) ||
    opener.find(id => canUse(id) && previewCanHoldGear(id,main)) ||
    unitList.find(id => canUse(id) && units[id].cost <= 2 && !units[id].unlock && previewCanHoldGear(id,main));
  let tank = canUse(nativeTank) && level >= 6 ? nativeTank :
    opener.find(id => canUse(id) && previewUnitRole(id).tank) ||
    tanks.find(row => canUse(row.unit))?.unit || "da_taric19";
  if (level === 4 && units[carry]?.cost === 3 && units[tank]?.cost === 3 && carry !== tank) {
    tank = opener.find(id => canUse(id) && units[id].cost <= 2 && previewUnitRole(id).tank) || "da_taric19";
  }
  return {main,nativeTank,carry,tank,canUse,gear};
}

function compLevelSearch(comp,level,source,opener,core,previous,{required=[],role=previewUnitRole}={}) {
  const finalIds = new Set(source.map(row => row.unit));
  const finalTraits = new Set(source.flatMap(row => units[row.unit].traits));
  const earlyTraits = new Set(opener.flatMap(id => units[id]?.traits || []));
  const late = level >= 8;
  const prior = new Set(previous?.map(row => row.unit));
  const baseCost = boardSize(source.map(row => makeState(row.unit)));
  const fixed = baseCost < level && required.every(id => finalIds.has(id)) ? source : [];
  const protectedIds = new Set(required);
  const countSlots = ids => boardSize(ids.map(id => makeState(id)));
  for (const id of [core.carry,core.tank].filter(Boolean)) {
    if (countSlots([...new Set([...protectedIds,id])]) <= level) protectedIds.add(id);
  }
  const affinity = id => Number(finalIds.has(id)) * (late ? 18 : 6) + Number(opener.includes(id)) * (late ? 0 : 14) +
    units[id].traits.filter(trait => finalTraits.has(trait)).length * 2 + units[id].cost * (late ? 2 : .5);
  const special = new Set(["da_smeech19","da_sona19","da_janna19","da_rakan19","da_baronnashor19"]);
  const candidates = unitList.filter(id => core.canUse(id) && (finalIds.has(id) || !special.has(id)) &&
    (late || units[id].cost <= (level <= 6 ? 3 : 4)) &&
    (level >= 7 || !units[id].unlock || opener.includes(id) && units[id].cost <= 2) &&
    (finalIds.has(id) || opener.includes(id) || units[id].traits.some(trait => finalTraits.has(trait) || earlyTraits.has(trait))))
    .sort((a,b) => affinity(b) - affinity(a)).slice(0,24);
  for (const id of protectedIds) if (!candidates.includes(id)) candidates.push(id);
  const choices = candidates.map(id => ({unit:id,items:[],star:level >= 5 && units[id].cost <= 3 || level >= 8 && units[id].cost === 4 ? 2 : 1}));
  // Copies are retained in a Double Trouble source; they are separate board slots.
  for (const row of source) if (source.filter(member => member.unit === row.unit).length > 1 &&
      !choices.some(choice => choice.copy && choice.unit === row.unit) && candidates.includes(row.unit)) {
    choices.push({...row,items:[],copy:true});
  }
  const seeded = fixed.length ? fixed.map(row => ({...row,items:[...row.items]})) :
    [...protectedIds].map(id => choices.find(row => row.unit === id));
  const size = board => boardSize(board.map(row => makeState(row.unit)));
  const valid = board => {
    if (size(board) > level) return false;
    const within = (priceMatch,limit) => board.filter(row => priceMatch(units[row.unit].cost)).length <=
      Math.max(limit,required.filter(id => priceMatch(units[id].cost)).length);
    if (!within(cost => cost === 3,level <= 4 ? 1 : level === 5 ? 2 : level === 6 ? 4 : 10)) return false;
    if (!within(cost => cost === 4,level <= 6 ? 0 : level === 7 ? 2 : 10)) return false;
    if (!within(cost => cost >= 5,level <= 7 ? 0 : level === 8 ? 2 : 4)) return false;
    return !board.some(row => row.unit === "da_akalikda19") || !board.some(row => row.unit === "da_akali_truedamage19");
  };
  const score = board => {
    const report = evaluate(board.map(row => makeState(row.unit,row.star)));
    const ids = new Set(board.map(row => row.unit));
    const tanks = board.filter(row => role(row.unit).tank).length;
    const damage = board.filter(row => !role(row.unit).tank).length;
    let value = 0;
    for (const id of protectedIds) value += Number(ids.has(id)) * 100;
    value += Math.min(level >= 6 ? 2 : 1,tanks) * 38 + Math.min(2,damage) * 25;
    for (const row of board) {
      const unit = units[row.unit];
      const unitRole = role(row.unit);
      const active = report.filter(entry => entry.active && !entry.unique && entry.members.includes(row.unit));
      const useful = active.filter(entry => !["da_manager19","da_collab19","da_heartsteel19"].includes(entry.id));
      const synergy = useful.map(entry => 1 + traits[entry.id].levels.indexOf(entry.active)).sort((a,b) => b-a).slice(0,2);
      const coreWeight = protectedIds.has(row.unit) ? 4 : 1;
      value += synergy.reduce((sum,step) => sum + Math.min(3,step) * 5,0) * coreWeight;
      value += Math.min(unit.cost,5) * (late ? 7 : 3) + Number(finalIds.has(row.unit)) * (late ? 14 : 6) +
        Number(opener.includes(row.unit)) * (late ? 0 : 12) + Number(prior.has(row.unit)) * 5;
      if (unitRole.tank && tanks > Math.ceil(level / 2)) value -= 20;
      if (row.copy && !comp.requirement?.includes("Cặp Đôi")) value -= 40;
    }
    return value;
  };
  if (!valid(seeded)) return [];
  let beam = [{board:seeded,score:score(seeded)}];
  const finished = [];
  for (let depth = seeded.length; depth < level; depth++) {
    const seen = new Set();
    const next = [];
    for (const state of beam) {
      if (size(state.board) === level) { finished.push(state); continue; }
      for (const row of choices) {
        const already = state.board.filter(member => member.unit === row.unit).length;
        if (already >= (row.copy ? 2 : 1) || row.copy && !already) continue;
        const board = [...state.board,row];
        const key = board.map(member => member.unit).sort().join("|");
        if (seen.has(key) || !valid(board)) continue;
        seen.add(key);
        next.push({board,score:score(board)});
      }
    }
    beam = next.sort((a,b) => b.score-a.score).slice(0,40);
    if (!beam.length) break;
  }
  return [...finished,...beam].filter(state => size(state.board) === level)
    .sort((a,b) => b.score-a.score)[0]?.board || [];
}

function compLevelEquip(comp,board,core,level,source) {
  const finalIds = new Set(source.map(row => row.unit));
  const gear = new Map();
  for (const row of source) if (row.items.length && !gear.has(row.unit)) gear.set(row.unit,row.items);
  const allocated = new Set();
  return board.map(row => {
    let equipped = [];
    if (!allocated.has(row.unit)) {
      if (finalIds.has(row.unit)) equipped = gear.get(row.unit) || [];
      if (!equipped.length && [core.carry,core.tank].includes(row.unit)) {
        const owner = row.unit === core.carry ? core.main : core.nativeTank;
        equipped = core.gear.get(row.unit)?.items.map(record => boardItem(record.id)) || gear.get(owner) || [];
        // A holder receives normal items, never a required emblem silently.
        equipped = equipped.filter(id => referenceForBoardItem(id)?.kind === "gear").slice(0,level <= 5 ? 2 : 3);
      }
      allocated.add(row.unit);
    }
    return {...row,items:[...equipped],position:undefined};
  });
}

function compLevelPosition(board,source,role=previewUnitRole) {
  const used = new Set();
  return board.map(row => {
    const authored = source.find(member => member.unit === row.unit && !used.has(member.position));
    const frontline = role(row.unit).tank || role(row.unit).melee ||
      (window.CHAMPION_DETAILS.byId[row.unit]?.stats?.range || 1) <= 2;
    const order = frontline ? compLevelFront : compLevelBack;
    const position = authored?.position ?? order.find(cell => !used.has(cell));
    used.add(position);
    return {...row,position};
  });
}

function compLevelPlans(comp) {
  const key = compLevelIdentity(comp);
  if (compLevelCache.has(key)) return compLevelCache.get(key);
  const source = compLevelSourceBoard(comp);
  const sourceLevel = boardSize(source.map(row => makeState(row.unit)));
  const eight = comp.levelNine && compWithBoard(comp,comp.selectedBoard,"8");
  const authoredEight = eight && boardSize(eight.roster.map(row => makeState(row.unit))) === 8 ? eight : null;
  const opener = previewStarterSlots(comp,compOpener(comp)?.examples?.[comp.id] || compOpener(comp)?.slots || []).filter(id => units[id]);
  const plans = [];
  let previous;
  for (let level = 4; level <= Math.max(9,sourceLevel); level++) {
    const core = compLevelCore(comp,level,opener);
    let roster;
    let authored = false;
    if (level === sourceLevel) { roster = source; authored = true; }
    else if (level === 8 && authoredEight) { roster = compLevelSourceBoard(authoredEight); authored = true; }
    else if (level === 9 && comp.levelNine?.roster?.length) {
      roster = compLevelSourceBoard({...comp,roster:comp.levelNine.roster}); authored = true;
    } else {
      roster = compLevelSearch(comp,level,source,opener,core,previous);
      roster = compLevelPosition(compLevelEquip(comp,roster,core,level,source),source);
    }
    const removed = previous ? previewLineupDifference(previous.map(row => row.unit),roster.map(row => row.unit)) : [];
    const added = previous ? previewLineupDifference(roster.map(row => row.unit),previous.map(row => row.unit)) : [];
    plans.push({level,roster,core,authored,removed,added});
    previous = roster;
  }
  compLevelCache.set(key,plans);
  return plans;
}

function compLevelNote(comp,plan) {
  const rollLevel = {reroll1:5,reroll12:5,reroll2:6,reroll23:6,reroll3:7}[comp.pace];
  if (rollLevel && plan.level < rollLevel) return "Giữ các cặp và lợi tức. Ưu tiên tướng 2★ đang có để giữ máu, chưa roll sâu.";
  if (rollLevel && plan.level === rollLevel) return "Ổn định carry và tank 2★, rồi dùng lợi tức tìm mốc 3★. Hoàn tất chủ lực trước khi lên cấp tiếp.";
  if (rollLevel && plan.level > rollLevel) return "Chỉ lên cấp sau khi đã đủ mốc sao của bài. Giữ người cầm đồ, thêm hệ và chống chịu.";
  if (plan.level <= 6) return "Dùng khung giữ đồ, ưu tiên quân 2★. Không bán bàn đang mạnh chỉ để đổi đúng từng quân mẫu.";
  if (plan.level === 7) return "Thêm hàng trước và giữ máu. Chỉ roll vừa đủ ổn định, dành tiền tìm chủ lực ở cấp 8.";
  return comp.pace === "fast9" && plan.level === 8 ? "Dùng bàn này giữ máu, chỉ lên 9 khi còn tiền roll. Có chủ lực 4 vàng 2★ hãy dùng ngay." :
    "Roll nâng chủ lực và tank trước; thay quân giữ đồ khi đã có người nhận đủ mạnh. Giữ các mốc hệ của bài.";
}

function compLevelContent(comp,plan) {
  const {roster,core} = plan;
  if (!roster.length) return '<p class="comp-level-empty">Chưa có khung phù hợp ở cấp này. Giữ bàn 2★ đang có và xem cấp kế tiếp.</p>';
  const states = roster.map(row => ({...makeState(row.unit,row.star),extraEmblems:[...(row.grantedTraits || []),...row.items.map(editorTraitForItem).filter(Boolean)]}));
  const active = evaluate(states).filter(entry => entry.active);
  const unlocks = [...new Set(roster.map(row => row.unit))].filter(id => units[id].unlock);
  const transfers = [[core.carry,core.main],[core.tank,core.nativeTank]].filter(([holder,owner]) => holder && owner &&
    holder !== owner && roster.some(row => row.unit === holder));
  const names = ids => ids.map(id => tierPreviewUnit(id)).join("");
  return '<div class="comp-level-meta"><b>Cấp ' + plan.level + '</b><span>' + (plan.authored ? 'Bàn của bài đang xem' : 'Khung chuyển cấp gợi ý') +
    '</span></div><div class="comp-level-roster">' + roster.map(row => tierPreviewUnit(row.unit,{
      items:row.items.map(referenceForBoardItem).filter(Boolean),goal:row.star > 1 ? {star:row.star} : undefined,
      itemLabel:plan.authored ? "Đồ trên bàn của bài" : "Đồ giữ máu gợi ý"
    })).join("") + '</div><div class="comp-level-traits">' + active.map(entry => traitBadge(entry)).join("") + '</div>' +
    '<p class="comp-level-note">' + esc(compLevelNote(comp,plan)) + '</p>' +
    (transfers.length ? '<div class="comp-level-transfers">' + transfers.map(([holder,owner]) => '<span>' +
      portrait(holder,28) + '<span>Giữ đồ cho <b>' + esc(unitLabel(owner)) + '</b></span></span>').join("") + '</div>' : '') +
    (plan.added.length || plan.removed.length ? '<div class="comp-level-changes">' +
      (plan.removed.length ? '<div><small>Rút từ cấp trước</small>' + names(plan.removed) + '</div>' : '') +
      (plan.added.length ? '<div><small>Thêm vào</small>' + names(plan.added) + '</div>' : '') + '</div>' : '') +
    (unlocks.length ? '<details class="comp-level-unlocks"><summary>Tướng cần mở (' + unlocks.length + ')</summary>' +
      unlocks.map(id => '<p><b>' + esc(unitLabel(id)) + '</b> · ' + esc(comp.unlockNotes?.[id] || unlockText(id)) + '</p>').join("") + '</details>' : '') +
    '<details class="comp-level-position"><summary>Xem vị trí gợi ý</summary><div class="comp-tactics">' + boardMarkup(roster,[],{}) + '</div></details>' +
    '<div class="comp-level-actions">' + teamPlannerButton(roster.map(row => row.unit)) +
    '<button type="button" class="btn" data-comp-level-edit="' + plan.level + '">Chỉnh bàn cấp ' + plan.level + '</button></div>';
}

function compLevelsPanel(comp) {
  if (comp.selectedStage === "smeech") return "";
  const key = compLevelIdentity(comp);
  const plans = compLevelPlans(comp);
  const selected = compLevelSelections.get(key) || Math.min(10,boardSize(comp.roster.map(row => makeState(row.unit)))) || 8;
  const current = plans.find(plan => plan.level === selected) || plans[0];
  return '<section class="sheet-panel comp-level-panel" id="sheet-levels"><div class="comp-level-heading"><h3>Đội hình theo cấp</h3>' +
    '<span>Giữ đúng hướng bài</span></div><p class="comp-level-intro">Chọn cấp để xem tướng, người giữ đồ và cách nối sang bàn cuối. ' +
    'Khung chuyển cấp là gợi ý biên soạn từ đội mở đầu và bàn của bài.</p><div class="comp-level-tabs" role="group" aria-label="Chọn cấp đội hình">' +
    plans.map(plan => '<button type="button" data-comp-level="' + plan.level + '" aria-pressed="' + (plan === current) + '">Cấp ' + plan.level + '</button>').join("") +
    '</div><div class="comp-level-content" aria-live="polite">' + compLevelContent(comp,current) + '</div></section>';
}

document.addEventListener("click",event => {
  const button = event.target.closest("[data-comp-level],[data-comp-level-edit]");
  if (!button || !ui.detail) return;
  const page = $("#comp-detail");
  const comp = compWithBoard(catalogueById[ui.detail],page.dataset.selectedBoard,page.dataset.selectedStage,
    page.dataset.selectedSubstitutions?.split("+"));
  const level = Number(button.dataset.compLevel || button.dataset.compLevelEdit);
  const plan = compLevelPlans(comp).find(row => row.level === level);
  if (!plan) return;
  if (button.dataset.compLevel) {
    compLevelSelections.set(compLevelIdentity(comp),level);
    const panel = button.closest(".comp-level-panel");
    panel.querySelectorAll("[data-comp-level]").forEach(control => control.setAttribute("aria-pressed",String(control === button)));
    panel.querySelector(".comp-level-content").innerHTML = compLevelContent(comp,plan);
  } else {
    const key = compDetailHash(comp);
    const state = compEditorStates.get(key);
    if (!state) return;
    editorRemember({state});
    state.board = plan.roster.map(row => ({...makeState(row.unit,row.star),position:row.position,items:[...row.items],
      ...(row.grantedTraits?.length ? {editorGrantedTraits:[...row.grantedTraits],extraEmblems:[...row.grantedTraits]} : {})}));
    state.collab = new Set();
    state.status = "Đã nạp bàn cấp " + level + ". Bạn có thể xếp tự do.";
    boardEditorSelections.get(state).pick = null;
    mountCompBoardEditor(comp);
    const editor = $("#sheet-editor");
    editor.open = true;
    editor.scrollIntoView({behavior:"smooth",block:"start"});
  }
});
