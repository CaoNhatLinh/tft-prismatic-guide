"use strict";

const teamSonaId = "da_sona19";
const teamKdaId = "da_kda19";
const teamJazzId = "da_jazz19";
const teamCollabId = "da_collab19";
const collabManualUnlocks = new Set([teamSonaId,"da_smeech19","da_rakan19","da_janna19"]);
const sonaBands = [teamKdaId,"da_ionicspark19","da_pentakill19","da_truedamage19","da_heartsteel19"];

class TeamRequirementsError extends Error {}

function solveTeam({units, traits, required, carry, banned, emblems, collab, level, slots, current = [],
  mode, target, jazz, collabTarget, force, kdaStars, tankMin, damageMin, costs, unlock, damageType = "any", planStyle = "balanced"},
  {baseline = null, sonaBand = "", goal = null, limit = baseline || goal ? 1 : 5, searchWidth = 106} = {}) {
  const traitIndex = new Map(traits.map((trait,index) => [trait.id,index]));
  const index = id => traitIndex.get(id);
  const carrySet = new Set(carry);
  const must = new Set([...carry,...required]);
  const owned = new Set([...must,...current]);
  if (mode === "smeech" && level < 9) throw new TeamRequirementsError("Bàn mở Smeech cần cấp 9 trở lên.");
  const collabMode = mode === "collab";
  const playCollab = collabMode && (!baseline || goal);
  const planned = new Set(goal?.units);
  const plannedCore = new Set(Object.values(goal?.core || {}));
  const original = new Set(baseline?.units);
  const core = new Set(Object.values(baseline?.core || {}));
  const featuredBand = sonaBand || teamKdaId;
  const excluded = new Set(banned);
  const memberCollab = new Set(collab);
  const emblemIndices = emblems.map(index);
  const maxSizes = costs.map(range => range[1]);
  const minSizes = costs.map(range => range[0]);
  const wanted = [
    ...(jazz && !playCollab ? [[teamJazzId,jazz]] : []),
    ...(collabMode ? [[teamCollabId,collabTarget]] : []),
    ...(force.trait ? [[force.trait,force.level]] : []),
    ...(sonaBand ? [[sonaBand,traits[index(sonaBand)].levels[0]]] : [])
  ];
  const possibleCollab = new Set([...memberCollab,...(must.has(teamSonaId) ? [teamSonaId] : [])]);
  if (collabMode && possibleCollab.size < collabTarget) {
    throw new TeamRequirementsError("Hãy chọn ít nhất " + collabTarget + " thành viên Collab trong trận.");
  }
  if (minSizes.some((min,i) => min > maxSizes[i])) throw new TeamRequirementsError("Giá tướng tối thiểu phải nhỏ hơn hoặc bằng giới hạn tối đa.");
  if ([...must].some(id => excluded.has(id))) throw new TeamRequirementsError("Có tướng được chọn ở cả hai nhóm Bắt buộc có và Không dùng.");
  const akaliForms = new Set(["da_akalikda19","da_akali_truedamage19"]);
  if ([...must].filter(id => akaliForms.has(id)).length > 1) throw new TeamRequirementsError("Mỗi trận chỉ có thể mở một dạng Akali.");

  const kda = index(teamKdaId);
  const kdaTarget = Math.max(traits[kda]?.levels[0] ?? 0,force.trait === teamKdaId ? force.level : 0);
  const collabTrait = index(teamCollabId);
  const jazzTrait = index(teamJazzId);
  const needsUnlock = unit => !owned.has(unit.id) && ((collabMode || unlock === "practical") &&
    (collabManualUnlocks.has(unit.id) || unlock === "practical" && unit.id === "da_baronnashor19"));
  const pool = units.filter(unit => !excluded.has(unit.id) && unit.minLevel <= level &&
    (mode !== "smeech" || unit.id !== "da_smeech19") && !needsUnlock(unit) &&
    (unlock === "any" || unlock === "practical" || owned.has(unit.id) ||
      (unlock === "available" ? !unit.locked || sonaBand && unit.id === teamSonaId : unit.locked || must.has(unit.id))))
    .map(unit => {
      const band = unit.id === teamSonaId && featuredBand;
      const native = band ? [...new Set([...unit.traits,band])] : unit.traits;
      return {...unit,traits:native,damage:unit.damage || Boolean(band),
        indices:[...new Set([...native.map(index),...(memberCollab.has(unit.id) ? [collabTrait] : [])])],
        group:unit.cost === 3 ? 0 : unit.cost === 4 ? 1 : unit.cost >= 5 ? 2 : -1};
    });
  const poolById = new Map(pool.map((unit,i) => [unit.id,i]));
  if ([...must].some(id => !poolById.has(id))) {
    throw new TeamRequirementsError("Có tướng bắt buộc chưa thể bày ở cấp hoặc bộ lọc mở khóa đang chọn.");
  }
  if (wanted.some(([id,minimum]) => id === teamJazzId && minimum === 4) && !emblems.includes(teamJazzId)) {
    const jazzUnits = pool.filter(unit => unit.traits.includes(teamJazzId));
    if (jazzUnits.length < 4) throw new TeamRequirementsError("Để kích 4 Jazz, hãy dùng Ấn Jazz hoặc cho phép bày đủ bốn tướng Jazz.");
    for (const unit of jazzUnits) must.add(unit.id);
  }
  const mainTraits = new Set(pool.filter(unit => carrySet.has(unit.id)).flatMap(unit => unit.indices));
  const ordinaryTraits = traits.map(trait => !trait.unique);
  const traitValue = (i,id) => i !== kda || (id === teamSonaId && featuredBand) ? 1 : kdaStars;
  const empty = {members:[], counts:new Uint8Array(traits.length), spend:[0,0,0], size:0, tank:0, damage:0, quality:0, kept:0, keptCore:0, planned:0, plannedCore:0};

  function add(state, i) {
    const unit = pool[i];
    if (akaliForms.has(unit.id) && state.members.some(member => akaliForms.has(pool[member].id))) return null;
    const size = state.size + unit.slots;
    if (size > slots || unit.group >= 0 && state.spend[unit.group] >= maxSizes[unit.group]) return null;
    const counts = state.counts.slice();
    for (const j of unit.indices) counts[j] += traitValue(j,unit.id);
    const spend = state.spend.slice();
    if (unit.group >= 0) spend[unit.group]++;
    return {
      members:[...state.members,i].sort((a,b) => a - b), counts, spend, size,
      tank:state.tank + Number(unit.tank), damage:state.damage + Number(unit.damage),
      quality:state.quality + Math.min(unit.cost,5) * 1.2 - Number(unit.locked) * .2,
      kept:state.kept + Number(original.has(unit.id)), keptCore:state.keptCore + Number(core.has(unit.id)),
      planned:state.planned + Number(planned.has(unit.id)), plannedCore:state.plannedCore + Number(plannedCore.has(unit.id))
    };
  }

  function assign(state) {
    const used = new Map();
    const result = [];
    for (const trait of emblems) {
      const candidates = state.members.map(i => pool[i]).filter(unit => !unit.traits.includes(trait) && (used.get(unit.id) || 0) < 3);
      if (!candidates.length) continue;
      const defensive = ["da_bodyguard19","da_frontman19","da_juggernaut19"].includes(trait);
      const weights = unit => (defensive ? Number(unit.tank) * 6 : Number(carrySet.has(unit.id)) * 3 + Number(unit.damage)) -
        (used.get(unit.id) || 0) * 10 + unit.cost * .3;
      candidates.sort((a,b) => weights(b) - weights(a));
      const holder = candidates[0];
      used.set(holder.id, (used.get(holder.id) || 0) + 1);
      result.push({unit:holder.id,trait});
    }
    return result;
  }

  function combatProfile(state,steps,active) {
    const economy = new Set([teamCollabId,"da_heartsteel19","da_manager19","da_heavenscale19"]);
    const ranked = state.members.map(i => {
      const unit = pool[i];
      // More native traits are not a substitute for a strong item holder.
      // Reward at most two combat synergies; economy/Collab traits do not inflate carry strength.
      const synergies = unit.indices.filter(i => !economy.has(traits[i].id)).map(i => steps[i]).sort((a,b) => b-a).slice(0,2);
      const synergy = synergies.reduce((sum,step) => sum + Math.min(2,step),0);
      const power = Math.min(unit.cost,5) * 5 + (unit.metaPower || 0) * 1.5 + Math.max(0,unit.cost - 5) - Number(unit.locked) + synergy * 3;
      return {unit,power};
    }).sort((a,b) => b.power - a.power);
    const lead = ranked.find(entry => entry.unit.id === (goal || baseline)?.core?.carry) ||
      ranked.find(entry => entry.unit.damage && carrySet.has(entry.unit.id) &&
        (damageType === "any" || [damageType,"hybrid"].includes(entry.unit.damageType))) ||
      ranked.find(entry => entry.unit.damage && carrySet.has(entry.unit.id)) || ranked.find(entry => entry.unit.damage);
    const tank = ranked.find(entry => entry.unit.id === (goal || baseline)?.core?.tank) ||
      ranked.find(entry => entry.unit.tank && carrySet.has(entry.unit.id)) || ranked.find(entry => entry.unit.tank);
    const backup = ranked.find(entry => entry !== lead && entry.unit.damage);
    const support = playCollab ? ranked.reduce((sum,entry) => sum + entry.power * .2,0) : 0;
    const wrongDamage = damageType !== "any" && lead && ![damageType,"hybrid"].includes(lead.unit.damageType);
    const strength = (lead?.power || 0) * 2 + (tank?.power || 0) * 1.7 + (backup?.power || 0) * .65 +
      support + state.quality + active * (steps[jazzTrait] || 0) * 1.5;
    return {strength:strength - Number(wrongDamage) * 50,damageMismatch:Boolean(wrongDamage),core:{carry:lead?.unit.id,tank:tank?.unit.id,secondary:backup?.unit.id}};
  }

  function assess(state, final, includeCore = true) {
    const counts = state.counts.slice();
    const assigned = final ? assign(state) : null;
    if (final) {
      for (const {unit,trait} of assigned) {
        const i = index(trait);
        counts[i] += traitValue(i,unit);
      }
    } else {
      for (const i of emblemIndices) counts[i] += traitValue(i);
    }
    const extraKdaSlots = Math.max(0,Math.floor(((counts[kda] ?? 0) - kdaTarget) / kdaStars));
    const steps = includeCore ? new Float32Array(traits.length) : null;
    let active = 0, strength = 0;
    for (let i = 0; i < traits.length; i++) {
      const count = counts[i];
      if (!count || !ordinaryTraits[i]) continue;
      const levels = traits[i].levels;
      // Higher K/DA breakpoints only earn points when they are requested.
      const rewarded = i === kda ? Math.min(count,kdaTarget) : count;
      const reached = levels.findLastIndex(n => rewarded >= n) + 1;
      if (reached) {
        active++;
        strength += reached * 7 + (mainTraits.has(i) ? reached * 8 : 0);
      }
      const next = levels[reached];
      const progress = !final && next && (i !== kda || next <= kdaTarget) ? count / next : 0;
      strength += progress * 13;
      if (steps) steps[i] = reached + progress * .35;
    }
    const needTraits = Math.max(0,target - active);
    const needTank = Math.max(0,tankMin - state.tank);
    const needDamage = Math.max(0,damageMin - state.damage);
    const needPrice = minSizes.reduce((sum,min,i) => sum + Math.max(0,min - state.spend[i]),0);
    const needForced = wanted.reduce((sum,[id,minimum]) => sum + Math.max(0,minimum - counts[index(id)]),0);
    let missing = needTraits + needTank + needDamage + needPrice + needForced + (final ? emblems.length - assigned.length : 0);
    const remaining = slots - state.size;
    const rolePressure = Math.max(0,needTank + needDamage - remaining) + Math.max(0,needPrice - remaining);
    const combat = steps ? combatProfile(state,steps,active) : null;
    if (final && combat?.damageMismatch) missing++;
    const collabCount = counts[collabTrait] ?? 0;
    const boardScore = playCollab ? combat.strength : Math.min(active,target || 9) * 65 + strength * .35 +
      combat.strength * (planStyle === "power" ? 1.1 : .65);
    const retention = goal ? state.kept * 7 + state.planned * 3 + state.plannedCore * 8 :
      state.kept * (collabMode ? 18 : planStyle === "keep" ? 30 : 8) + state.keptCore * 24;
    const earlyLegendaries = playCollab && level <= 8 ? Math.max(0,state.spend[2] - Number(level === 8)) * 12 : 0;
    const earlyFourCosts = playCollab && level <= 7 ? Math.max(0,state.spend[1] - Math.max(0,level - 5)) * 10 : 0;
    const collabValue = playCollab && collabCount >= 5 ? 10 : 0;
    const score = boardScore + retention + collabValue - earlyLegendaries - earlyFourCosts - extraKdaSlots * 7 -
      needForced * (final ? 110 : 38) -
      (final ? missing * 120 : rolePressure * 120 + (needTank + needDamage + needPrice) * 7);
    const needs = {traits:needTraits,tank:needTank,damage:needDamage,price:needPrice,forced:needForced,
      emblems:final ? emblems.length - assigned.length : 0,damageType:Number(Boolean(combat?.damageMismatch))};
    return {score,active,missing,needs,counts,extraKdaSlots,assigned,combat,jazz:counts[jazzTrait] ?? 0,collabCount};
  }

  let start = empty;
  for (const id of must) {
    start = add(start,poolById.get(id));
    if (!start) throw new TeamRequirementsError("Tướng bắt buộc vượt số ô hoặc giới hạn giá đã chọn.");
  }
  const lanes = Array.from({length:slots + 1},() => new Map());
  lanes[start.size].set(start.members.join(","),start);
  const width = goal ? 20 : searchWidth;
  for (let size = start.size; size < slots; size++) {
    const beam = [...lanes[size].values()].map(state => ({state,score:assess(state,false).score}))
      .sort((a,b) => b.score - a.score).slice(0,width);
    lanes[size].clear();
    for (const {state} of beam) {
      for (let i = 0; i < pool.length; i++) {
        if (state.members.includes(i)) continue;
        const next = add(state,i);
        if (!next) continue;
        const key = next.members.join(",");
        if (!lanes[next.size].has(key)) lanes[next.size].set(key,next);
      }
    }
  }
  const finalists = [...lanes[slots].values()].map(state => ({state,...assess(state,true)}));
  finalists.sort((a,b) => a.missing - b.missing || (baseline && !goal && (collabMode || planStyle === "keep") ?
    b.state.keptCore - a.state.keptCore || b.state.kept - a.state.kept || b.combat.strength - a.combat.strength :
    0) || b.score - a.score);
  if (!finalists.length) throw new TeamRequirementsError("Chưa ghép được đủ ô với giới hạn đang chọn. Hãy nới bộ lọc giá hoặc tướng mở khóa.");
  const picks = [];
  for (const result of finalists) {
    if (result.missing !== finalists[0].missing) break;
    const minChanges = playCollab && !goal ? 2 : 1;
    if (picks.some(previous => result.state.members.filter(i => !previous.state.members.includes(i)).length < minChanges &&
      previous.state.members.filter(i => !result.state.members.includes(i)).length < minChanges)) continue;
    picks.push(result);
    if (picks.length >= limit) break;
  }
  return picks.map(({state,active,missing,needs,counts,assigned,combat,jazz,collabCount,score}) => ({
    units:state.members.map(i => pool[i].id), emblems:assigned, active, missing,
    tank:state.tank, damage:state.damage, spend:state.spend, core:combat.core, jazz, collab:collabCount, featuredBand, level,score,needs,
    activeTraits:traits.flatMap((trait,i) => {
      const reached = trait.levels.filter(n => counts[i] >= n).at(-1);
      return reached && !trait.unique ? [{id:trait.id,count:counts[i],active:reached}] : [];
    })
  }));
}

