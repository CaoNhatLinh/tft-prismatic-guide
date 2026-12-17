"use strict";

const strategy = window.TFT_STRATEGIES;
const referenceByKey = new Map();
const referenceById = new Map();
const referenceByItemName = new Map();
const unitLoadouts = new Map();
const itemTargets = new Map();
const upgradeRarity = { 1:"Bạc", 2:"Vàng", 3:"Kim cương" };
const roleNamesVi = {
  "Attack Assassin":"Sát Thủ Vật Lý", "Hybrid Assassin":"Sát Thủ Hỗn Hợp", "Magic Assassin":"Sát Thủ Phép",
  "Attack Caster":"Thuật Sư Vật Lý", "Hybrid Caster":"Thuật Sư Hỗn Hợp", "Magic Caster":"Thuật Sư Phép",
  "Attack Fighter":"Đấu Sĩ Vật Lý", "Hybrid Fighter":"Đấu Sĩ Hỗn Hợp", "Magic Fighter":"Đấu Sĩ Phép",
  "Attack Marksman":"Xạ Thủ Vật Lý", "Hybrid Marksman":"Xạ Thủ Hỗn Hợp", "Magic Marksman":"Xạ Thủ Phép",
  "Attack Specialist":"Đặc Thù Vật Lý", "Hybrid Specialist":"Đặc Thù Hỗn Hợp", "Magic Specialist":"Đặc Thù Phép",
  "Attack Tank":"Đỡ Đòn Vật Lý", "Hybrid Tank":"Đỡ Đòn Hỗn Hợp", "Magic Tank":"Đỡ Đòn Phép"
};
const itemAliases = {
  rapidfire:"rapidfirecannon", goldenticket:"prismaticticket", glasscannoni:"glasscannon", capitalgainsi:"capitalgains",
  healingorbsi:"healingorbs", goodforsomethingi:"goodforsomething", pandorasitemsi:"pandorasitems"
};

function nameKey(name) {
  const key = normalize(name).replace(/[^\p{L}\p{N}+]/gu,"");
  return itemAliases[key] || key;
}
const referenceKey = (kind,name) => kind + ":" + nameKey(name);
const referenceEntry = (kind,name) => referenceByKey.get(referenceKey(kind,name));
const referenceItem = (name) => referenceByItemName.get(nameKey(name));
const referenceForBoardItem = (id) => referenceById.get(id.toLowerCase()) || referenceItem(items[id]?.name || "");
const traitForEmblem = (record) => Object.keys(traits).find(id => nameKey(traits[id].name) === nameKey(record.name.replace(/ Emblem$/i,"")));

function initializeReference() {
  for (const [kind,id,name,vi,image,rarity] of window.TFT_REFERENCE.entries) {
    const key = referenceKey(kind,name);
    const record = { key,kind,id,name,vi,image,rarity };
    referenceByKey.set(key,record);
    referenceById.set(id,record);
    if (kind !== "augment") referenceByItemName.set(nameKey(name),record);
  }
}

function boardItem(id) {
  const record = referenceById.get(id.toLowerCase());
  if (!items[id] && record) items[id] = { name:record.name,image:record.image };
  return id;
}

function matchingItemLinks(unit, equipment, grade, basis, note = "", comp = "") {
  if (!equipment) return;
  const unitIdRoles = itemTargets.get(equipment.key) || new Map();
  const current = unitIdRoles.get(unit) || { unit,record:equipment,grade:"B",note:"",basis:"role",comps:new Set() };
  const strengths = { role:0, emblem:1, alternate:2, artifact:3, board:4, signature:5, combo:6 };
  if (strengths[basis] >= strengths[current.basis]) {
    current.basis = basis;
    if (note) current.note = note;
  }
  if (grades[grade] < grades[current.grade]) current.grade = grade;
  if (comp) current.comps.add(comp);
  unitIdRoles.set(unit,current);
  itemTargets.set(equipment.key,unitIdRoles);
}

function compItemSwaps(id, equipped) {
  const active = new Set(equipped.map(referenceForBoardItem).filter(Boolean).map(entry => entry.key));
  return replacementRows(id,active,4);
}

