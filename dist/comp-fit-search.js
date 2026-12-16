"use strict";

const fitSearchCollabTrait = "da_collab19";
const fitSearchKdaTrait = "da_kda19";
const fitSearchRareUnlocks = new Set(["Sona","Smeech","Janna","Rakan","Baron Nashor"]);
const fitSearchAkaliForms = new Set(["da_akalikda19","da_akali_truedamage19"]);
const fitSearchEconomyTraits = new Set(["da_manager19","da_heartsteel19","da_heavenscale19"]);

function fitEmblemHolderMatch(id,trait,augmentIds=fitActiveAugmentIds) {
  const hero = fitHeroCombatRole(id,augmentIds) ? fitHeroForms[id] : null;
  const {role,tank,marksman,fighter,assassin,caster,base} = fitChampionProfile(id,hero);
  if (trait === "da_swiftstriker19" || trait === "da_mosher19") {
    if (tank) return 0;
    const attacker = marksman || fighter || /Reaper/.test(role);
    return (attacker ? 3 : assassin ? 1.5 : .5) + (base.attackSpeed || .7);
  }
  if (trait === "da_bodyguard19" || trait === "da_frontman19" || trait === "da_juggernaut19") {
    return (tank ? 3 : fighter ? 1.5 : 0);
  }
  if (trait === "da_arcanist19" || trait === "da_prodigy19" || trait === "da_encore19") {
    return tank ? 0 : caster ? 3 : 1;
  }
  return 0;
}

function fitSearchLevels() {
  const minimum = Math.max(7, Math.min(10, fitDraft.level));
  const levels = [7,8,9].filter(level => level >= minimum);
  if (fitDraft.level >= 5 && fitDraft.level < 7 && fitDraft.units.length) levels.unshift(fitDraft.level);
  const canAimForTen = fitDraft.level >= 10 ||
    (fitDraft.allow10 && fitDraft.level >= 8 && fitDraft.hp >= 55 && fitDraft.gold >= 50 && !fitPracticalPressure().urgent);
  if (canAimForTen) levels.push(10);
  return levels;
}

function fitSearchMemberAllowed(id, level, source, practical = false) {
  const unit = units[id];
  const owned = fitDraft.units.includes(id);
  if ((unit.unlock?.level || (unit.name === "Sona" ? 10 : unit.name === "Rakan" ? 8 : 0)) > level) return false;
  if (practical && (unit.unlock && !fitUnlocked(id) || unit.cost >= 5 && !owned)) return false;
  if (fitSearchRareUnlocks.has(unit.name) && !fitUnlocked(id)) {
    return unit.name === "Sona" && level === 10 && source &&
      fitDraft.allow10 && fitDraft.inspirations >= 20;
  }
  if (level <= 6 && unit.cost >= 4 || level === 7 && unit.cost >= 5) return owned;
  if (unit.unlock && !fitUnlocked(id) && !source) return false;
  return true;
}

function fitSearchStar(id, source) {
  return fitProjectedStar(id,source?.star || (units[id].cost <= 3 ? 2 : 1));
}

function fitOwnedDamagePartner(comp, roster, main) {
  return comp.carries.filter(id => id !== main && !fitRoles(id).tank &&
    fitKnownCopies(id) > 0 && roster.some(member => member.unit === id) &&
    (units[id].cost >= 4 || fitKnownCopies(id) >= 3))
    .sort((a,b) => Math.min(3,fitKnownCopies(b))*3 + units[b].cost -
      Math.min(3,fitKnownCopies(a))*3 - units[a].cost)[0];
}

