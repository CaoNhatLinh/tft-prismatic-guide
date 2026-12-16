"use strict";

function fitTransitionBoard(row,level,previous,selected) {
  const {comp} = row;
  const reference = compLevelPlans(comp).find(plan => plan.level === level);
  if (!reference) return null;
  const opener = previewStarterSlots(comp,compOpener(comp)?.examples?.[comp.id] || compOpener(comp)?.slots || [])
    .filter(id => units[id]);
  const core = compLevelCore(comp,level,opener);
  const required = fitDraft.keep;
  const feasible = (id) => (units[id].unlock?.level || 0) <= level &&
    (!units[id].unlock || fitUnlocked(id));
  const fits = board => boardSize(board.map(row => makeState(row.unit))) === level &&
    board.every(member => feasible(member.unit)) &&
    required.every(id => board.some(member => member.unit === id));
  const alternatives = [];
  const add = (board,preferredCarry) => {
    if (!fits(board)) return;
    const carry = board.some(member => member.unit === preferredCarry) ? preferredCarry :
      board.find(member => member.items.length && !fitRoles(member.unit).tank)?.unit ||
      board.find(member => !fitRoles(member.unit).tank)?.unit;
    if (carry) alternatives.push(fitApplyInventory({...comp,carries:[carry]},board,selected));
  };
  add(reference.roster,reference.core.carry);
  const target = row.roster.filter(member => feasible(member.unit));
  if (required.some(id => !feasible(id))) return null;
  const canUse = core.canUse;
  core.canUse = id => feasible(id) && (canUse(id) || required.includes(id));
  if (core.carry && !core.canUse(core.carry)) core.carry = undefined;
  if (core.tank && !core.canUse(core.tank)) core.tank = undefined;
  const roster = compLevelSearch(comp,level,target,opener,core,previous?.roster,{required,role:fitRoles});
  if (roster.length) {
    const equipped = compLevelEquip(comp,roster,core,level,target);
    add(compLevelPosition(equipped,target,fitRoles),core.carry);
  }
  const score = board => {
    const kept = row.roster.filter(member => board.roster.some(current => current.unit === member.unit)).length;
    const ready = board.roster.reduce((sum,member) => sum + Math.min(3,fitCopies(member.unit)),0);
    const carried = board.roster.filter(member => previous?.roster.some(prior => prior.unit === member.unit)).length;
    const tanks = board.profile.tankCount;
    return board.profile.combat + kept*3 + ready*2 + carried*2 + board.used.length*4 - Math.max(0,2-tanks)*18;
  };
  const standard = alternatives.sort((a,b) => score(b) - score(a))[0];
  if (!standard) return null;
  const temporary = level <= 8 && fitDraft.stage <= 4 && fitDraft.hp >= 30 && standard.profile.collab < 3 ?
    fitEarlyCollab(row,{...reference,core,roster:standard.roster},selected,level,required) : null;
  const collabWorthUsing = temporary && (level <= 6 || row.rollTargets.some(target =>
    fitUsableCollab().includes(target.id) && fitCopies(target.id) < 9)) &&
    score(temporary) >= score(standard) * .91;
  return {...(collabWorthUsing ? temporary : standard),level,temporary:Boolean(collabWorthUsing),core};
}

function fitTransitionSteps(row,selected) {
  const steps = [];
  for (let level = Math.min(fitDraft.level,row.level); level < row.level; level++) {
    const step = fitTransitionBoard(row,level,steps.findLast(entry => entry.roster),selected);
    steps.push(step || {level,unavailable:true});
  }
  const roster = fitRerollDestination(row);
  const targetNeedsThree = roster.some((member,index) => member.star > row.roster[index].star);
  if (fitDraft.level === row.level && targetNeedsThree) {
    const ready = row.practical.locked.length ? fitTransitionBoard(row,row.level,null,selected) : row;
    if (ready) steps.push({...ready,stabilizing:true});
  }
  steps.push({...row,roster,final:true});
  return steps;
}

function fitGearHolders(board) {
  const holders = new Map();
  for (const member of board?.roster || []) {
    for (const id of member.items) {
      const record = referenceForBoardItem(id);
      if (!record) continue;
      const placed = holders.get(record.id) || [];
      placed.push({unit:member.unit,record});
      holders.set(record.id,placed);
    }
  }
  return holders;
}

function fitTransitionTransfers(previous,next) {
  const result = [];
  const old = fitGearHolders(previous);
  for (const [id,after] of fitGearHolders(next)) {
    const before = [...(old.get(id) || [])];
    const receivers = after.filter(holder => {
      const index = before.findIndex(member => member.unit === holder.unit);
      if (index < 0) return true;
      before.splice(index,1);
      return false;
    });
    for (const [i,holder] of receivers.entries()) {
      if (before[i]) result.push({...holder,from:before[i].unit});
    }
  }
  return result;
}

