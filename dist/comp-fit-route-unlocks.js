"use strict";

// Only count entered items and units actually owned. The suggested final build
// can't prove that a holder already has the items to unlock a champion.
function fitOwnedUnlockSetup(id,rule,level,owned,inventory) {
  const ready = candidate => (units[candidate].unlock?.level || 0) <= level;
  if (rule.items) {
    const traits = rule.traits?.map(traitId) || [];
    const holder = owned.filter(candidate => candidate !== id && ready(candidate) &&
      (rule.support ? candidate === rule.support && fitKnownCopies(candidate) >= rule.copies :
        units[candidate].traits.some(trait => traits.includes(trait))))
      .sort((a,b) => fitKnownCopies(b) - fitKnownCopies(a))[0];
    const own = holder ? Math.min(3,inventory.filter(record =>
      ["gear","artifact","radiant","emblem"].includes(record.kind)).length) : 0;
    return {own,goal:rule.items,mode:"items",holders:holder ? [holder] : []};
  }
  if (id === "da_aphelios19") {
    const holder = owned.filter(candidate => ["da_yone19","da_alune19"].includes(candidate) && ready(candidate))
      .sort((a,b) => fitKnownCopies(b) - fitKnownCopies(a))[0];
    return {own:fitKnownCopies(holder),goal:3,mode:"copies",holders:holder ? [holder] : []};
  }
}

function fitRouteUnlockReadiness(row,source,owned,inventory = row.selected || []) {
  const current = new Set(row.roster.map(member => member.unit));
  const related = new Set([...current,...(source?.roster || row.comp?.roster || []).map(member => member.unit)]);
  const ownedUnits = [...new Set(owned)].filter(id => fitKnownCopies(id) > 0);
  const selected = new Set(ownedUnits);
  const checks = [];
  for (const id of related) {
    const unit = units[id];
    const rule = fitUnlockRequirements[id];
    if (rule?.combat || rule?.long || fitUnlockStatus(id) !== "unconfirmed" ||
        rule?.exclusive && fitUnlockStatus(rule.exclusive) !== "unconfirmed") continue;

    const level = Math.max(Number(fitDraft.level),unit.unlock?.level || 0);
    if (level > row.level) continue;
    const xp = fitGoldToLevel(level);
    const cash = Math.max(0,Number(fitDraft.gold) - (fitDraft.reserve ?? 20));
    const setup = fitOwnedUnlockSetup(id,rule || {},level,ownedUnits,inventory);
    if (setup) {
      const ready = setup.own >= setup.goal;
      checks.push({...setup,id,level,suggested:[],planned:setup.own,purchase:0,
        canPrepare:ready && xp.min <= cash,budgetCertain:ready && xp.max <= cash,optional:!current.has(id)});
      continue;
    }
    if (!rule?.stars && !rule?.count) continue;
    const goal = rule.stars || rule.count;
    const mode = rule.stars ? "stars" : "units";

    const traits = new Set(rule.traits.map(traitId));
    const qualifies = candidate => candidate !== id && units[candidate].traits.some(trait => traits.has(trait));
    const slots = candidate => boardSize([makeState(candidate)]);
    const holders = [];
    let own = 0;
    let filled = 0;
    const available = ownedUnits.filter(qualifies)
      .map(candidate => ({id:candidate,progress:rule.stars ? fitProjectedStar(candidate,1) : 1}))
      .sort((a,b) => b.progress-a.progress);
    for (const member of available) {
      if (filled + slots(member.id) > level || (units[member.id].unlock?.level || 0) > level) continue;
      holders.push(member.id);
      own += member.progress;
      filled += slots(member.id);
    }

    const shop = fitShopRates[level] || [];
    const fillers = own >= goal ? [] : unitList.filter(candidate => {
      const price = units[candidate].cost;
      return !selected.has(candidate) && price <= 3 && shop[price-1] > 0 && qualifies(candidate) &&
        (units[candidate].unlock?.level || 0) <= level && fitUnlockStatus(candidate) !== "unconfirmed" &&
        fitOpponentCopies(candidate) < fitShopBags[price-1];
    }).sort((a,b) => units[a].cost-units[b].cost ||
      Number(related.has(b))-Number(related.has(a)));
    let purchase = 0;
    const suggested = [];
    for (const candidate of fillers) {
      const price = units[candidate].cost;
      if (purchase + price + xp.min > cash) break;
      if (filled + slots(candidate) > level) continue;
      suggested.push(candidate);
      filled += slots(candidate);
      purchase += price;
      if (own + suggested.length >= goal) break;
    }
    const planned = own + suggested.length;
    checks.push({
      id,own,goal,mode,level,holders,suggested,planned,purchase,
      canPrepare:planned >= goal && xp.min + purchase <= cash,
      budgetCertain:planned >= goal && xp.max + purchase <= cash,
      optional:!current.has(id)
    });
  }
  return {checks};
}