function replacementRows(id, active, limit) {
  const output = [];
  const add = (record,note,priority) => {
    if (!record || active.has(record.key) || output.some(row => row.record === record)) return;
    output.push({record,note,priority});
  };
  const handpicked = strategy.signatures[units[id].name]?.swaps || [];
  for (const [name,note] of handpicked) add(referenceItem(name),note,"A");
  if (handpicked.length >= 3) return output.slice(0,limit);
  const byRole = roleKey(id);
  const keepAp = byRole.startsWith("Magic");
  const keepPhysical = byRole.startsWith("Attack") || byRole === "Hybrid Specialist";
  const physicalOnly = new Set(["Kraken's Fury","Infinity Edge","Deathblade"]);
  const magicCritical = new Set(["Jeweled Gauntlet","Rabadon's Deathcap","Archangel's Staff"]);
  for (const [label, itemList, note] of strategy.slotGroups) {
    const pool = split(itemList).map(referenceItem).filter(Boolean);
    if (!pool.some(record => active.has(record.key))) continue;
    if (byRole === "Magic Caster" && label === "Tốc đánh") continue;
    const fit = pool.find(record => !active.has(record.key) && !output.some(row => row.record === record) &&
      !(keepAp && physicalOnly.has(record.name)) && !(keepPhysical && magicCritical.has(record.name)));
    add(fit,label + " · " + note,"B");
    if (output.length >= limit) break;
  }
  return output.slice(0,limit);
}

function roleKey(id) {
  const role = window.TFT_REFERENCE.roles[id] || "";
  if (role.includes("Tank") || (!role && tankPool.has(id))) return "Tank";
  if (role.includes("Reaper")) return role.startsWith("Magic") ? "Magic Assassin" : "Attack Assassin";
  return strategy.roleBuilds[role] ? role : "Magic Specialist";
}

function roleLabel(id) {
  return roleNamesVi[window.TFT_REFERENCE.roles[id]] || "Chưa rõ vai trò";
}

function compStars(comp) {
  const roster = new Map(comp.roster.map(member => [member.unit,member]));
  const [primaryNames = "", optionalNames = ""] = comp.reroll || strategy.reroll[comp.id] || [];
  const primary = split(primaryNames).map(unitId).filter(id => roster.has(id));
  const optional = split(optionalNames).map(unitId).filter(id => roster.has(id) && !primary.includes(id));
  const carryIds = comp.carries.filter(id => roster.has(id));
  const entries = new Map();

  for (const id of primary) entries.set(id,{id,star:3,priority:"main"});
  for (const id of optional) entries.set(id,{id,star:3,priority:"optional"});
  for (const member of comp.roster) {
    if (member.star >= 3 && !entries.has(member.unit)) {
      entries.set(member.unit,{id:member.unit,star:member.star,priority:isReroll(comp) ? "optional" : "sample"});
    }
  }
  const primaryTank = comp.roster.find(member => tankPool.has(member.unit) && member.items.length >= 2)?.unit;
  for (const id of [...carryIds.slice(0,2),primaryTank].filter(Boolean)) {
    const star = comp.selectedStage === "8" ? comp.stars?.[unitLabel(id)] ?? 2 : 2;
    if (star >= 2 && !entries.has(id)) entries.set(id,{id,star,priority:"upgrade"});
  }
  return [...entries.values()];
}

function sampleBuildScore(sample) {
  return sample.records.length * 10 + (4 - grades[sample.comp.tier]) * 4 +
    (sample.comp.carries.includes(sample.unit) ? 10 : 0) +
    (sample.records.filter(e => e.kind === "gear").length * 2);
}