function fitSearchSeeds(rows, emblemTraits) {
  const keys = new Set();
  const seeds = [];
  const offer = row => {
    if (!row) return;
    const key = compPrimary(row.comp.id);
    if (keys.has(key)) return;
    keys.add(key);
    seeds.push(row);
  };
  offer(rows[0]);
  if (fitDraft.units.length) {
    const byCopies = [...rows].sort((a,b) => Math.min(3,fitCopies(b.profile.main)) - Math.min(3,fitCopies(a.profile.main)) ||
      b.practical.ownedSlots-a.practical.ownedSlots || b.score-a.score);
    offer(byCopies[0]);
  }
  if (emblemTraits.length) {
    const affinity = row => {
      const covered = emblemTraits.filter(trait => row.profile.report.some(entry => entry.id === trait));
      return covered.length*10 + row.used.filter(record => record.kind === "emblem").length*8;
    };
    offer([...rows].sort((a,b) => affinity(b)-affinity(a))[0]);
  }
  // A reachable carry can seed a cheaper board even if the full guide uses a
  // late unlock. The generated roster still goes through the usual eligibility checks.
  const preparedCarry = rows.find(row => row.practical.path.steps.some(step => step.id === row.profile.main &&
    step.setup?.own >= step.setup?.goal && !step.blocked &&
    fitGoldToLevel(step.minLevel).min <= row.practical.spendable) &&
    row.inventory.items.some(item => item.status === "fit" && item.unit === row.profile.main && fitFocusedItem(item)));
  if (!fitPracticalPressure().urgent) offer(preparedCarry);
  offer(rows.find(row => row.roll !== rows[0]?.roll));
  offer(rows.find(row => Math.sign(row.profile.ad-row.profile.ap) !== Math.sign((rows[0]?.profile.ad || 0)-(rows[0]?.profile.ap || 0))));
  for (const row of rows) {
    if (seeds.length >= 5) break;
    offer(row);
  }
  // Keep one distinct recipe from an anchored family so a cheaper trait line
  // can be assembled even when its authored full board includes a late unlock.
  const alternatives = rows.filter(row => !seeds.includes(row) && seeds.some(seed =>
    seed.comp.id !== row.comp.id && seed.profile.main === row.profile.main &&
    compPrimary(seed.comp.id) === compPrimary(row.comp.id) && fitCopies(seed.profile.main) > 0));
  if (fitPracticalPressure().urgent) {
    alternatives.sort((a,b) => Number(fitKnownCopies(b.profile.main) >= 3)*units[b.profile.main].cost -
      Number(fitKnownCopies(a.profile.main) >= 3)*units[a.profile.main].cost ||
      b.practical.ownedSlots-a.practical.ownedSlots || b.score-a.score);
  }
  const alternate = alternatives[0];
  if (alternate) seeds.push(alternate);
  return seeds;
}

