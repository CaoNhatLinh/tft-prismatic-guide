"use strict";

function fitRouteUnlockReadiness(row,source,owned) {
  const current = new Set(row.roster.map(member => member.unit));
  const related = new Set([...current,...(source?.roster || row.comp?.roster || []).map(member => member.unit)]);
  const ownedUnits = [...new Set(owned)].filter(id => fitKnownCopies(id) > 0);
  const selected = new Set(ownedUnits);
  const checks = [];
  for (const id of related) {
    const unit = units[id];
    const rule = fitUnlockRequirements[id];
    if ((!rule?.stars && !rule?.count) || rule.combat || rule.long ||
        fitUnlockStatus(id) !== "unconfirmed" ||
        rule.exclusive && fitUnlockStatus(rule.exclusive) !== "unconfirmed") continue;

    const goal = rule.stars || rule.count;
    const mode = rule.stars ? "stars" : "units";
    const level = Math.max(Number(fitDraft.level),unit.unlock?.level || 0);
    if (level > row.level) continue;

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

    const xp = fitGoldToLevel(level);
    const cash = Math.max(0,Number(fitDraft.gold) - (fitDraft.reserve ?? 20));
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