function buildLoadouts() {
  const samples = new Map();
  for (const comp of catalogue) {
    for (const member of compMembers(comp)) {
      const records = [...new Set(member.items.map(referenceForBoardItem).filter(Boolean))];
      if (records.length) {
        const unitSamples = samples.get(member.unit) || [];
        unitSamples.push({ unit:member.unit, comp, records });
        samples.set(member.unit,unitSamples);
      }
      for (const record of records) {
        matchingItemLinks(member.unit,record,"A","board","",comp.id);
      }
      const emblem = exampleEmblem(comp.id)[member.unit];
      if (emblem) matchingItemLinks(member.unit,referenceItem(traits[emblem].name + " Emblem"),"A","board","Ấn được dùng trực tiếp trong bàn mẫu.",comp.id);
    }
  }

  for (const id of unitIds) {
    const name = units[id].name;
    const signed = strategy.signatures[name];
    const builds = (samples.get(id) || []).sort((a,b) => sampleBuildScore(b) - sampleBuildScore(a));
    const sample = builds.find(build => build.records.length > 1);
    const signatureItems = split(signed?.items).map(referenceItem).filter(Boolean);
    const fallback = strategy.roleBuilds[roleKey(id)].map(referenceItem).filter(Boolean);
    const core = signatureItems.length ? signatureItems : sample?.records || (builds.length ? [...new Set([...builds[0].records,...fallback])].slice(0,3) : fallback);

    for (const record of core) {
      if (signatureItems.length) matchingItemLinks(id,record,"S","signature","Món chính trong bộ đồ tham khảo của tướng.");
      else if (!sample?.records.includes(record) && !builds.some(b => b.records.includes(record))) matchingItemLinks(id,record,"B","role","Phù hợp với vai trò " + roleLabel(id).toLowerCase() + ".");
    }
    const alternatives = replacementRows(id,new Set(core.map(record => record.key)),6);
    for (const {record,note,priority} of alternatives) matchingItemLinks(id,record,priority,"alternate",note);
    unitLoadouts.set(id,{core,alternatives,builds,guide:signed?.guide || sample?.comp.url,fromRole:!sample && !signatureItems.length});
  }

  for (const [name, holders, grade, note] of strategy.itemPicks) {
    const record = referenceItem(name);
    if (!record) continue;
    const trait = record.kind === "emblem" && traitForEmblem(record);
    for (const id of split(holders).map(unitId).filter(Boolean)) {
      if (trait && units[id].traits.includes(trait)) continue;
      matchingItemLinks(id,record,grade,"signature",note);
    }
  }
  for (const combo of strategy.combos) {
    const id = unitId(combo.unit);
    for (const record of split(combo.equipment).map(referenceItem)) {
      matchingItemLinks(id,record,combo.tier,"combo","Dùng trong combo " + combo.title + ".",combo.comp);
    }
  }
  for (const id of Object.keys(artifactSpotlight.byUnit)) {
    const context = units[id].cost <= 3 ? "Đối chiếu khi tướng lên 3★. " : "";
    for (const row of artifactSpotlightRows(id)) {
      if (row.recommended) matchingItemLinks(id,row.record,"A","artifact",context + row.note);
    }
  }
  suggestEmblems();
  addRoleOptions();
  for (const radiant of referenceByKey.values()) {
    if (radiant.kind !== "radiant") continue;
    const baseName = radiant.name.replace(/^(Radiant|Prismatic) /,"");
    const base = referenceItem(baseName);
    if (!base || base === radiant) continue;
    for (const match of rankedHolders(base).slice(0,10)) {
      if (itemTargets.get(radiant.key)?.has(match.unit)) continue;
      matchingItemLinks(match.unit,radiant,"B","role",
        "Có thể nâng cấp ô " + itemName(baseName) + " trong bộ đồ của tướng.");
    }
  }
}

function suggestEmblems() {
  const emblems = [...referenceByKey.values()].filter(e => e.kind === "emblem").map(e => [e,traitForEmblem(e)]).filter(([,id]) => id);
  for (const comp of catalogue) {
    const roster = teamBoard(comp);
    const report = evaluate(roster);
    const active = new Map(report.map(row => [row.id,row]));
    for (const [record,trait] of emblems) {
      const line = active.get(trait);
      if (!line?.count) continue;
      const next = traits[trait].levels.find(level => level > line.active);
      if (!next) continue;
      const candidates = roster.filter(member => !member.emblem && !units[member.id].traits.includes(trait) &&
        line.count + (trait === kda ? member.star : 1) >= next);
      for (const member of candidates) {
        matchingItemLinks(member.id,record,"B","emblem",
          "Chạm mốc " + next + " " + traitName(trait) + " với bàn " + comp.title + ".",comp.id);
      }
    }
  }
}

function addRoleOptions() {
  for (const id of unitIds) {
    const role = roleKey(id);
    const isTank = role === "Tank";
    const isRanged = role.includes("Marksman") || role === "Hybrid Specialist";
    const isMelee = role.includes("Fighter") || role.includes("Assassin");
    const artifactNames = isTank ? ["Lightshield Crest","Hullcrusher"] :
      isRanged ? ["Flickerblades","Rapid Firecannon"] :
      isMelee ? ["Infinity Force","Death's Defiance"] : ["Manazane","Dawncore"];
    const emblemNames = isTank ? ["Frontman Emblem","Bodyguard Emblem","Juggernaut Emblem"] :
      isRanged ? ["Swiftstriker Emblem","Hitmaker Emblem","Jazz Emblem"] :
      isMelee ? ["Slayer Emblem","Juggernaut Emblem","Choreographer Emblem"] :
      ["Prodigy Emblem","Arcanist Emblem","Choreographer Emblem"];
    const recommended = kind => [...itemTargets.values()].some(holders => holders.get(id)?.record.kind === kind);
    if (!recommended("artifact")) {
      for (const name of artifactNames) {
        const notes = strategy.itemPicks.find(row => row[0] === name)?.[3] || "";
        matchingItemLinks(id,referenceItem(name),"B","role",notes);
      }
    }
    if (!recommended("emblem")) {
      for (const name of emblemNames) {
        const record = referenceItem(name);
        const trait = record && traitForEmblem(record);
        if (trait && !units[id].traits.includes(trait)) {
          matchingItemLinks(id,record,"B","role","Cân nhắc khi gắn Ấn giúp đội đạt mốc " + traitName(trait) + " mới.");
        }
      }
    }
  }
}

