"use strict";

// TFT Flow uses the same Graves and Zac build templates on these two guides.
const artifactGuideAliases = {
  "juggernaut-graves": {
    profile:"beach-pop", holders:["da_graves19","da_zac19"],
    url:"https://tftflow.com/composition/set19/juggernaut-trickshots",
  },
};

const gravesDefensiveArtifact = {
  source:"TFT Academy", patch:"19.1b", url:"https://tftacademy.com/tierlist/comps/set-19-graves-juggs",
  note:"Lựa chọn phòng thủ khi Graves cần sống qua sát thương dồn.", preferredSlot:"da_handofjustice",
};

function artifactLoadoutKey(records) {
  return records.map(record => record.id || record.original.toLowerCase()).sort().join("|");
}

function artifactLoadoutHolders(comp) {
  const roster = new Map(comp.roster.map(member => [member.unit,member]));
  const primaryTank = [...roster.values()].filter(member => roleKey(member.unit) === "Tank" && member.items.length >= 2)
    .sort((a,b) => b.items.length - a.items.length || units[b.unit].cost - units[a.unit].cost)[0];
  return [...new Set([...comp.carries,primaryTank?.unit])].filter(id => roster.has(id)).map(id => roster.get(id));
}

function artifactProtectedItem(record) {
  return record.kind === "emblem" || record.kind === "board";
}

function authoredAlternateLoadouts(comp,member,equipped) {
  const alias = artifactGuideAliases[comp.id];
  const own = compLoadoutSources[comp.id]?.units[member.unit];
  const aliased = !own && alias?.holders.includes(member.unit);
  const source = own || (aliased && compLoadoutSources[alias.profile]?.units[member.unit]);
  if (!source) return [];
  const url = (aliased ? alias.url : comp.sources?.find(entry => entry.url?.includes("tftflow.com/composition/set19/"))?.url) ||
    ("https://tftflow.com/composition/set19/" + comp.id);
  const locked = equipped.filter(item => artifactProtectedItem(item) || (comp.requirement && item.kind === "artifact"));
  const rows = [];
  for (const [mode,ids] of Object.entries(source)) {
    if (ids.length !== 3 || (mode !== "bis" && !mode.startsWith("alt"))) continue;
    const slots = ids.map(slot => slot.map(buildRecord).filter(record => record?.image || record?.original));
    if (slots.some(slot => !slot.length)) continue;
    const base = slots.map(slot => slot[0]);
    const alternatives = slots.flatMap((slot,index) => slot.slice(1).filter(record => record.kind === "artifact")
      .map(record => base.map((item,position) => position === index ? record : item)));
    for (const items of [base,...alternatives]) {
      const artifact = items.find(record => record.kind === "artifact");
      if (!artifact && (aliased || mode === "bis")) continue;
      if (locked.some(record => !items.some(item => item.id === record.id))) continue;
      rows.push({unit:member.unit,items,artifact,source:"TFT Flow",patch:window.TFT_FLOW_CONDITIONS.patch,url});
    }
  }
  return rows;
}

function artifactHolderEvidence(comp,unit) {
  const evidence = window.TFT_ARTIFACT_BUILDS;
  const direct = window.TFT_FLOW_CONDITIONS.rows.filter(row => row.category === "artifact" && row.teams[comp.id]?.[1] === unit)
    .sort((a,b) => flowConditionRanks.indexOf(a.teams[comp.id][0]) - flowConditionRanks.indexOf(b.teams[comp.id][0]))
    .map(row => [row.id,{source:"TFT Flow",patch:window.TFT_FLOW_CONDITIONS.patch,url:flowConditionsSource}]);
  const best = new Map(direct);
  if (comp.id === "juggernaut-graves" && unit === "da_graves19") {
    best.set("da_artifact_deathsdefiance",gravesDefensiveArtifact);
  }
  const statistical = [];
  for (const [id,{holders,url,note}] of Object.entries(evidence?.byItem || {})) {
    if (best.has(id)) continue;
    const row = holders.find(entry => entry.unit === unit);
    const meta = row && evidence.sources[row.source];
    if (meta) statistical.push([id,{
      source:meta.name || meta.label, patch:row.patch || meta.patch, url:row.url || url || meta.url,
      sample:row.sample, delta:row.delta, note,
    }]);
  }
  statistical.sort(([,a],[,b]) => a.delta - b.delta || b.sample - a.sample);
  for (const [id,row] of statistical) best.set(id,row);
  return best;
}

function derivedArtifactLoadouts(comp,member,equipped) {
  const profile = unitLoadouts.get(member.unit);
  const base = equipped.slice(0,3);
  if (base.length < 2 && profile && !profile.fromRole) {
    for (const gear of profile.core) {
      if (gear.kind === "gear" && !base.includes(gear)) base.push(gear);
      if (base.length === 2) break;
    }
  }
  if (base.length < 2) return [];
  const gatedByArtifact = comp.requirement && base.some(item => item.kind === "artifact");
  if (gatedByArtifact) return [];
  const replace = base.length < 3 ? base.length : base.findIndex(record => record.kind === "artifact");
  const slot = replace >= 0 ? replace : base.findLastIndex(record => !artifactProtectedItem(record));
  if (slot < 0) return [];
  return [...artifactHolderEvidence(comp,member.unit)].flatMap(([id,evidence]) => {
    const artifact = referenceById.get(id);
    if (artifact?.kind !== "artifact" || base.some(item => item.id === id)) return [];
    const items = [...base];
    const preferredSlot = base.findIndex(item => item.kind === "gear" && item.id === evidence.preferredSlot);
    items[preferredSlot >= 0 ? preferredSlot : slot] = artifact;
    return [{unit:member.unit,items,artifact,...evidence,suggested:true}];
  });
}

function compAlternateLoadouts(comp,emblems) {
  const authored = [];
  const suggested = [];
  const known = new Set();
  for (const member of artifactLoadoutHolders(comp)) {
    const equipped = tierPreviewEquipped(member,emblems);
    const key = row => member.unit + ":" + artifactLoadoutKey(row);
    known.add(key(equipped));
    const exact = authoredAlternateLoadouts(comp,member,equipped);
    const options = derivedArtifactLoadouts(comp,member,equipped);
    const sourcedArtifacts = new Set(exact.map(row => row.artifact?.id));
    for (const row of [...exact,...options.filter(candidate => !sourcedArtifacts.has(candidate.artifact.id))]) {
      const loadout = key(row.items);
      if (known.has(loadout)) continue;
      known.add(loadout);
      (row.suggested ? suggested : authored).push(row);
    }
  }
  const exactArtifacts = authored.filter(row => row.artifact);
  const ordinary = authored.filter(row => !row.artifact);
  return [...exactArtifacts,...suggested,...ordinary];
}
