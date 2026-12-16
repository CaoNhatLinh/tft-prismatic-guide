"use strict";

const fitTankItemIds = new Set([
  "da_bramblevest", "da_crownguard", "da_dragonsclaw", "da_evenshroud",
  "da_gargoylestoneplate", "da_ionicspark", "da_protectorsvow", "da_spiritvisage",
  "da_steadfastheart", "da_sunfirecape", "da_warmogsarmor",
]);

const fitGeneralItemIds = new Set([
  "da_adaptivehelm", "da_edgeofnight", "da_giantslayer", "da_handofjustice",
  "da_lastwhisper", "da_morellonomicon", "da_quicksilver", "da_redbuff",
  "da_radiantluckyitemchest", "da_thiefsgloves", "da_voidstaff",
]);



const fitGeneralCarryItems = new Set(["da_edgeofnight","da_giantslayer","da_handofjustice","da_quicksilver"]);

const fitItemWeights = {
  artifact: {fit:25,spare:-17,unused:-23},
  specialized: {fit:17,spare:-9,unused:-14},
  general: {fit:4,spare:1,unused:-1},
  tank: {fit:5,spare:0,unused:0},
};

function fitItemBase(record) {
  if (record.kind !== "radiant") return record;
  const baseId = window.ITEM_DETAILS?.byId[record.id]?.base;
  return referenceById.get(baseId) || referenceItem(record.name.replace(/^(Radiant|Prismatic) /i,"")) || record;
}

function fitItemPriority(record) {
  if (record.kind === "artifact") return "artifact";
  const {id} = fitItemBase(record);
  if (fitTankItemIds.has(id)) return "tank";
  if (fitGeneralItemIds.has(id)) return "general";
  return "specialized";
}

function fitItemCombatSlot(row,unit) {
  const tank = row.profile.units?.find(member => member.id === unit)?.tank ?? fitRoles(unit).tank;
  if (tank) return "tank";
  if (unit === row.profile.main || row.comp.carries.includes(unit)) return "carry";
  const alternative = row.comp.roster.find(member => member.unit === unit);
  const build = row.roster.find(member => member.unit === unit);
  const offensiveGear = member => member?.items.map(referenceForBoardItem).filter(record => record &&
    (record.kind === "gear" || record.kind === "artifact" || record.kind === "radiant") &&
    fitItemPriority(record) !== "tank").length || 0;
  if (offensiveGear(alternative) >= 2 && offensiveGear(build) >= 2) return "carry";
  return "support";
}

function fitItemArtifactEvidence(record,unit,row) {
  const direct = window.TFT_FLOW_CONDITIONS?.rows.some(entry => entry.id === record.id &&
    entry.category === "artifact" && entry.teams[row.comp.id]?.[1] === unit);
  if (direct) return true;
  const sample = window.TFT_ARTIFACT_BUILDS?.byItem[record.id]?.holders.find(entry => entry.unit === unit);
  if (sample?.sample >= 500 && sample.delta > 0) return false;
  if (sample?.sample >= 500 && sample.delta < -.08) {
    const sampleStar = units[unit].cost <= 3 ? 3 : 2;
    return row.roster.some(member => member.unit === unit && member.star >= sampleStar) ||
      (sampleStar === 3 && row.rerollPlan?.required.some(target => target.id === unit));
  }
  return false;
}

function fitArtifactHolderValue(record,unit) {
  const sample = window.TFT_ARTIFACT_BUILDS?.byItem[record.id]?.holders.find(entry => entry.unit === unit);
  const observed = sample?.sample >= 500 ? Math.max(-5,Math.min(9,-sample.delta*14)) : 0;
  const signature = itemTargets.get(record.key)?.get(unit)?.basis === "signature";
  return observed + (signature ? 4 : 0);
}

function fitItemUnitStatus(record,unit,row,priority = fitItemPriority(record)) {
  if (!unit || !row.roster.some(member => member.unit === unit)) return "unused";
  const role = fitItemCombatSlot(row,unit);
  const base = fitItemBase(record);
  const includesItem = member => member.items.some(id => {
    const item = referenceForBoardItem(id);
    return item?.id === record.id || item?.id === base.id;
  });
  const onTemplate = row.comp.roster.some(member => member.unit === unit && includesItem(member));
  const target = itemTargets.get(record.key)?.get(unit) || itemTargets.get(base.key)?.get(unit);
  const strongEvidence = onTemplate || target?.comps.has(row.comp.id) ||
    ["board","signature","combo","artifact"].includes(target?.basis) ||
    (priority === "artifact" && fitItemArtifactEvidence(record,unit,row));

  if (priority === "tank") return role === "tank" ? "fit" : "spare";
  if (priority === "general") {
    if (fitGeneralCarryItems.has(base.id)) return role === "carry" || onTemplate ? "fit" : "spare";
    return role !== "support" || strongEvidence ? "fit" : "spare";
  }
  if (priority === "artifact") {
    if (!strongEvidence) return "spare";
    return role !== "support" || onTemplate ? "fit" : "spare";
  }
  if (role !== "carry") return "spare";
  if (strongEvidence) return "fit";
  // Stacking attack speed needs evidence beyond the generic marksman role.
  return base.id !== "da_guinsoosrageblade" && target?.basis === "role" ? "fit" : "spare";
}

function fitInventoryRelevance(row,selected) {
  const items = selected.filter(record => ["gear","artifact","radiant"].includes(record.kind)).map(record => {
    const chosen = row.assignments.find(assignment => assignment.record.id === record.id);
    const unit = chosen?.unit;
    const priority = fitItemPriority(record);
    const status = fitItemUnitStatus(record,unit,row,priority);
    const label = status === "unused" ? "Chưa thấy tướng cầm" : status === "spare" ?
      unitLabel(unit) + " chỉ cầm tạm" : unitLabel(unit) + " dùng hiệu quả";
    return {record,unit,status,priority,label};
  });
  return {score:items.reduce((score,item) => score + fitItemWeights[item.priority][item.status],0),items};
}
