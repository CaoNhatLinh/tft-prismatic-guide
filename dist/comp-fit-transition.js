"use strict";

function fitTransitionBoard(row,level,previous,selected) {
  const {comp} = row;
  const reference = compLevelPlans(comp).find(plan => plan.level === level);
  if (!reference) return null;
  const opener = previewStarterSlots(comp,compOpener(comp)?.examples?.[comp.id] || compOpener(comp)?.slots || [])
    .filter(id => units[id]);
  const {urgent,spendable} = fitPracticalPressure();
  const observed = fitDraft.units.length > 0;
  const immediate = observed && level === fitDraft.level;
  const owns = id => fitKnownCopies(id) > 0;
  const main = row.profile.main;
  const partner = row.ownedPartner;
  const bridgeCarry = partner && owns(partner) && !fitRoles(partner).tank && !owns(main) ? partner : undefined;
  const capUnits = new Set(row.roster.map(member => member.unit));
  const gearHolder = !owns(main) && row.route?.holder;
  const temporaryItems = gearHolder ? (row.roster.find(member => member.unit === main)?.items || [])
    .filter(id => referenceForBoardItem(id)?.kind === "gear") : [];
  const feasible = id => {
    const unit = units[id];
    const tier = Math.min(unit.cost,5) - 1;
    const stocked = fitShopBags[tier] > fitOpponentCopies(id);
    const shop = (fitShopRates[level]?.[tier] || 0) > 0;
    const available = owns(id) || fitUnlockStatus(id) === "new" || (stocked && shop);
    return (unit.unlock?.level || 0) <= level && (!unit.unlock || fitUnlocked(id)) && available &&
      (!bridgeCarry || owns(id) || unit.cost <= 3 ||
        capUnits.has(id) && unit.cost <= (level <= 6 ? 3 : level === 7 ? 4 : 5));
  };
  const owned = fitDraft.units.filter(feasible);
  const starters = [...new Set([...owned,...opener])];
  const core = compLevelCore(comp,level,starters);
  const required = [...new Set([...fitDraft.keep,bridgeCarry,gearHolder].filter(Boolean))];
  const fits = board => boardSize(board.map(row => makeState(row.unit))) === level &&
    board.every(member => feasible(member.unit)) &&
    required.every(id => board.some(member => member.unit === id));
  const alternatives = [];
  const add = (board,preferredCarry) => {
    if (!fits(board)) return;
    const carry = board.some(member => member.unit === preferredCarry) ? preferredCarry :
      board.find(member => member.items.length && !fitRoles(member.unit).tank)?.unit ||
      board.find(member => !fitRoles(member.unit).tank)?.unit;
    if (!carry) return;
    const modeled = board.map(member => ({...member,
      star:(immediate && !member.copy) || bridgeCarry || gearHolder ? 1 : member.star,
      items:member.unit === gearHolder && temporaryItems.length ? [...temporaryItems] : member.items
    }));
    const applied = fitApplyInventory({...comp,carries:[carry]},modeled,selected,{temporaryHolder:gearHolder});
    alternatives.push(applied);
    return applied;
  };
  add(reference.roster,bridgeCarry || reference.core.carry);
  const target = row.roster.filter(member => feasible(member.unit));
  if (required.some(id => !feasible(id))) return null;
  const canUse = core.canUse;
  core.canUse = id => feasible(id) && (canUse(id) || owned.includes(id) || required.includes(id));
  core.carry = bridgeCarry || gearHolder || (owned.includes(main) ? main : core.carry);
  if (core.carry && !core.canUse(core.carry)) core.carry = undefined;
  if (core.tank && !core.canUse(core.tank)) core.tank = undefined;
  const candidates = [...target,...owned.filter(id => !target.some(member => member.unit === id))
    .map(unit => ({unit,star:1,items:[]}))];
  const search = (source,setup,pins) => {
    const roster = compLevelSearch(comp,level,source,starters,setup,previous?.roster,{required:pins,role:fitRoles});
    if (!roster.length) return;
    const equipped = compLevelEquip(comp,roster,setup,level,target);
    add(compLevelPosition(equipped,target,fitRoles),setup.carry);
  };

  search(candidates,core,required);
  if (immediate && owned.length) {
    const playerValue = id => fitProjectedStar(id,1)*6 + units[id].cost*2 +
      Number(capUnits.has(id))*3 + Number(opener.includes(id))*2;
    const strongest = candidates => [...candidates].sort((a,b) => playerValue(b)-playerValue(a))[0];
    const carry = bridgeCarry || gearHolder || (owned.includes(main) ? main :
      strongest(owned.filter(id => !fitRoles(id).tank && previewCanHoldGear(id,main))));
    const frontline = owned.filter(id => id !== carry && fitRoles(id).tank);
    const tank = strongest(frontline);
    const setup = {...core,carry:carry || core.carry,tank:tank || core.tank};
    const pins = [...required];
    const priority = [setup.carry,setup.tank,strongest(frontline.filter(id => id !== tank)),
      ...owned.sort((a,b) => playerValue(b)-playerValue(a))].filter(id => owned.includes(id));
    for (const id of priority) {
      if (!pins.includes(id) && boardSize([...pins,id].map(id => makeState(id))) <= level) pins.push(id);
    }
    const playerBoard = candidates.filter(member => pins.includes(member.unit));
    search(playerBoard,setup,pins);
  }
  const score = board => {
    const kept = row.roster.filter(member => board.roster.some(current => current.unit === member.unit)).length;
    const retained = board.roster.filter(member => owns(member.unit));
    const ready = retained.reduce((sum,member) => sum + Math.min(3,fitKnownCopies(member.unit)),0);
    const purchase = observed ? board.roster.filter(member => !owns(member.unit))
      .reduce((sum,member) => sum + units[member.unit].cost,0) : 0;
    const carried = board.roster.filter(member => previous?.roster.some(prior => prior.unit === member.unit)).length;
    const tanks = board.profile.tankCount;
    const purchaseWeight = immediate ? 1 + Number(urgent) : .35;
    const purchasePenalty = purchase*purchaseWeight + Math.max(0,purchase-spendable)*(immediate ? 3 : 1);
    return board.profile.combat + kept*3 + ready*(bridgeCarry || immediate ? 5 : 2) +
      retained.length*(immediate ? 4 : 0) + carried*2 + board.used.length*4 -
      Math.max(0,2-tanks)*18 - purchasePenalty;
  };
  const standard = alternatives.sort((a,b) => score(b) - score(a))[0];
  if (!standard) return null;
  const collabCore = {...core,carry:standard.profile.main,tank:standard.profile.tankId};
  const collabBoard = level <= 8 && fitDraft.stage <= 4 && fitDraft.hp >= 30 && standard.profile.collab < 3 ?
    fitEarlyCollab(row,{...reference,core:collabCore,roster:standard.roster},selected,level,required) : null;
  const temporary = collabBoard && add(collabBoard.roster,bridgeCarry || gearHolder || collabBoard.profile.main);
  const collabGroup = new Set(fitUsableCollab());
  const usefulDrop = temporary && (row.economy?.targets || row.rollTargets || []).some(target =>
    target.missing && !target.blocked && fitTargetCollabChance(target,collabGroup)?.packageRate > 0);
  const collabWorthUsing = temporary?.profile.collab >= 3 && (level <= 6 || usefulDrop) &&
    temporary.profile.tankCount >= standard.profile.tankCount &&
    score(temporary) >= score(standard) * (urgent ? 1 : .91);
  return {...(collabWorthUsing ? temporary : standard),level,temporary:Boolean(collabWorthUsing),core,bridgeCarry,gearHolder};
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
    (!units[id].unlock || fitUnlocked(id)) && (fitKnownCopies(id) || previous?.roster.some(member => member.unit === id));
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

function fitVayneUnlockNote(row) {
  const vayne = "da_vayne19";
  if (fitUnlocked(vayne) || !row.roster.some(member => member.unit === vayne) || !row.ownedPartner) return "";
  const neededTraits = new Set(units[vayne].traits);
  const matching = [...new Set(fitDraft.units)].filter(id => units[id].traits.some(trait => neededTraits.has(trait)));
  const ownedStars = matching.map(id => [id,fitProjectedStar(id,1)]);
  const total = ownedStars.reduce((stars,[,value]) => stars + value,0);
  const fillers = ["da_varus19","da_camille19","da_draven19","da_swain19"]
    .filter(id => !matching.includes(id)).slice(0,Math.max(0,5-total));
  const progress = ownedStars.length ? "Đang có " + Math.min(total,5) + "/5 sao từ " +
    ownedStars.map(([id,star]) => unitLabel(id) + " " + star + "★").join(", ") + "." : "";
  const next = fillers.length ? " Có thể thêm " + fillers.map(unitLabel).join(", ") + " hoặc ghép sao quân đang có." : "";
  return '<p class="fit-step-fallback"><b>Mở Vayne từ cấp 7</b> · Bày đủ tổng 5 sao từ các tướng Rock hoặc Xạ Thuật Sư khác nhau trong giao tranh. ' +
    esc(progress + next) + '</p>';
}

function fitTransitionMarkup(row,selected) {
  const steps = fitTransitionSteps(row,selected);
  const names = ids => ids.map(unitLabel).join(", ");
  return '<div class="fit-transition"><h4>Lộ trình chuyển bài</h4>' + fitVayneUnlockNote(row) + steps.map((step,index) => {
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
    const carryNote = step.bridgeCarry ? "Dùng " + unitLabel(step.bridgeCarry) +
      " giữ sát thương trong lúc chờ mua " + unitLabel(row.profile.main) + "." : "";
    const itemHolder = step.roster.find(member => member.unit === step.gearHolder && member.items.length);
    const gearNote = itemHolder ? unitLabel(itemHolder.unit) + " giữ đồ " + unitLabel(row.profile.main) + "." : "";
    const missingNow = !step.final && step.level === fitDraft.level && fitDraft.units.length ?
      after.filter(id => !fitKnownCopies(id)) : [];
    const purchase = missingNow.reduce((sum,id) => sum + units[id].cost,0);
    const purchaseNote = missingNow.length ? "Cần mua thêm " + names(missingNow) +
      " (" + purchase + " vàng tiền tướng)." : "";
    const holders = [...new Set([holder,itemHolder,tank].filter(Boolean))];
    const notes = [purchaseNote,collabText,carryNote,gearNote,transfers.length ?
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
      (holders.length ? '<div class="fit-step-holders">' + holders.map(member =>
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
