"use strict";

function fitTransitionBoard(row,level,previous,selected) {
  const {comp} = row;
  const reference = compLevelPlans(comp).find(plan => plan.level === level);
  if (!reference) return null;
  const opener = previewStarterSlots(comp,compOpener(comp)?.examples?.[comp.id] || compOpener(comp)?.slots || [])
    .filter(id => units[id]);
  const core = compLevelCore(comp,level,opener);
  const alternatives = [fitApplyInventory({...comp,carries:[reference.core.carry || fitMain(comp)]},reference.roster,selected)];
  const feasible = (id) => (units[id].unlock?.level || 0) <= level &&
    (!fitSearchRareUnlocks.has(units[id].name) || fitDraft.units.includes(id));
  const target = row.roster.filter(member => feasible(member.unit));
  if (level >= 6) {
    const canUse = core.canUse;
    core.canUse = id => canUse(id) && feasible(id);
    const roster = compLevelSearch(comp,level,target,opener,core,previous?.roster);
    if (roster.length) {
      const equipped = compLevelEquip(comp,roster,core,level,target);
      alternatives.push(fitApplyInventory({...comp,carries:[core.carry || fitMain(comp)]},
        compLevelPosition(equipped,target),selected));
    }
  }
  const score = board => {
    const kept = row.roster.filter(member => board.roster.some(current => current.unit === member.unit)).length;
    const ready = board.roster.reduce((sum,member) => sum + Math.min(3,fitCopies(member.unit)),0);
    const carried = board.roster.filter(member => previous?.roster.some(prior => prior.unit === member.unit)).length;
    const tanks = board.profile.tankCount;
    return board.profile.combat + kept*3 + ready*2 + carried*2 + board.used.length*4 - Math.max(0,2-tanks)*18;
  };
  const standard = alternatives.sort((a,b) => score(b) - score(a))[0];
  const temporary = level <= 8 && fitDraft.stage <= 4 && fitDraft.hp >= 30 && standard.profile.collab < 3 ?
    fitEarlyCollab(row,{...reference,roster:standard.roster},selected,level) : null;
  const collabWorthUsing = temporary && (level <= 6 || row.rollTargets.some(target =>
    fitDraft.collab.includes(target.id) && fitCopies(target.id) < 9)) &&
    score(temporary) >= score(standard) * .91;
  return {...(collabWorthUsing ? temporary : standard),level,temporary:Boolean(collabWorthUsing),core};
}

function fitTransitionSteps(row,selected) {
  const steps = [];
  for (let level = Math.min(fitDraft.level,row.level); level < row.level; level++) {
    const step = fitTransitionBoard(row,level,steps.at(-1),selected);
    if (step?.roster.length) steps.push(step);
  }
  steps.push({...row,final:true});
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
    const previous = steps[index-1];
    const after = step.roster.map(member => member.unit);
    const before = previous?.roster.map(member => member.unit) || [];
    const added = previous ? previewLineupDifference(after,before) : [];
    const removed = previous ? previewLineupDifference(before,after) : [];
    const transfers = fitTransitionTransfers(previous,step);
    const holder = step.roster.find(member => member.unit === step.profile.main);
    const tank = step.roster.find(member => member.unit === step.profile.tankId && member !== holder);
    const collab = step.profile.collab;
    const collabText = collab >= 3 ? 'Giữ Collab ' + collab + ' với ' + names(after.filter(id => fitDraft.collab.includes(id) || id === "da_sona19")) + '.' :
      previous?.profile.collab >= 3 ? 'Bỏ mốc Collab ở cấp này để chuyển sang dàn chiến đấu.' : "";
    const notes = [collabText, transfers.length ?
      'Chỉ chuyển đồ khi người nhận đủ sao. Nếu chưa tìm được, giữ người cầm đồ ở bàn trước.' : ""].filter(Boolean);
    return '<details class="fit-current-board fit-step"' + (!index ? ' open' : '') + '><summary>Cấp ' + step.level +
      ' · ' + (step.final ? 'Bàn đích' : step.temporary ? 'Giữ máu với Collab' : 'Bàn chuyển tiếp') + '</summary>' +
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
      '<div class="comp-tactics">' + boardMarkup(step.roster,[],{}) + '</div>' +
      '<div class="fit-step-traits">' + step.profile.active.filter(entry => !entry.unique).map(entry => traitBadge(entry)).join("") + '</div>' +
      teamPlannerButton(after) + '</details>';
  }).join("") + '</div>';
}