function fitSearchCandidates(row, level, emblemTraits, requireAll, deadline, practical = false, ownedPartner) {
  const {comp} = row;
  const source = compLevelSourceBoard(comp);
  const sourceIds = new Set(source.map(member => member.unit));
  const immediate = level === fitDraft.level && (level <= 7 || practical);
  const carry = row.profile.main;
  const allowed = id => fitSearchMemberAllowed(id,level,sourceIds.has(id),practical) &&
    (!ownedPartner || id === carry || fitKnownCopies(id) > 0 || units[id].cost < 5 && (!units[id].unlock || fitUnlocked(id)));
  const tankChoices = source.filter(member => fitRoles(member.unit).tank)
    .sort((a,b) => b.items.length-a.items.length || units[b.unit].cost-units[a.unit].cost);
  const tank = tankChoices.find(member => allowed(member.unit) && (!practical || fitCopies(member.unit)))?.unit ||
    (practical && fitDraft.units.filter(id => fitRoles(id).tank && allowed(id))
      .sort((a,b) => fitCopies(b)-fitCopies(a) || units[b].cost-units[a].cost)[0]) ||
    tankChoices.find(member => allowed(member.unit))?.unit ||
    (ownedPartner && fitDraft.units.filter(id => fitRoles(id).tank && allowed(id))
      .sort((a,b) => fitCopies(b)-fitCopies(a) || units[b].cost-units[a].cost)[0]);
  const authoredEmblemTraits = new Set(source.flatMap(member => [
    ...(member.grantedTraits || []),...member.items.map(editorTraitForItem).filter(Boolean)
  ]));
  const pinned = new Set([carry,tank,ownedPartner,...fitDraft.keep,...row.rollTargets.map(target => target.id)].filter(Boolean));
  for (const member of source) {
    if (member.items.some(id => editorTraitForItem(id)) || fitCopies(member.unit) >= 9) pinned.add(member.unit);
  }
  if ([...pinned].some(id => !allowed(id))) return [];

  const ownIds = new Set(fitDraft.units);
  const collabIds = new Set(fitUsableCollab());
  const primaryTraits = new Set([...units[carry].traits,...(tank ? units[tank].traits : [])]);
  const partnerTraits = ownedPartner ? units[ownedPartner].traits.filter(id => !traits[id]?.tags.includes("unique")) : [];
  const pairedMilestones = ownedPartner ? row.profile.active.filter(entry => !entry.unique &&
    entry.members.some(id => id === ownedPartner || id === row.profile.tankId)) : [];
  const sourceTraits = new Set(source.flatMap(member => units[member.unit].traits));
  const makeCandidate = (id, index, model) => {
    const nativeTraits = [...new Set([
      ...units[id].traits,...(model?.grantedTraits || []),
      ...(model?.items.map(editorTraitForItem).filter(Boolean) || []),
      ...(collabIds.has(id) ? [fitSearchCollabTrait] : [])
    ])].filter(trait => traits[trait]?.levels.length);
    const cost = units[id].cost;
    const star = model?.copy ? model.star : fitSearchStar(id,model);
    const emblemMatch = emblemTraits.map(trait => nativeTraits.includes(trait) ? 0 : fitEmblemHolderMatch(id,trait));
    return {id,index,model,star,cost,nativeTraits,emblemMatch,tank:fitRoles(id).tank,
      size:units[id].name === "Baron Nashor" ? 2 : 1};
  };

  const affinity = id => {
    const native = units[id].traits;
    return (sourceIds.has(id) ? 20 : 0) + Math.min(9,fitCopies(id)) * (immediate ? 6 : 2) +
      native.reduce((sum,trait) => sum + (primaryTraits.has(trait) ? 7 : 0) +
        (emblemTraits.includes(trait) ? 4 : 0) + (sourceTraits.has(trait) ? 1.5 : 0),0) +
      (collabIds.has(id) ? 4 : 0) + (fitRoles(id).tank ? 2 : 0) +
      (units[id].cost <= 4 ? units[id].cost : level >= 9 ? 5 : 1);
  };
  const ids = unitList.filter(allowed)
    .sort((a,b) => affinity(b)-affinity(a));
  // Keep all eligible source units and requested units in the pool, even when a
  // cheap unit scores low in this target level.
  const emblemUnits = emblemTraits.flatMap(trait => ids.filter(id => units[id].traits.includes(trait)).slice(0,6));
  const emblemHolders = emblemTraits.flatMap(trait => ids
    .filter(id => !units[id].traits.includes(trait) && units[id].traits.some(native => sourceTraits.has(native)))
    .map(id => ({id,match:fitEmblemHolderMatch(id,trait)}))
    .filter(({match}) => match >= 3)
    .sort((a,b) => (b.match*3 + affinity(b.id))-(a.match*3 + affinity(a.id)))
    .slice(0,6).map(({id}) => id));
  const selectedIds = new Set([...ids.slice(0,24),...ids.filter(id => sourceIds.has(id) || ownIds.has(id)),...emblemUnits,...emblemHolders]);
  const candidates = [...selectedIds].map((id,index) => makeCandidate(id,index,source.find(member => member.unit === id && !member.copy)));
  for (const model of source.filter(member => member.copy && selectedIds.has(member.unit))) {
    candidates.push(makeCandidate(model.unit,candidates.length,model));
  }

  const movable = candidates.filter(member => !pinned.has(member.id) || member.model?.copy);
  const seed = candidates.filter(member => pinned.has(member.id) && !member.model?.copy);
  const empty = {members:[],size:0,tanks:0,four:0,five:0,counts:new Map(),owned:0,retained:0,quality:0,collab:0,buy:0};
  const maxFour = level === 7 ? 3 : level === 8 ? 5 : level;
  const maxFive = level >= 9 ? Math.min(level,level-6) : level === 8 ? 2 : 1;

  const add = (state, member) => {
    const size = state.size + member.size;
    const four = state.four + Number(member.cost === 4);
    const five = state.five + Number(member.cost >= 5);
    if (size > level || four > maxFour || five > maxFive || state.members.includes(member)) return null;
    const existing = state.members.find(placed => placed.id === member.id);
    if (member.model?.copy ? !existing : existing) return null;
    if (fitSearchAkaliForms.has(member.id) && state.members.some(placed => fitSearchAkaliForms.has(placed.id))) return null;
    const counts = new Map(state.counts);
    if (!existing) {
      for (const trait of member.nativeTraits) {
        counts.set(trait,(counts.get(trait) || 0) + (trait === fitSearchKdaTrait ? member.star : 1));
      }
    }
    return {members:[...state.members,member],size,four,five,counts,tanks:state.tanks+Number(member.tank),
      retained:state.retained+Number(sourceIds.has(member.id)),owned:state.owned+Math.min(9,fitCopies(member.id)),
      quality:state.quality + (member.star-1)*2 + Math.min(5,member.cost) - Number(Boolean(units[member.id].unlock) && !ownIds.has(member.id)),
      collab:counts.get(fitSearchCollabTrait) || 0,
      buy:state.buy + (fitCopies(member.id) > Number(member.model?.copy || false) ? 0 : member.cost)};
  };

  let initial = empty;
  for (const member of seed) {
    initial = add(initial,member);
    if (!initial) return [];
  }
  const weight = (trait, count) => {
    if (traits[trait].tags.includes("unique")) return 0;
    const levels = traits[trait].levels;
    const index = levels.findLastIndex(level => count >= level);
    const next = levels[index+1];
    const progress = next ? (count-(levels[index] || 0))/(next-(levels[index] || 0)) : 0;
    if (trait === fitSearchCollabTrait) return (index+1)*3 + progress;
    if (fitSearchEconomyTraits.has(trait)) return (index+1)*2 + progress;
    return ((index+1)*8 + progress*2.5) * (primaryTraits.has(trait) ? 1.65 : 1);
  };
  const emblemPotential = (state, trait) => {
    if (authoredEmblemTraits.has(trait) || !traits[trait]?.levels.length) return 0;
    const count = state.counts.get(trait) || 0;
    const add = trait === fitSearchKdaTrait ? 2 : 1;
    const next = traits[trait].levels.find(level => count < level);
    if (!next || next <= add && count === 0) return 0;
    const missingAfterEmblem = Math.max(0,next-count-add);
    const closeness = (next-add-missingAfterEmblem)/(next-add);
    return Math.max(0,closeness)*3 + (missingAfterEmblem === 0 ? 8 : 0);
  };
  const structuralScore = (state, emblemWeight) => {
    let score = state.retained * (immediate ? .85 : 1.75) + state.owned * (immediate ? 4 : 1.1) + state.quality*.8;
    score += Math.min(state.tanks,3)*6;
    if (practical) score -= state.buy * 3;
    score -= 25*Math.max(0,2-state.tanks-(level-state.size));
    for (const [trait,count] of state.counts) score += weight(trait,count);
    for (const {id,active} of pairedMilestones) {
      const count = state.counts.get(id) || 0;
      const reached = Math.min(1,count/active);
      score += reached * (partnerTraits.includes(id) ? 14 : 8) + Number(reached === 1)*8;
    }
    for (const trait of emblemTraits) score += emblemWeight*emblemPotential(state,trait);
    return score;
  };

  const scan = (emblemWeight,width) => {
    const lanes = Array.from({length:level+1},() => new Map());
    lanes[initial.size].set("seed",{state:initial,value:structuralScore(initial,emblemWeight)});
    for (let size = initial.size; size < level; size++) {
      if (performance.now() >= deadline) return [];
      const beam = [...lanes[size].values()].sort((a,b) => b.value-a.value).slice(0,width);
      for (const {state} of beam) {
        for (const member of movable) {
          const next = add(state,member);
          if (!next) continue;
          const key = next.members.map(placed => placed.index).sort((a,b) => a-b).join(",");
          if (lanes[next.size].has(key)) continue;
          lanes[next.size].set(key,{state:next,value:structuralScore(next,emblemWeight)});
        }
      }
    }

    const originalKey = source.map(member => member.unit).sort().join(",");
    return [...lanes[level].values()]
      .filter(({state}) => state.tanks >= 2 && state.members.some(member => !member.tank && member.id !== carry) &&
        (!ownedPartner || partnerTraits.some(id => (state.counts.get(id) || 0) >= traits[id]?.levels[0])) &&
        state.members.map(member => member.id).sort().join(",") !== originalKey)
      .sort((a,b) => b.value-a.value);
  };
  const finalists = scan(.65,9);
  const candidatesByStyle = new Set(finalists.slice(0,practical ? 3 : 2));
  if (emblemTraits.length) {
    for (const option of scan(requireAll ? 5 : 2.9,7).slice(0,2)) candidatesByStyle.add(option);
  }
  if (collabIds.size >= 3 && requireAll === false) {
    const collabBoard = finalists.find(({state}) => state.collab >= 3);
    if (collabBoard) candidatesByStyle.add(collabBoard);
  }
  const nearby = [];
  if (!ownedPartner && emblemTraits.length && performance.now() < deadline) {
    const authored = candidates.filter(member => member.model);
    const authoredState = authored.reduce((state,member) => state && add(state,member),empty);
    const donors = [finalists[0]?.state,authoredState]
      .filter(state => state?.size === level && state.tanks >= 2 &&
        [...pinned].every(id => state.members.some(member => member.id === id)));
    const bestByIncoming = new Map();
    const emphasis = requireAll ? 5 : 2.9;
    for (const state of new Set(donors)) {
      if (performance.now() >= deadline) break;
      const value = structuralScore(state,emphasis);
      const present = new Set(state.members.map(member => member.id));
      for (const outgoing of state.members) {
        if (pinned.has(outgoing.id) || outgoing.model?.copy ||
            state.members.some(member => member.id === outgoing.id && member.model?.copy)) continue;
        const partial = state.members.filter(member => member !== outgoing)
          .reduce((previous,member) => previous && add(previous,member),empty);
        if (!partial) continue;
        for (const incoming of movable) {
          if (present.has(incoming.id) || incoming.size !== outgoing.size) continue;
          const swap = add(partial,incoming);
          if (!swap || swap.tanks < 2 || !swap.members.some(member => !member.tank && member.id !== carry)) continue;
          const affinity = Math.max(0,...emblemTraits.map((trait,index) =>
            emblemPotential(swap,trait) >= 8 ? incoming.emblemMatch[index]-outgoing.emblemMatch[index] : 0));
          const improvement = structuralScore(swap,emphasis)-value;
          if (affinity < 1 && improvement <= 0) continue;
          const option = {state:swap,swap:{out:outgoing.id,in:incoming.id,previous:state},affinity,
            value:improvement + affinity*4 + (fitCopies(incoming.id) ? 4 : 0)};
          if (option.value > (bestByIncoming.get(incoming.id)?.value ?? -Infinity)) bestByIncoming.set(incoming.id,option);
        }
      }
    }
    const choices = [...bestByIncoming.values()].sort((a,b) => b.value-a.value);
    const holder = choices.find(option => option.affinity >= 2);
    if (holder) nearby.push(holder);
    nearby.push(...choices.filter(option => option !== holder).slice(0,2-nearby.length));
  }
  const lineupKey = state => state.members.map(member => member.id).sort().join(",");
  const lineups = new Map([...candidatesByStyle,...nearby].map(option => [lineupKey(option.state),option]));
  const place = state => compLevelPosition(state.members.map(member => ({
      ...member.model,unit:member.id,star:member.star,items:[...(member.model?.items || [])]
    })),source);
  return [...lineups.values()].map(({state,swap}) => ({
    roster:place(state),source,baseLevel:row.level,
    swap:swap && {...swap,previous:place(swap.previous)}
  }));
}