function solveTeamVariant(input,baseline,sonaBand) {
  try {
    const protectedCore = [baseline?.core?.carry,baseline?.core?.tank].filter(Boolean);
    const [board] = solveTeam({...input,required:[...new Set([...input.required,...protectedCore])]},{baseline,sonaBand});
    return board?.missing === 0 ? board : null;
  } catch (error) {
    if (!(error instanceof TeamRequirementsError)) throw error;
    return null;
  }
}

const collabLevelNotes = {
  4:"Ưu tiên tướng 2 sao để giữ máu. Cho chủ lực tạm cầm đồ sát thương và đặt tướng cầm đồ chống chịu ở hàng trước.",
  5:"Thêm quân để nối hệ hoặc bảo vệ chủ lực tạm. Ưu tiên quân đã nâng sao khi thiếu các quân trong bàn.",
  6:"Ổn định hàng trước và chủ lực tạm. Chỉ roll thêm khi mất máu nhiều hoặc đang giữ nhiều cặp.",
  7:"Bắt đầu đưa tướng chủ lực hoặc chống chịu của bài vào khi đủ mạnh để thay quân giữ đồ. Giữ tiền lên cấp nếu bàn vẫn ổn.",
  8:"Chốt chủ lực và chống chịu, ưu tiên nâng hai vị trí này lên 2 sao. Chuyển đồ khi tướng thay thế đã sẵn sàng.",
  9:"Hoàn thiện bàn bằng ô mới để nối hệ, thêm chống chịu hoặc hỗ trợ chủ lực. Xoay sang bàn Jazz khi đủ tướng và đủ máu."
};

