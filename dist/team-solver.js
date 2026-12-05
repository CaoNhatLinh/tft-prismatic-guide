"use strict";

function solveTeam({units, traits, required, carry, banned, emblems, collab, level, slots,
  mode, target, jazz, collabTarget, force, kdaStars, tankMin, damageMin, costs, unlock}) {
  const traitIndex = new Map(traits.map((trait,index) => [trait.id,index]));
  const index = id => traitIndex.get(id);
  const carrySet = new Set(carry);
  const must = new Set([...carry,...required]);
  const excluded = new Set(banned);
  const memberCollab = new Set(collab);
  const emblemIndices = emblems.map(index);
  const maxSizes = costs.map(range => range[1]);
  const minSizes = costs.map(range => range[0]);
  const wanted = [
    ...(jazz ? [["da_jazz19",jazz]] : []),
    ...(mode === "collab" ? [["da_collab19",collabTarget]] : []),
    ...(force.trait ? [[force.trait,force.level]] : [])
  ];
  if (mode === "collab" && memberCollab.size < collabTarget) {
    throw new Error("Hãy chọn ít nhất " + collabTarget + " thành viên Collab trong trận.");
  }
  if (minSizes.some((min,i) => min > maxSizes[i])) throw new Error("Giá tướng tối thiểu phải nhỏ hơn hoặc bằng giới hạn tối đa.");
  if ([...must].some(id => excluded.has(id))) throw new Error("Có tướng được chọn ở cả hai nhóm Bắt buộc có và Không dùng.");
  const akaliForms = new Set(["da_akalikda19","da_akali_truedamage19"]);
  if ([...must].filter(id => akaliForms.has(id)).length > 1) throw new Error("Mỗi trận chỉ có thể mở một dạng Akali.");

  const kda = index("da_kda19");
  const kdaTarget = Math.max(traits[kda]?.levels[0] ?? 0,force.trait === "da_kda19" ? force.level : 0);
  const collabTrait = index("da_collab19");
  const pool = units.filter(unit => !excluded.has(unit.id) && unit.minLevel <= level &&
    (mode !== "smeech" || unit.id !== "da_smeech19") &&
    (unlock === "any" || (unlock === "available" ? !unit.locked : unit.locked || must.has(unit.id))))
    .map(unit => ({
      ...unit,
      indices:[...new Set([...unit.traits.map(index),...(memberCollab.has(unit.id) ? [collabTrait] : [])])],
      group:unit.cost === 3 ? 0 : unit.cost === 4 ? 1 : unit.cost >= 5 ? 2 : -1
    }));
  const poolById = new Map(pool.map((unit,i) => [unit.id,i]));
  if ([...must].some(id => !poolById.has(id))) {
    throw new Error("Có tướng bắt buộc chưa thể bày ở cấp hoặc bộ lọc mở khóa đang chọn.");
  }
  if (wanted.some(([id,minimum]) => id === "da_jazz19" && minimum === 4) && !emblems.includes("da_jazz19")) {
    const jazzUnits = pool.filter(unit => unit.traits.includes("da_jazz19"));
    if (jazzUnits.length < 4) throw new Error("Để kích 4 Jazz, hãy dùng Ấn Jazz hoặc cho phép bày đủ bốn tướng Jazz.");
    for (const unit of jazzUnits) must.add(unit.id);
  }
  const mainTraits = new Set(pool.filter(unit => carrySet.has(unit.id)).flatMap(unit => unit.indices));
  const ordinaryTraits = traits.map(trait => !trait.unique);
  const empty = {members:[], counts:new Uint8Array(traits.length), spend:[0,0,0], size:0, tank:0, damage:0, quality:0};

  function add(state, i) {
    const unit = pool[i];
    if (akaliForms.has(unit.id) && state.members.some(member => akaliForms.has(pool[member].id))) return null;
    const size = state.size + unit.slots;
    if (size > slots || unit.group >= 0 && state.spend[unit.group] >= maxSizes[unit.group]) return null;
    const counts = state.counts.slice();
    for (const j of unit.indices) counts[j] += j === kda ? kdaStars : 1;
    const spend = state.spend.slice();
    if (unit.group >= 0) spend[unit.group]++;
    return {
      members:[...state.members,i].sort((a,b) => a - b), counts, spend, size,
      tank:state.tank + Number(unit.tank), damage:state.damage + Number(unit.damage),
      quality:state.quality + Math.min(unit.cost,5) * 1.2 - Number(unit.locked) * .2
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

  function assess(state, final) {
    const counts = state.counts.slice();
    const assigned = final ? assign(state) : null;
    for (const i of final ? assigned.map(entry => index(entry.trait)) : emblemIndices) {
      counts[i] += i === kda ? kdaStars : 1;
    }
    const extraKdaSlots = Math.max(0,Math.floor(((counts[kda] ?? 0) - kdaTarget) / kdaStars));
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
      if (!final) {
        const next = levels[reached];
        if (next && (i !== kda || next <= kdaTarget)) strength += 13 * count / next;
      }
    }
    const needTraits = Math.max(0,target - active);
    const needTank = Math.max(0,tankMin - state.tank);
    const needDamage = Math.max(0,damageMin - state.damage);
    const needPrice = minSizes.reduce((sum,min,i) => sum + Math.max(0,min - state.spend[i]),0);
    const needForced = wanted.reduce((sum,[id,minimum]) => sum + Math.max(0,minimum - counts[index(id)]),0);
    const missing = needTraits + needTank + needDamage + needPrice + needForced + (final ? emblems.length - assigned.length : 0);
    const remaining = slots - state.size;
    const rolePressure = Math.max(0,needTank + needDamage - remaining) + Math.max(0,needPrice - remaining);
    const score = active * 70 + strength + state.quality - extraKdaSlots * 7 - needForced * (final ? 110 : 38) -
      (final ? missing * 120 : rolePressure * 120 + (needTank + needDamage + needPrice) * 7);
    return {score,active,missing,extraKdaSlots,assigned};
  }

  let start = empty;
  for (const id of must) {
    start = add(start,poolById.get(id));
    if (!start) throw new Error("Tướng bắt buộc vượt số ô hoặc giới hạn giá đã chọn.");
  }
  const lanes = Array.from({length:slots + 1},() => new Map());
  lanes[start.size].set(start.members.join(","),start);
  const width = 106;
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
  const finalists = [...lanes[slots].values()].map(state => ({state,...assess(state,true)}))
    .sort((a,b) => a.missing - b.missing || b.active - a.active || a.extraKdaSlots - b.extraKdaSlots || b.score - a.score);
  if (!finalists.length) throw new Error("Chưa ghép được đủ ô với giới hạn đang chọn. Hãy nới bộ lọc giá hoặc tướng mở khóa.");
  const picks = [];
  for (const result of finalists) {
    if (result.missing !== finalists[0].missing) break;
    if (picks.some(previous => previous.state.members.every(i => result.state.members.includes(i)))) continue;
    picks.push(result);
    if (picks.length >= 5) break;
  }
  return picks.map(({state,active,missing,assigned}) => ({
    units:state.members.map(i => pool[i].id), emblems:assigned, active, missing,
    tank:state.tank, damage:state.damage, spend:state.spend
  }));
}

if (typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope) {
  self.addEventListener("message",event => {
    try {
      self.postMessage({boards:solveTeam(event.data)});
    } catch (error) {
      self.postMessage({error:error.message});
    }
  });
}