function fitOwnedPartnerRoutes(rows,levels,emblemTraits,selected,deadline) {
  const candidates = rows.filter(row => !row.roll && row.ownedPartner && row.practical.ownedSlots >= 2 &&
    row.practical.locked.some(id => id !== row.profile.main));
  const families = new Set();
  const results = [];
  const ownedFit = row => Math.min(3,fitKnownCopies(row.ownedPartner))*4 + units[row.ownedPartner].cost*4 +
    row.practical.ownedSlots*4 + (row.score + row.practical.path.penalty)*.15;
  candidates.sort((a,b) => ownedFit(b)-ownedFit(a));
  for (const row of candidates) {
    if (performance.now() >= deadline || families.size >= 2) break;
    const family = compPrimary(row.comp.id);
    if (families.has(family)) continue;
    const level = levels.find(level => level >= Math.min(8,row.level) && level >= (units[row.profile.main].unlock?.level || 0));
    if (!level) continue;
    const options = fitSearchCandidates(row,level,emblemTraits,ui.flexAll,deadline,false,row.ownedPartner);
    const scored = options.map(candidate => {
      const {roster,source,baseLevel} = candidate;
      const sourceTank = source.find(member => member.unit === row.profile.tankId);
      if (sourceTank && !roster.some(member => member.unit === sourceTank.unit)) {
        const replacement = roster.filter(member => fitRoles(member.unit).tank)
          .sort((a,b) => b.items.length-a.items.length || units[b.unit].cost-units[a.unit].cost)[0];
        if (replacement && !replacement.items.length) replacement.items = sourceTank.items.filter(id =>
          referenceForBoardItem(id)?.kind === "gear");
      }
      const next = fitScore(row.comp,fitApplyInventory(row.comp,roster,selected,{fast:true}),selected);
      const before = source.map(member => member.unit);
      const after = roster.map(member => member.unit);
      return {...next,generated:true,baseLevel,partnerRoute:true,
        removed:previewLineupDifference(before,after),added:previewLineupDifference(after,before)};
    }).filter(option => option.profile.tankCount >= 2 && !option.practical.path.blocked &&
      option.profile.active.some(entry => !entry.unique && entry.members.includes(row.ownedPartner)) &&
      (!ui.flexAll || fitInventoryMatches(option,selected)));
    const retain = option => row.profile.active.filter(trait => !trait.unique &&
      trait.members.some(id => id === row.ownedPartner || id === row.profile.tankId) &&
      option.profile.active.some(entry => entry.id === trait.id && entry.active >= trait.active)).length * 4;
    const best = scored.sort((a,b) => b.score + retain(b) - a.score - retain(a))[0];
    if (best) {
      families.add(family);
      results.push(best);
    }
  }
  return results;
}