function collabStageCost(level) {
  return level <= 5 ? 3 : level <= 7 ? 4 : 5;
}

function collabStageLimits(level) {
  return level <= 5 ? [1,0,0] : level === 6 ? [3,1,0] : level === 7 ? [5,2,0] : [10,10,1];
}

function collabMainBoards(input) {
  const owned = new Set([...input.carry,...input.required]);
  const units = input.level >= 8 ? input.units : input.units.filter(unit =>
    (input.level > 6 || !unit.locked || owned.has(unit.id)) &&
    (unit.cost <= collabStageCost(input.level) || owned.has(unit.id) || unit.cost === 4 && input.costs[1][0] > 0 || unit.cost >= 5 && input.costs[2][0] > 0));
  const limits = collabStageLimits(input.level);
  const ownedPrices = [3,4,5].map(cost => units.filter(unit => owned.has(unit.id) && (cost === 5 ? unit.cost >= 5 : unit.cost === cost)).length);
  const costs = input.level >= 8 ? input.costs : input.costs.map(([min,max],i) => [min,Math.min(max,Math.max(limits[i],min,ownedPrices[i]))]);
  const settings = {...input,units,costs};
  const base = solveTeam(settings,{limit:10});
  const blocked = new Set(input.banned);
  const seeds = input.carry.length ? [] : units.filter(unit => unit.damage && unit.cost >= (input.level >= 7 ? 3 : 1) &&
    unit.cost <= (input.level >= 8 ? 4 : collabStageCost(input.level)) && unit.minLevel <= input.level &&
    !blocked.has(unit.id) && !collabManualUnlocks.has(unit.id) &&
    (input.unlock === "any" || (input.unlock === "available" ? !unit.locked : unit.locked)) &&
    (!input.damageType || input.damageType === "any" || [input.damageType,"hybrid"].includes(unit.damageType)))
    .sort((a,b) => (b.cost * 2 + b.metaPower) - (a.cost * 2 + a.metaPower)).slice(0,10);
  const candidates = [...base];
  const tankSeeds = units.filter(unit => unit.tank && unit.cost >= 3 && unit.cost <= 4 && !blocked.has(unit.id) && unit.minLevel <= input.level &&
    !collabManualUnlocks.has(unit.id) && (input.unlock === "any" || (input.unlock === "available" ? !unit.locked : unit.locked)))
    .sort((a,b) => (b.cost * 2 + b.metaPower) - (a.cost * 2 + a.metaPower)).slice(0,5);
  for (const [i,unit] of seeds.entries()) {
    try { candidates.push(...solveTeam({...settings,carry:[unit.id]},{limit:2,searchWidth:36})); }
    catch (error) { if (!(error instanceof TeamRequirementsError)) throw error; }
    const tank = tankSeeds[i % tankSeeds.length];
    if (tank) try { candidates.push(...solveTeam({...settings,carry:[unit.id],required:[...new Set([...input.required,tank.id])]},{limit:1,searchWidth:30})); }
    catch (error) { if (!(error instanceof TeamRequirementsError)) throw error; }
  }
  if (input.carry.length) for (const tank of tankSeeds) {
    try { candidates.push(...solveTeam({...settings,required:[...new Set([...input.required,tank.id])]},{limit:1,searchWidth:36})); }
    catch (error) { if (!(error instanceof TeamRequirementsError)) throw error; }
  }
  candidates.sort((a,b) => a.missing - b.missing || b.score-a.score);
  const chosen = [];
  const targetCount = Math.max(4,Math.min(10,input.resultCount || 8));
  const best = candidates[0];
  while (chosen.length < targetCount) {
    const valid = candidates.filter(board => board.missing === best.missing && board.score >= best.score * .78 &&
      !chosen.some(previous => previous.core.carry === board.core.carry && (!input.carry.length || previous.core.tank === board.core.tank)) &&
      !chosen.some(previous => board.units.filter(id => !previous.units.includes(id)).length < 2));
    if (!valid.length) break;
    const diverseScore = board => board.score - chosen.filter(previous => previous.core.tank === board.core.tank).length * 13 -
      chosen.reduce((sum,previous) => sum + board.units.filter(id => previous.units.includes(id)).length,0) * .7;
    valid.sort((a,b) => diverseScore(b)-diverseScore(a));
    chosen.push(valid[0]);
  }
  return chosen.length ? chosen : [best];
}

