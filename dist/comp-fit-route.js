"use strict";

function fitRouteGearHolder(row,owned,opener) {
  const carry = row.profile.main;
  const traits = units[carry].traits;
  const sampleGear = previewStarterGear(row.comp,opener);
  const options = owned.filter(id => id !== carry && id !== row.ownedPartner &&
    !fitRoles(id).tank && previewCanHoldGear(id,carry));
  const focused = row.inventory.items.filter(item => item.status === "fit" && item.unit === carry && fitFocusedItem(item));
  const match = id => {
    const knownGear = focused.filter(({record}) => {
      const target = itemTargets.get(record.key)?.get(id) || itemTargets.get(fitItemBase(record).key)?.get(id);
      return target && target.basis !== "role";
    }).length;
    return knownGear*3 + Number(sampleGear.get(id)?.suggested === false)*4 + Number(opener.includes(id))*3 +
      units[id].traits.filter(trait => traits.includes(trait)).length*3 +
      Number(row.roster.some(member => member.unit === id))*2 + fitProjectedStar(id,1)*2;
  };
  return options.sort((a,b) => match(b)-match(a))[0];
}

function fitRouteEvaluation(row,source,selected,cache) {
  const {urgent,spendable,weight} = fitPracticalPressure();
  const levelsToGo = row.level-fitDraft.level;
  const owned = [...new Set(fitDraft.units)].filter(id => fitKnownCopies(id) > 0);
  if (urgent || fitDraft.stage >= 5 || levelsToGo < 1 || levelsToGo > 2 || row.roll || owned.length < 3 ||
      row.practical.ownedSlots < 2 || row.practical.blocked.length || row.practical.path.blocked ||
      row.practical.path.slow || row.practical.reserveGap > 0) return;

  const opener = previewStarterSlots(row.comp,compOpener(row.comp)?.examples?.[row.comp.id] ||
    compOpener(row.comp)?.slots || []).filter(id => units[id]);
  const holder = fitRouteGearHolder(row,owned,opener);
  const fromOpener = opener.filter(id => owned.includes(id));
  const mainOwned = fitKnownCopies(row.profile.main) > 0;
  if (!mainOwned && !row.ownedPartner && (fromOpener.length < 2 || !holder)) return;

  const focusedGear = row.inventory.items.filter(fitFocusedItem);
  const unmatched = focusedGear.filter(item => item.status !== "fit").length;
  if (unmatched >= 2 && unmatched === focusedGear.length) return;
  const gearFit = focusedGear.length ? 1-.7*unmatched/focusedGear.length : 1;
  const {checks} = fitRouteUnlockReadiness(row,source,owned,selected);
  if (row.practical.locked.some(id => !checks.some(check => check.id === id && check.canPrepare))) return;

  const key = compLevelIdentity(row.comp) + "|" + row.roster.map(member => member.unit).sort().join(",") + "|" + (holder || "");
  if (!cache.has(key)) {
    cache.set(key,fitTransitionBoard({...row,route:{holder}},fitDraft.level,null,selected));
  }
  const bridge = cache.get(key);
  if (!bridge || bridge.profile.tankCount < 2) return;
  const early = new Set(bridge.roster.map(member => member.unit));
  const retained = owned.filter(id => early.has(id));
  const bridgeCost = bridge.roster.reduce((sum,member) => sum + (fitKnownCopies(member.unit) ? 0 : units[member.unit].cost),0);
  if (retained.length < Math.max(3,Math.ceil(fitDraft.level/2)) || bridgeCost > spendable) return;

  const holderReady = holder && early.has(holder) ? holder : undefined;
  const liveItems = new Set(bridge.assignments.filter(({unit}) => owned.includes(unit)).map(({record}) => record.id));
  const heldItems = focusedGear.filter(item => item.status === "fit" && liveItems.has(item.record.id));
  const itemFit = Math.min(6,heldItems.length*3);
  const front = bridge.profile.units.filter(unit => unit.tank && unit.front && owned.includes(unit.id));
  const upgradedTank = front.find(unit => fitKnownCopies(unit.id) >= 3)?.id;
  const linked = retained.filter(id => fromOpener.includes(id) || row.roster.some(member => member.unit === id));
  const partnerReady = row.ownedPartner && early.has(row.ownedPartner);
  const questProgress = Math.min(7,checks.filter(check => check.canPrepare).reduce((sum,check) =>
    sum + Math.min(1,check.own/check.goal)*(check.optional ? 4 : 8),0));
  const quality = Math.min(7,Math.max(0,(row.profile.combat-160)*.12));
  const futureXp = Math.min(55,fitGoldToLevel(row.level).min,row.practical.shortfall);
  const stagedSpend = Math.max(0,futureXp-bridgeCost)*.19;
  const proof = quality + stagedSpend + Math.min(6,linked.length*1.5) +
    (partnerReady ? Math.min(7,units[row.ownedPartner].cost + 2) : mainOwned ? 4 : 0) +
    itemFit + questProgress + Number(Boolean(upgradedTank))*3;
  const planningWindow = (fitDraft.stage <= 3 ? 1 : .62) * (1-weight) *
    Math.min(1,(spendable+6)/24)*gearFit;
  return {score:Math.max(0,proof*planningWindow),holder:holderReady,checks,bridgeCost,
    linked,upgradedTank,partner:partnerReady ? row.ownedPartner : undefined};
}

function fitRouteMarkup(route,detail = false) {
  if (!route) return "";
  const points = [];
  if (route.holder) points.push(unitLabel(route.holder) + " giữ đồ tạm");
  if (route.partner) points.push("Có sẵn " + unitLabel(route.partner));
  if (route.upgradedTank) points.push(unitLabel(route.upgradedTank) + " đã " + fitProjectedStar(route.upgradedTank,1) + "★ giữ tuyến trước");
  if (detail && route.linked.length) points.push("Giữ " + route.linked.map(unitLabel).join(", ") + " lúc chuyển bài");
  for (const check of route.checks) {
    if (!check.own && !detail) continue;
    const suffix = check.optional ? " · nâng cấp sau" : "";
    const progress = Math.min(check.own,check.goal) + "/" + check.goal;
    if (check.mode === "items" && check.holders.length) {
      points.push("Mở " + unitLabel(check.id) + " bằng " + unitLabel(check.holders[0]) +
        " · có " + progress + " món" + suffix);
    } else if (check.mode === "copies" && check.holders.length) {
      points.push("Mở " + unitLabel(check.id) + " · " + unitLabel(check.holders[0]) + " có " + progress + " bản" + suffix);
    } else if (check.mode === "stars" || check.mode === "units") {
      points.push("Mở " + unitLabel(check.id) + " " + progress + (check.mode === "stars" ? " sao" : " tướng") + suffix);
    }
    if (detail && check.suggested.length) points.push("Có thể tìm " + check.suggested.map(unitLabel).join(", ") +
      " để mở " + unitLabel(check.id));
  }
  if (detail) points.push(route.bridgeCost ? "Bàn giữ máu cần mua thêm khoảng " + route.bridgeCost + " vàng tiền tướng" :
    "Có thể bày bàn giữ máu từ các tướng đã nhập");
  return '<div class="fit-route-signals" aria-label="Lý do chọn hướng chơi">' +
    points.map(text => '<span>' + esc(text) + '</span>').join("") + '</div>';
}