function rankedHolders(record) {
  const rows = [...(itemTargets.get(record.key)?.values() || [])];
  return rows.sort((a,b) => grades[a.grade] - grades[b.grade] ||
    Number(b.basis === "combo") - Number(a.basis === "combo") ||
    b.comps.size - a.comps.size || unitLabel(a.unit).localeCompare(unitLabel(b.unit),"vi"));
}

function applyDataTftItemRanks(records) {
  const kinds = new Map();
  for (const record of records) {
    const stats = dataTft.items[record.id];
    if (!stats || stats.count < 1000) continue;
    if (!kinds.has(record.kind)) kinds.set(record.kind,[]);
    kinds.get(record.kind).push({record,stats});
  }
  for (const rows of kinds.values()) {
    rows.sort((a,b) => a.stats.place - b.stats.place);
    const middle = rows[Math.floor(rows.length / 2)].stats.place;
    const score = ({stats}) => (stats.place * stats.count + middle * 10000) / (stats.count + 10000);
    rows.sort((a,b) => score(a) - score(b));
    for (const [i,{record}] of rows.entries()) {
      const fraction = i / rows.length;
      record.dataTftRank = fraction < .2 ? "S" : fraction < .5 ? "A" : fraction < .85 ? "B" : "C";
      record.dataTftOrder = i;
    }
  }
}

function sourceRanking(entry) {
  if (entry.kind === "augment" && dataTft.augmentTiers[entry.id]) return dataTft.augmentTiers[entry.id];
  if (entry.dataTftRank) return entry.dataTftRank;
  const comps = [...entry.matches].map(id => catalogueById[id]).filter(Boolean);
  const high = comps.filter(comp => grades[comp.tier] <= grades.A).length;
  if (comps.length >= 6 && high >= 2) return "S";
  if (comps.length >= 3 || high) return "A";
  if (comps.length || (itemTargets.get(entry.key)?.size || 0) > 0) return "B";
  return "";
}

function sortedOptions(choices) {
  return choices.sort((a,b) => (grades[a.rank] ?? 9) - (grades[b.rank] ?? 9) ||
    (a.dataTftOrder ?? Infinity) - (b.dataTftOrder ?? Infinity) ||
    b.matches.size - a.matches.size || displayOption(a.kind,a.name).localeCompare(displayOption(b.kind,b.name),"vi"));
}

function itemRoute(record) { return "#tra-cuu/mon/" + encodeURIComponent(record.id); }
function unitRoute(id) { return "#tra-cuu/tuong/" + encodeURIComponent(id); }
function comboRoute(combo) { return "#tra-cuu/combo/" + combo.id; }

function optionImage(record, size = 40, {hint = true} = {}) {
  const facet = record.rarity ? " rarity-" + record.rarity : "";
  const itemHint = hint && record.kind !== "augment" && record.id ? sheetHintItemAttributes(record) : "";
  if (record.image) return '<img class="loot-icon' + facet + '" src="' + esc(record.image) + '" alt="" width="' + size + '" height="' + size + '" loading="lazy" decoding="async"' +
    itemHint + (hint ? craftTooltipAttributes(record) || (itemHint ? ' title=""' : '') : '') + '>';
  return '<span class="loot-icon loot-fallback' + facet + '" aria-hidden="true" style="--icon-size:' + size + 'px"' + itemHint +
    '>' + (record.kind === "augment" ? "✦" : "◇") + '</span>';
}

function itemLink(record, size = 25) {
  const label = displayOption(record.kind,record.name);
  const hint = sheetHintItemAttributes(record);
  return '<a class="item-link" href="' + itemRoute(record) + '"' + hint + '>' + optionImage(record,size) + '<span>' + esc(label) + '</span></a>';
}