function collabStage(input,goal,baseline,level) {
  if (level === goal.level) return goal;
  const early = level < goal.level;
  const slots = input.slots + level - input.level;
  const explicit = new Set([...input.carry,...input.required,...(!early && goal.level >= 8 ? [goal.core?.carry,goal.core?.tank].filter(Boolean) : [])]);
  const banned = new Set(input.banned);
  const stageCost = collabStageCost(level);
  const slotsFor = unit => unit.cost === 3 ? 0 : unit.cost === 4 ? 1 : unit.cost >= 5 ? 2 : -1;
  const units = input.units.filter(unit => unit.minLevel <= level && !banned.has(unit.id) &&
    (level > 6 || !unit.locked || input.required.includes(unit.id)) &&
    (unit.cost <= stageCost || !early && goal.units.includes(unit.id)) &&
    (!collabManualUnlocks.has(unit.id) || explicit.has(unit.id)) &&
    (input.unlock === "any" || (input.unlock === "available" ? !unit.locked : unit.locked || explicit.has(unit.id))));
  const byId = new Map(units.map(unit => [unit.id,unit]));
  const required = new Set();
  const caps = collabStageLimits(level);
  const stageCosts = early ? input.costs.map(([,max],i) => [0,Math.min(max,caps[i])]) : input.costs;
  const budget = stageCosts.map(range => range[1]);
  let remaining = slots;
  for (const id of explicit) {
    const unit = byId.get(id);
    if (!unit || unit.slots > remaining) continue;
    const group = slotsFor(unit);
    if (group >= 0 && budget[group] <= 0) continue;
    required.add(id);
    remaining -= unit.slots;
    if (group >= 0) budget[group]--;
  }
  const availableCollab = units.filter(unit => input.collab.includes(unit.id) || unit.traits.includes(teamCollabId));
  const mustCollab = availableCollab.filter(unit => required.has(unit.id));
  const availableFlex = availableCollab.filter(unit => !required.has(unit.id))
    .sort((a,b) => a.slots - b.slots || a.cost - b.cost);
  let collabSlots = remaining;
  let attainable = mustCollab.length;
  for (const unit of availableFlex) {
    const group = slotsFor(unit);
    if (unit.slots > collabSlots || group >= 0 && budget[group] <= 0) continue;
    collabSlots -= unit.slots;
    if (group >= 0) budget[group]--;
    attainable++;
  }
  const collabTarget = early ? attainable >= input.collabTarget ? input.collabTarget : attainable >= 3 ? 3 : 0 : input.collabTarget;
  const settings = {
    ...input, units, level, slots, collabTarget,
    collab:input.collab.filter(id => byId.has(id)),
    carry:input.carry.filter(id => required.has(id)),
    required:input.required.filter(id => required.has(id)),
    tankMin:early ? Math.min(input.tankMin,level <= 5 ? 1 : 2) : input.tankMin,
    damageMin:early ? Math.min(input.damageMin,level <= 5 ? 1 : 2) : input.damageMin,
    force:early ? {trait:"",level:0} : input.force,
    costs:stageCosts
  };
  try {
    const [board] = solveTeam(settings,{baseline,goal});
    if (early && board.missing && settings.collabTarget) {
      const [fallback] = solveTeam({...settings,collabTarget:0,damageType:"any"},{baseline,goal});
      if (fallback.missing < board.missing) return fallback;
    }
    return board;
  } catch (error) {
    if (!(error instanceof TeamRequirementsError)) throw error;
    return null;
  }
}