function fitTransitionFallback(step,previous) {
  const carry = step.profile.main;
  const tank = step.profile.tankId;
  const previousCarry = previous?.profile.main;
  const previousTank = previous?.profile.tankId;
  const names = new Set(step.roster.map(member => member.unit));
  const usable = id => id && !names.has(id) && (units[id].unlock?.level || 0) <= step.level &&
    (!units[id].unlock || fitDraft.units.includes(id) || previous?.roster.some(member => member.unit === id));
  const backup = (id,prior) => usable(prior) ? prior : fitDraft.units.filter(usable)
    .filter(unit => previewCanHoldGear(unit,id) && fitCopies(unit) >= 3)
    .sort((a,b) => Number(fitRoles(b).tank === fitRoles(id).tank) - Number(fitRoles(a).tank === fitRoles(id).tank) ||
      fitCopies(b) - fitCopies(a))[0];
  const alternatives = [[carry,backup(carry,previousCarry)],[tank,tank && backup(tank,previousTank)]]
    .filter(([unit,alternate]) => unit && alternate && unit !== alternate);
  if (!alternatives.length) return "";
  return '<p class="fit-step-fallback">' + alternatives.map(([unit,alternate]) =>
    'Chưa có <b>' + esc(unitLabel(unit)) + '</b> hoặc chưa đủ sao thì tiếp tục dùng <b>' +
    esc(unitLabel(alternate)) + '</b>.').join(" ") + '</p>';
}

function fitTransitionMarkup(row,selected) {
  const steps = fitTransitionSteps(row,selected);
  const names = ids => ids.map(unitLabel).join(", ");
  return '<div class="fit-transition"><h4>Lộ trình chuyển bài</h4>' + steps.map((step,index) => {
    if (step.unavailable) return '<p class="fit-current-board"><b>Cấp ' + step.level +
      '</b> · Chưa tìm được bàn đủ ô và giữ tất cả tướng đã chọn. Giữ bàn đang dùng rồi xem cấp tiếp theo.</p>';
    const previous = steps.slice(0,index).findLast(entry => entry.roster);
    const after = step.roster.map(member => member.unit);
    const before = previous?.roster.map(member => member.unit) || [];
    const added = previous ? previewLineupDifference(after,before) : [];
    const removed = previous ? previewLineupDifference(before,after) : [];
    const transfers = fitTransitionTransfers(previous,step);
    const holder = step.roster.find(member => member.unit === step.profile.main);
    const tank = step.roster.find(member => member.unit === step.profile.tankId && member !== holder);
    const active = step.final ? fitBoardReport(step.roster).filter(entry => entry.active) : step.profile.active;
    const collab = active.find(entry => entry.id === fitSearchCollabTrait)?.active || 0;
    const collabText = collab >= 3 ? 'Giữ Collab ' + collab + ' với ' + names(after.filter(id => fitUsableCollab().includes(id) || id === "da_sona19")) + '.' :
      previous?.profile.collab >= 3 ? 'Bỏ mốc Collab ở cấp này để chuyển sang dàn chiến đấu.' : "";
    const notes = [collabText, transfers.length ?
      'Chỉ chuyển đồ khi người nhận đủ sao. Nếu chưa tìm được, giữ người cầm đồ ở bàn trước.' : ""].filter(Boolean);
    const goals = step.roster.filter(member => !member.copy && member.star > 1)
      .map(member => ({id:member.unit,star:member.star,priority:"upgrade"}));
    const title = step.final && row.rerollPlan.omitted.length ? 'Bàn chuyển tiếp' :
      step.final ? row.rerollPlan.required.length ? 'Bàn chốt 3★' : 'Bàn đích' :
      step.stabilizing ? 'Bàn giữ máu' : step.temporary ? 'Giữ máu với Collab' : 'Bàn chuyển tiếp';
    return '<details class="fit-current-board fit-step"' + (!previous ? ' open' : '') + '><summary>Cấp ' + step.level +
      ' · ' + title + '</summary>' +
      ((removed.length || added.length) ? '<div class="fit-step-moves">' +
        (removed.length ? '<span><b>Rút</b> ' + esc(names(removed)) + '</span>' : '') +
        (added.length ? '<span><b>Thêm</b> ' + esc(names(added)) + '</span>' : '') + '</div>' : '') +
      ([holder,tank].some(Boolean) ? '<div class="fit-step-holders">' + [holder,tank].filter(Boolean).map(member =>
        tierPreviewUnit(member.unit,{items:member.items.map(referenceForBoardItem).filter(Boolean),
          goal:member.star > 1 ? {star:member.star} : undefined})).join("") + '</div>' : '') +
      (transfers.length ? '<ul class="fit-step-transfers">' + transfers.map(({record,from,unit}) => '<li>' +
        tierPreviewItem(record,24) + '<span>' + esc(unitLabel(from)) + ' → <b>' + esc(unitLabel(unit)) + '</b></span></li>').join("") + '</ul>' : '') +
      (notes.length ? '<p>' + esc(notes.join(" ")) + '</p>' : '') +
      fitTransitionFallback(step,previous) +
      '<div class="comp-tactics">' + boardMarkup(step.roster,goals,{}) + '</div>' +
      '<div class="fit-step-traits">' + active.filter(entry => !entry.unique).map(entry => traitBadge(entry,{progress:true})).join("") + '</div>' +
      teamPlannerButton(after) + '</details>';
  }).join("") + '</div>';
}
