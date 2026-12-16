"use strict";

function fitPracticalPressure() {
  const spendable = Math.max(0,fitDraft.gold - (fitDraft.reserve ?? 20));
  const behind = fitDraft.pressure === "behind";
  const urgent = fitDraft.hp <= 35 || behind ||
    (fitDraft.stage >= 4 && fitDraft.hp <= 50 && spendable <= 15);
  const weight = Math.min(1,Math.max(0,(60-fitDraft.hp)/50)*.65 +
    Math.max(0,(30-spendable)/30)*.2 + Number(fitDraft.stage >= 4)*.1 + Number(behind)*.55);
  return {spendable,urgent,weight};
}

function fitPractical(row) {
  const {spendable,urgent,weight} = fitPracticalPressure();
  const {roster,profile,economy} = row;
  const path = fitUnlockPath(row);
  const groups = new Map();
  for (const member of roster) {
    const current = groups.get(member.unit) || [];
    current.push(member);
    groups.set(member.unit,current);
  }

  const main = profile.main;
  const tank = economy.targets.find(target =>
    target.id !== main && profile.units.some(unit => unit.id === target.id && unit.tank))?.id || profile.tankId;
  const keyUnits = new Set([main,tank,...row.comp.carries.filter(id =>
    groups.get(id)?.some(member => member.items.length >= 2))].filter(Boolean));
  const observedRoster = fitDraft.units.length > 0;
  const locked = [];
  const coreLocked = [];
  const blocked = [];
  const missingUnits = [];
  let ownedSlots = 0;
  let missingCopies = 0;
  let purchase = 0;
  let upgrades = 0;
  let readyCore = 0;
  let upgradedTanks = 0;
  let upgradedCarries = 0;
  let shopPressure = 0;
  for (const [id,members] of groups) {
    const copies = fitKnownCopies(id);
    const unit = units[id];
    const core = keyUnits.has(id);
    const unlock = fitUnlockStatus(id);
    const slots = unit.name === "Baron Nashor" ? 2 : 1;
    // One copy per slot, with 2★ priority for the main gear holders.
    const need = members.length + Number(core && members.some(member => member.star >= 2))*2;
    const fullNeed = members.reduce((sum,member) => sum + 3**((member.star || 1)-1),0);
    // Auto-combined copies count as one playable unit at each completed star.
    const available = [...copies.toString(3)].reduce((sum,count) => sum+Number(count),0);
    const emptySlots = Math.max(0,members.length-available);
    const missing = Math.max(emptySlots,need-copies);
    ownedSlots += (members.length-emptySlots)*slots;
    missingCopies += Math.max(0,fullNeed-copies);
    purchase += missing*unit.cost;
    upgrades += Math.max(0,fullNeed-Math.max(need,copies))*unit.cost;
    if (core && !missing) readyCore++;
    if (copies >= 3) {
      if (profile.units.some(member => member.id === id && member.tank && member.front)) upgradedTanks++;
      if (core && !fitRoles(id).tank) upgradedCarries++;
    }
    if (emptySlots) missingUnits.push(id);
    if (missing && unlock !== "new") {
      const tierRate = fitShopRates[row.level]?.[Math.min(5,unit.cost)-1] || 0;
      const stock = fitShopBags[Math.min(5,unit.cost)-1];
      const available = Math.max(0,stock-copies-fitOpponentCopies(id));
      if (available < missing) blocked.push(id);
      shopPressure += (Math.max(0,35-tierRate)/12 + fitOpponentCopies(id)/stock*2) * (core ? 1.75 : 1);
    }
    if (unlock === "unconfirmed") {
      locked.push(id);
      if (core) coreLocked.push(id);
    }
  }

  const xp = fitGoldToLevel(row.level);
  const goldNeeded = xp.min + purchase;
  const shortfall = Math.max(0,goldNeeded-spendable);
  // Pyke needs a bank of 85 gold at the end of combat, then costs 5 to buy.
  const reserveNeeded = locked.includes("da_pyke19") ? 85 : 0;
  const reserveGap = reserveNeeded ? Math.max(0,reserveNeeded + fitGoldToLevel(7).min - fitDraft.gold) : 0;
  const liquidity = Math.max(0,goldNeeded+(xp.max-xp.min)/2-spendable);
  const prepared = new Set(path.steps.filter(step => step.setup?.own >= step.setup?.goal &&
    fitGoldToLevel(step.minLevel).min <= spendable && !step.blocked).map(step => step.id));
  const unresolved = locked.filter(id => !prepared.has(id)).length;
  const unresolvedCore = coreLocked.filter(id => !prepared.has(id)).length;
  const lockCost = (unresolved*3 + unresolvedCore*5 + prepared.size*2 + blocked.length*10) * (1+weight);
  const thresholdCost = reserveNeeded ? (5 + Math.min(20,reserveGap*.26)) * (1+weight) : 0;
  const changeCost = observedRoster ? (row.level-ownedSlots) * (.65+weight) : 0;
  const economyCost = Math.min(42,liquidity*.22) * (1+weight*.75) +
    upgrades*(.025+weight*.045) + shopPressure*(.65+weight);
  const readyValue = ownedSlots * (1.6+weight*1.2) + readyCore * (3+weight*2);
  const reuse = row.assignments.filter(({unit}) => fitKnownCopies(unit) > 0).length;
  const setupCost = path.penalty * (1+weight) + (path.blocked ? 24 : 0);
  const immediate = row.level === fitDraft.level && urgent ?
    (Math.min(2,upgradedTanks)*2 + Math.min(2,upgradedCarries)*3)*(1+weight) : 0;
  const delayed = urgent && row.level > fitDraft.level && shortfall > 0 ?
    10 + Math.min(12,shortfall*.2) : 0;
  const score = readyValue + immediate + Math.min(6,reuse*1.5) -
    changeCost - economyCost - lockCost - thresholdCost - setupCost - delayed;
  const feasible = !locked.length && !blocked.length && shortfall === 0;

  const context = [];
  if (observedRoster) context.push(`Có sẵn ${ownedSlots}/${row.level} ô tướng.`);
  if (reserveNeeded) context.push("Pyke cần cấp 7 và ít nhất 85 vàng khi kết thúc giao tranh.");
  const otherLocks = locked.filter(id => id !== "da_pyke19");
  if (path.reason) context.push(path.reason);
  else if (otherLocks.length) {
    const names = otherLocks.slice(0,2).map(unitLabel).join(", ");
    context.push(`Còn phải mở ${names}${otherLocks.length > 2 ? " và " + (otherLocks.length-2) + " tướng khác" : ""}.`);
  }
  if (blocked.length) context.push("Quỹ tướng không đủ cho " + blocked.map(unitLabel).join(", ") + ".");
  const purchases = xp.max ? "lên cấp và nâng bàn" : "mua và nâng sao tướng";
  if (shortfall) context.push(`Thiếu ít nhất ${shortfall} vàng nếu ${purchases} ngay, chưa gồm lượt đổi cửa hàng.`);
  else if (goldNeeded) context.push(`Cần ít nhất ${goldNeeded} vàng để ${purchases}, chưa gồm lượt đổi cửa hàng.`);

  return {
    score,ownedSlots,missingUnits,missingCopies,goldNeeded,spendable,shortfall,
    locked,coreLocked,blocked,reserveNeeded,reserveGap,urgent,feasible,path,upgradedTanks,upgradedCarries,reason:context.join(" ")
  };
}