function buildCollabProgression(input,goal) {
  const byId = new Map(input.units.map(unit => [unit.id,unit]));
  let baseline = null;
  return [4,5,6,7,8,9].map(level => {
    const board = collabStage(input,goal,baseline,level);
    const diff = board?.units.filter(id => !baseline?.units.includes(id)) || [];
    const removed = board ? baseline?.units.filter(id => !board.units.includes(id)) || [] : [];
    const unlocks = diff.filter(id => byId.get(id).locked);
    let note = collabLevelNotes[level];
    if (!board) note = "Các giới hạn đã chọn chưa đủ để ghép bàn ở cấp này.";
    else if (board.collab < input.collabTarget) {
      note += " Giữ máu trong lúc đợi đủ tướng kích Collab " + input.collabTarget + ".";
    }
    if (board) baseline = board;
    return {level,board,added:diff,removed,note,unlocks};
  });
}

function traitMainBoards(input) {
  if (input.level <= 7) {
    const owned = new Set([...input.carry,...input.required,...input.current || []]);
    const caps = collabStageLimits(input.level);
    const ownedPrices = [3,4,5].map(cost => input.units.filter(unit => owned.has(unit.id) && (cost === 5 ? unit.cost >= 5 : unit.cost === cost)).length);
    input = {...input,units:input.units.filter(unit => (input.level > 6 || !unit.locked || owned.has(unit.id)) &&
      (unit.cost <= collabStageCost(input.level) || owned.has(unit.id) || unit.cost === 4 && input.costs[1][0] > 0 || unit.cost >= 5 && input.costs[2][0] > 0)),
      costs:input.costs.map(([min,max],i) => [min,Math.min(max,Math.max(min,caps[i],ownedPrices[i]))])};
  }
  const baseline = input.current?.length ? {units:input.current,core:{}} : null;
  const candidates = solveTeam(input,{baseline,limit:14,searchWidth:132});
  const seeds = input.units.filter(unit => unit.damage && unit.cost >= 3 && unit.cost <= 4 && unit.minLevel <= input.level &&
    !input.banned.includes(unit.id) && !collabManualUnlocks.has(unit.id) &&
    (input.unlock !== "available" || !unit.locked) &&
    (input.damageType === "any" || !input.damageType || [input.damageType,"hybrid"].includes(unit.damageType)))
    .sort((a,b) => b.metaPower - a.metaPower || b.cost-a.cost).slice(0,8);
  const tanks = input.units.filter(unit => unit.tank && unit.cost >= 3 && unit.cost <= 4 && unit.minLevel <= input.level &&
    !input.banned.includes(unit.id) && (input.unlock !== "available" || !unit.locked))
    .sort((a,b) => b.metaPower - a.metaPower || b.cost-a.cost).slice(0,5);
  const attempt = settings => {
    try { candidates.push(...solveTeam(settings,{baseline,limit:2,searchWidth:44})); }
    catch (error) { if (!(error instanceof TeamRequirementsError)) throw error; }
  };
  if (!input.carry.length) for (const [i,unit] of seeds.entries()) {
    attempt({...input,carry:[unit.id]});
    if (tanks[i % tanks.length]) attempt({...input,carry:[unit.id],required:[...new Set([...input.required,tanks[i % tanks.length].id])]});
  }
  else for (const tank of tanks) attempt({...input,required:[...new Set([...input.required,tank.id])]});
  candidates.sort((a,b) => a.missing-b.missing || (input.planStyle === "keep" && baseline ?
    b.units.filter(id => baseline.units.includes(id)).length-a.units.filter(id => baseline.units.includes(id)).length : 0) || b.score-a.score);
  const chosen = [], best = candidates[0];
  const max = Math.max(4,Math.min(10,input.resultCount || 8));
  const free = input.slots - [...new Set([...input.carry,...input.required])].reduce((n,id) => n + (input.units.find(unit => unit.id === id)?.slots || 1),0);
  while (chosen.length < max) {
    const options = candidates.filter(board => board.missing === best.missing && board.score >= best.score * .86 &&
      !chosen.some(previous => board.units.filter(id => !previous.units.includes(id)).length < Math.min(2,Math.max(1,free))));
    if (!options.length) break;
    const score = board => board.score - chosen.filter(other => other.core.carry === board.core.carry).length * 24 -
      chosen.filter(other => other.core.tank === board.core.tank).length * 16 -
      chosen.reduce((sum,other) => sum + board.units.filter(id => other.units.includes(id)).length,0) * 1.5;
    options.sort((a,b) => (input.planStyle === "keep" && baseline ?
      b.units.filter(id => baseline.units.includes(id)).length-a.units.filter(id => baseline.units.includes(id)).length : 0) || score(b)-score(a));
    chosen.push(options[0]);
  }
  return chosen.length ? chosen : [best];
}

