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

function artifactSpotlightRows(unit) {
  const snapshot = window.TFT_ARTIFACT_BUILDS;
  const entries = artifactSpotlight.byUnit[unit] || [];
  return entries.map(id => {
    const details = artifactSpotlight.notes[unit]?.[id];
    const itemSamples = snapshot.byItem[id];
    const measured = itemSamples?.holders.find(holder => holder.unit === unit);
    const sample = details?.sample || measured?.sample;
    const delta = details?.delta ?? measured?.delta;
    const live = artifactSpotlight.live[unit]?.[id];
    const caution = sample >= 500 && delta > 0;
    const recommended = !caution && (details?.supported || (sample >= 500 && delta < 0));
    const note = details?.note || artifactUsageNotes[id] || "Đối chiếu cách lên đồ của KaiKun TFT cho tướng này.";
    return {
      record:referenceById.get(id), note, sample, delta, caution, recommended, live,
      url:details?.url || (sample ? itemSamples.url : artifactSpotlight.url),
      source:details?.url ? (details.url.includes("tftflow.com") ? "TFT Flow" : details.url.includes("op.gg") ? "OP.GG" : "tftez") :
        sample ? "TFT Ninja" : artifactSpotlight.source,
      patch:sample || details?.supported ? snapshot.statsPatch : "",
    };
  }).filter(row => row.record?.kind === "artifact").sort((a,b) => Number(Boolean(b.recommended)) - Number(Boolean(a.recommended)) ||
    Number(a.caution) - Number(b.caution));
}

function artifactLoadoutKey(records) {
  return records.map(record => record.id || record.original.toLowerCase()).sort().join("|");
}

function artifactLoadoutHolders(comp) {
  const roster = new Map(comp.roster.map(member => [member.unit,member]));
  const primaryTank = [...roster.values()].filter(member => roleKey(member.unit) === "Tank" && member.items.length >= 2)
    .sort((a,b) => b.items.length - a.items.length || units[b.unit].cost - units[a.unit].cost)[0];
  const itemizedSpotlights = [...roster.values()].filter(member => member.items.length >= 2 && artifactSpotlight.byUnit[member.unit]);
  return [...new Set([...comp.carries,primaryTank?.unit,...itemizedSpotlights.map(member => member.unit)])]
    .filter(id => roster.has(id)).map(id => roster.get(id));
}

function artifactProtectedItem(record) {
  return record.kind === "emblem" || record.kind === "board";
}

function authoredAlternateLoadouts(comp,member,equipped) {
  const alias = artifactGuideAliases[comp.id];
  const loadout = compLoadoutSources[comp.id];
  const own = loadout?.units[member.unit];
  const aliased = !own && alias?.holders.includes(member.unit);
  const source = own || (aliased && compLoadoutSources[alias.profile]?.units[member.unit]);
  if (!source) return [];
  const patch = (own ? loadout : compLoadoutSources[alias.profile])?.patchByUnit?.[member.unit] || window.TFT_FLOW_CONDITIONS.patch;
  const reportedSource = comp.tierReviews?.find(review => review.kind === "flow" && review.patch === patch && !review.variant);
  const url = (aliased ? alias.url : reportedSource?.url || comp.sources?.find(entry => entry.url?.includes("tftflow.com/composition/set19/"))?.url) ||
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
      rows.push({unit:member.unit,items,artifact,source:"TFT Flow",patch,url});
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
  const threeStar = units[unit].cost <= 3;
  const fitsBoard = !threeStar || compStars(comp).some(goal => goal.id === unit && goal.star >= 3);
  const scope = threeStar ? "Dùng khi " + unitLabel(unit) + " lên 3★. " : "";
  if (fitsBoard) {
    for (const {record,caution,recommended,...pick} of artifactSpotlightRows(unit)) {
      if (caution) continue;
      const previous = best.get(record.id);
      best.set(record.id,{...pick,...previous,minStar:threeStar ? 3 : undefined,
        spotlight:true,situational:!recommended && !previous,note:scope + pick.note});
    }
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
    const requires = artifactSpotlight.notes[member.unit]?.[id]?.requires;
    if (requires && !base.some(item => item.id === requires)) return [];
    const items = [...base];
    const preferredSlot = base.findIndex(item => item.kind === "gear" && item.id === evidence.preferredSlot);
    const target = preferredSlot >= 0 ? preferredSlot : slot;
    const targetSlot = requires && base[target]?.id === requires ? base.findLastIndex(item =>
      item.id !== requires && !artifactProtectedItem(item)) : target;
    if (targetSlot < 0) return [];
    items[targetSlot] = artifact;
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
  const priority = row => !row.spotlight ? 1 : row.situational ? 2 : 0;
  return [...exactArtifacts,...suggested.sort((a,b) => priority(a) - priority(b)),...ordinary];
}