function fitSearchBoards(rows, selected) {
  const levels = fitSearchLevels();
  if (!rows.length || !levels.length) return rows;
  const emblemTraits = [...new Set(selected.filter(record => record.kind === "emblem").map(traitForEmblem).filter(Boolean))];
  const seeds = fitSearchSeeds(rows,emblemTraits);
  const pressure = fitPracticalPressure();
  const deadline = performance.now()+1350;
  const output = [...rows,...fitOwnedPartnerRoutes(rows,levels,emblemTraits,selected,Math.min(deadline,performance.now()+250))];
  for (const level of levels) {
    for (const row of seeds) {
      if (performance.now() >= deadline) return output;
      const near = level === fitDraft.level && (fitDraft.units.length > 0 || pressure.urgent);
      const candidates = fitSearchCandidates(row,level,emblemTraits,ui.flexAll,deadline,near);
      const scored = [];
      for (const candidate of candidates) {
        if (performance.now() >= deadline) break;
        const applied = fitApplyInventory(row.comp,candidate.roster,selected,{fast:true});
        const next = fitScore(row.comp,applied,selected);
        if (next.profile.tankCount < 2 || ui.flexAll && !fitInventoryMatches(next,selected)) continue;
        const before = candidate.source.map(member => member.unit);
        const after = candidate.roster.map(member => member.unit);
        const assignment = candidate.swap && next.assignments.find(({record,unit}) =>
          record.kind === "emblem" && unit === candidate.swap.in &&
          fitEmblemHolderMatch(unit,traitForEmblem(record)) > fitEmblemHolderMatch(candidate.swap.out,traitForEmblem(record)));
        const swap = assignment ? {...candidate.swap,record:assignment.record} : null;
        scored.push({...next,generated:true,baseLevel:candidate.baseLevel,swap,
          removed:previewLineupDifference(before,after),added:previewLineupDifference(after,before)});
      }
      scored.sort((a,b) => b.score-a.score);
      if (!scored.length) continue;
      const offer = ({swap,...result},alternate=false) => {
        if (!swap) {
          output.push(result);
          return true;
        }
        const key = board => board.map(member => member.unit).sort().join(",");
        const previousKey = key(swap.previous);
        const previous = [...scored,row].find(option => key(option.roster) === previousKey) ||
          fitScore(row.comp,fitApplyInventory(row.comp,swap.previous,selected,{fast:true}),selected);
        if (result.score > previous.score) {
          const before = new Map(previous.profile.active.filter(trait => !trait.unique).map(trait => [trait.id,trait.active]));
          const after = new Map(result.profile.active.filter(trait => !trait.unique).map(trait => [trait.id,trait.active]));
          const traits = [...new Set([...before.keys(),...after.keys()])]
            .map(id => ({id,before:before.get(id) || 0,after:after.get(id) || 0}))
            .filter(trait => trait.before !== trait.after);
          result.emblemSwap = {out:swap.out,in:swap.in,record:swap.record,traits};
        }
        if (alternate && !result.emblemSwap) return false;
        output.push(result);
        return true;
      };
      offer(scored[0]);
      if (!output.at(-1).emblemSwap) {
        scored.slice(1).some(option => option.swap && fitCopies(option.swap.in) > 0 &&
          performance.now() < deadline && offer(option,true));
      }
    }
  }
  return output;
}