function afterSmeechBoard(input,before) {
  const protectedIds = new Set([...input.carry,...input.required,before.core.carry,before.core.tank].filter(Boolean));
  const candidates = [];
  for (const removed of before.units.filter(id => !protectedIds.has(id))) {
    try {
      const settings = {...input,mode:"jazz",target:0,jazz:Math.max(2,input.jazz),carry:[before.core.carry],
        required:[...before.units.filter(id => id !== removed),"da_smeech19"]};
      const [board] = solveTeam(settings,{baseline:before,limit:1,searchWidth:24});
      if (!board.missing) candidates.push(board);
    } catch (error) { if (!(error instanceof TeamRequirementsError)) throw error; }
  }
  candidates.sort((a,b) => b.units.filter(id => before.units.includes(id)).length-a.units.filter(id => before.units.includes(id)).length || b.score-a.score);
  return candidates[0] || null;
}

function solveTeamPlan(input) {
  if (input.mode !== "collab") {
    const boards = traitMainBoards(input);
    return {boards,afters:input.mode === "smeech" ? boards.map(board => !board.missing ? afterSmeechBoard(input,board) : null) : []};
  }
  const boards = collabMainBoards(input);
  const [main] = boards;
  const progressions = boards.map(board => buildCollabProgression(input,board));
  if (main.missing) return {boards,progressions};

  const jazz = Math.max(2,input.jazz);
  const levels = [...new Set([input.level,Math.max(input.level,9),10])];
  let pivot = main.active >= 9 && main.jazz >= jazz ? main : null;
  for (const level of levels) {
    if (pivot) break;
    pivot = solveTeamVariant({...input,level,slots:input.slots + level - input.level,target:9,jazz},main);
  }

  let sona = null;
  if (!input.banned.includes(teamSonaId)) {
    const level = Math.max(input.level,10);
    const required = [...new Set([...input.required,teamSonaId])];
    const late = {...input,level,slots:input.slots + level - input.level,required};
    const baselines = pivot ? [pivot,main] : [main];
    for (const baseline of new Set(baselines)) {
      const fromJazz = baseline === pivot;
      const settings = fromJazz ? {...late,target:9,jazz} : {...late,jazz:0};
      for (const band of sonaBands) {
        const board = solveTeamVariant(settings,baseline,band);
        if (!board) continue;
        sona = {board,fromJazz};
        break;
      }
      if (sona) break;
    }
  }
  return {boards,pivot,sona,progressions};
}

if (typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope) {
  self.addEventListener("message",event => {
    try {
      self.postMessage(solveTeamPlan(event.data));
    } catch (error) {
      self.postMessage({error:error.message});
    }
  });
}
