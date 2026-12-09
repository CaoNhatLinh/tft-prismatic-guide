"use strict";

// TFT Academy Set 19 earlyComp examples for linked guides, verified 09/12/2026.
// https://tftacademy.com/tierlist/comps
const previewAcademyOpeners = {
  "set-19-jaxdd":[["da_kennen19"],["da_yunara19"],["da_annie19"],["da_jax19","DA_SpearOfShojin","DA_TitansResolve","DA_Bloodthirster"]],
  "set-19-sad-senna":[["da_kennen19"],["da_lillia19"],["da_qiyana19"],["da_senna19","DA_SpearOfShojin","DA_InfinityEdge"]],
  "set-19-swiftstriker-graves":[["da_gnar19","DA_Swiftstriker19_Emblem"],["da_ziggs19"],["da_karthus19"],["da_olaf19"]],
  "set-19-ahri-alune":[["da_lux19","DA_SpearOfShojin","DA_JeweledGauntlet"],["da_elise19"],["da_annie19"],["da_ekko19"]],
  "set-19-sona-max-cap":[["da_kobuko19"],["da_ziggs19"],["da_zoe19","DA_ArchangelsStaff","DA_AdaptiveHelm"],["da_renekton19"]],
  "set-19-goth-baddie":[["da_elise19"],["da_sett19"],["da_lucian19"],["da_ezreal19","DA_SpearOfShojin","DA_InfinityEdge"]],
  "set-19-ionic-spazz":[["da_annie19"],["da_zoe19","DA_BlueBuff","DA_JeweledGauntlet"],["da_taric19"],["da_renekton19"]],
  "set-19-jhin-flex":[["da_lillia19"],["da_renataglasc19"],["da_nasus19","DA_GargoyleStoneplate"],["da_samira19","DA_InfinityEdge","DA_LastWhisper"]],
  "set-19-beach-rock":[["da_taric19"],["da_zoe19","DA_SpearOfShojin","DA_JeweledGauntlet"],["da_annie19"],["da_renekton19","DA_SteraksGage","DA_GargoyleStoneplate"]],
  "set-19-kda-reroll":[["da_kennen19"],["da_lillia19"],["da_neeko19","DA_SpearOfShojin","DA_JeweledGauntlet"],["da_seraphine19_indie"]],
  "set-19-hyperpop-reroll":[["da_ziggs19","DA_GuinsoosRageblade"],["da_kobuko19","DA_GargoyleStoneplate"],["da_lulu19"],["da_seraphine19_indie"]],
  "set-19-slayer-viego":[["da_elise19"],["da_kayn19"],["da_sett19"],["da_viego19"]],
  "set-19-pentakayle":[["da_olaf19"],["da_gnar19","DA_GuinsoosRageblade"],["da_annie19"],["da_karthus19"]],
  "set-19-heartsteel":[["da_elise19"],["da_sett19"],["da_kayn19","DA_InfinityEdge"],["da_ezreal19"]],
  "set-19-backstage-access":[["da_taric19","DA_ProtectorsVow"],["da_zoe19","DA_JeweledGauntlet","DA_SpearOfShojin","DA_VoidStaff"],["da_annie19"],["da_renekton19"]],
  "set-19-draven-viego":[["da_gnar19"],["da_taric19"],["da_olaf19","DA_GargoyleStoneplate"],["da_viego19","DA_InfinityEdge","DA_BlueBuff"]],
  "set-19-renata-guards":[["da_lillia19"],["da_jax19"],["da_nasus19","DA_SunfireCape"],["da_renataglasc19","DA_BlueBuff","DA_ArchangelsStaff"]],
  "set-19-lucian-ez":[["da_elise19"],["da_kayn19"],["da_sett19"],["da_ezreal19","DA_BlueBuff","DA_InfinityEdge"]],
  "set-19-sad-sax":[["da_sett19"],["da_yunara19"],["da_elise19","DA_GargoyleStoneplate"],["da_bard19","DA_JeweledGauntlet","DA_NashorsTooth"]],
  "set-19-ionic-spark":[["da_sett19"],["da_elise19","DA_GargoyleStoneplate"],["da_yunara19","DA_GuinsoosRageblade","DA_InfinityEdge"],["da_annie19"]],
  "set-19-rock-idol":[["da_olaf19"],["da_varus19","DA_GuinsoosRageblade","DA_InfinityEdge"],["da_ezreal19"],["da_swain19","DA_GargoyleStoneplate"]],
  "set-19-lifeguard-on-duty-renekton":[["da_taric19","DA_GargoyleStoneplate","DA_Crownguard"],["da_ashe19"],["da_renekton19","DA_SteraksGage"],["da_sett19"]],
  "set-19-punch-line-sett":[["da_kayn19"],["da_sett19","DA_InfinityEdge","DA_HandOfJustice"],["da_ezreal19"],["da_elise19"]],
  "set-19-axe-crescendo-olaf":[["da_gnar19"],["da_olaf19"],["da_annie19"],["da_karthus19"]],
  "set-19-gu-feng":[["da_elise19"],["da_sett19"],["da_lucian19"],["da_ezreal19","DA_SpearOfShojin","DA_InfinityEdge"]],
  "set-19-dancin-n-prancin-lillia":[["da_lillia19","DA_ArchangelsStaff","DA_Bloodthirster","DA_TitansResolve"],["da_neeko19"],["da_seraphine19_indie"],["da_kennen19"]],
  "set-19-hes-electric-kennen":[["da_kennen19","DA_JeweledGauntlet","DA_HandOfJustice"],["da_qiyana19"],["da_ekko19"],["da_lillia19"]],
  "set-19-bite-marks-elise":[["da_sett19"],["da_yunara19"],["da_elise19","DA_JeweledGauntlet","DA_HandOfJustice"],["da_annie19"]],
  "set-19-tibbers-i-cant-see-the-stage-annie":[["da_elise19"],["da_yunara19"],["da_annie19","DA_JeweledGauntlet","DA_SpearOfShojin"],["da_taric19"]],
  "set-19-foxtrot-ahri":[["da_taric19"],["da_zoe19","DA_SpearOfShojin","DA_JeweledGauntlet"],["da_renekton19"],["da_annie19"]],
  "set-19-jazz-pentakill":[["da_kobuko19"],["da_zoe19"],["da_ziggs19","DA_JeweledGauntlet","DA_RedBuff"],["da_renekton19"]],
  "set-19-draven-kaisa":[["da_olaf19"],["da_taric19"],["da_gnar19","DA_GuinsoosRageblade","DA_InfinityEdge"],["da_draven19"]],
  "set-19-vlad-romance":[["da_taric19"],["da_zoe19","DA_BlueBuff","DA_JeweledGauntlet"],["da_annie19"],["da_renekton19"]],
  "set-19-malzahar-prodigy":[["da_kennen19"],["da_neeko19"],["da_lillia19","DA_GargoyleStoneplate"],["da_malzahar19","DA_RabadonsDeathcap","DA_JeweledGauntlet"]],
  "set-19-senna-steel":[["da_kennen19"],["da_lillia19"],["da_qiyana19"],["da_senna19","DA_SpearOfShojin","DA_InfinityEdge"]],
  "set-19-ashe-reroll":[["da_taric19"],["da_yunara19"],["da_renekton19"],["da_ashe19","DA_InfinityEdge","DA_LastWhisper"]],
  "set-19-graves-juggs":[["da_katarina19"],["da_olaf19"],["da_taric19","DA_Evenshroud"],["da_kayn19","DA_SteraksGage","DA_HandOfJustice"]],
  "set-19-ahri-yuumi":[["da_taric19"],["da_zoe19","DA_SpearOfShojin","DA_JeweledGauntlet"],["da_renekton19"],["da_annie19"]],
  "set-19-jazz-vayne":[["da_olaf19"],["da_taric19"],["da_gnar19","DA_GuinsoosRageblade","DA_LastWhisper"],["da_karthus19"]],
  "set-19-vayne-graves":[["da_olaf19"],["da_taric19"],["da_gnar19","DA_GuinsoosRageblade","DA_KrakensFury"],["da_karthus19"]],
  "set-19-ad-juggs-vayne":[["da_olaf19"],["da_taric19"],["da_gnar19","DA_GuinsoosRageblade","DA_KrakensFury"],["da_karthus19"]],
  "set-19-samira-qiyana":[["da_kennen19"],["da_qiyana19","DA_HandOfJustice","DA_EdgeOfNight"],["da_ekko19"],["da_evelynn19"]],
  "set-19-ashe-lulu":[["da_ashe19"],["da_ziggs19","DA_ArchangelsStaff","DA_SpearOfShojin"],["da_kobuko19"],["da_renekton19"]],
  "set-19-firestarter":[["da_lillia19"],["da_neeko19","DA_SpearOfShojin","DA_JeweledGauntlet"],["da_gragas19"],["da_ekko19"]],
  "set-19-gu-damage":[["da_kennen19"],["da_ekko19"],["da_qiyana19"],["da_lillia19"]],
  "set-19-kaynarina":[["da_elise19"],["da_katarina19"],["da_sett19"],["da_kayn19","DA_InfinityEdge","DA_SteraksGage"]],
  "set-19-jugg-karthus":[["da_gnar19"],["da_olaf19"],["da_karthus19"],["da_seraphine19_indie"]]
};

function previewAcademyOpener(comp) {
  const source = comp.tierReviews?.find(review => review.kind === "academy")?.url;
  return {source,rows:previewAcademyOpeners[source?.split("/").pop()] || []};
}

function previewStarterSlots(comp, flowSlots = []) {
  const {rows} = previewAcademyOpener(comp);
  const publishedHolders = rows.filter(([, ...items]) => items.length);
  if (rows.length && (!flowSlots.length || publishedHolders.length &&
      !publishedHolders.some(([unit]) => flowSlots.includes(unit)))) {
    return rows.map(([unit]) => unit);
  }
  return flowSlots;
}

function previewLineupDifference(first, second) {
  const unmatched = [...second];
  return first.filter(unit => {
    const index = unmatched.indexOf(unit);
    if (index === -1) return true;
    unmatched.splice(index,1);
    return false;
  });
}

function previewFlexReplacements(comp,branches) {
  const lineup = comp.roster.map(member => member.unit);
  const explicit = (window.COMP_NOTES[comp.id]?.variants || []).filter(variant => variant.flex &&
    variant.out.length && !previewLineupDifference(variant.out,lineup).length);
  const direct = explicit.flatMap(({name,out,in:alternatives}) => {
    const choices = out.length === 1 ? alternatives.map(unit => [unit]) : [alternatives];
    return choices.filter(incoming => incoming.length && incoming.every(unit => units[unit] && !lineup.includes(unit)))
      .map(incoming => ({out,in:incoming,label:name}));
  });
  const boards = branches.filter(([id]) => id !== comp.id && catalogueById[id]).map(([id,label]) => {
    const other = compWithBoard(catalogueById[id]).roster.map(member => member.unit);
    return {out:previewLineupDifference(lineup,other),in:previewLineupDifference(other,lineup),branch:id,label};
  }).filter(row => row.out.length && row.in.length)
    .sort((a,b) => a.out.length + a.in.length - b.out.length - b.in.length);
  const rows = new Map();
  for (const row of [...boards,...direct]) {
    const key = [...row.out].sort().join("+") + ">" + [...row.in].sort().join("+");
    if (!rows.has(key)) rows.set(key,row);
  }
  const singleSwap = row => row.out.length === 1 && row.in.length === 1;
  return [...rows.values()].sort((a,b) => Number(singleSwap(b)) - Number(singleSwap(a)));
}

function previewUnitRole(id) {
  const role = window.TFT_REFERENCE.roles[id] || "";
  return {
    tank:/Tank/.test(role) || (!role && tankPool.has(id)),
    melee:/Fighter|Assassin|Reaper/.test(role),
    damage:role.split(" ")[0],
  };
}

function previewCanHoldGear(starter, owner) {
  if (starter === owner) return true;
  const first = previewUnitRole(starter);
  const last = previewUnitRole(owner);
  if (last.tank) return first.tank;
  return !first.tank && Boolean(first.damage && last.damage) && first.melee === last.melee &&
    (first.damage === last.damage || first.damage === "Hybrid" || last.damage === "Hybrid");
}

function previewStarterGear(comp,slots) {
  const {source,rows} = previewAcademyOpener(comp);
  const gear = new Map();
  for (const [unit,...itemIds] of rows) {
    if (!slots.includes(unit)) continue;
    const items = itemIds.map(referenceForBoardItem).filter(Boolean).slice(0,3);
    if (items.length) gear.set(unit,{items,suggested:false,source});
  }
  if (gear.size) return gear;

  const starters = slots.filter(id => units[id] && units[id].cost <= 3);
  const equipped = comp.roster.map(({unit,items}) => ({
    unit,items:items.map(referenceForBoardItem).filter(record => record?.kind === "gear").slice(0,3),
  })).filter(member => member.items.length);
  const tanks = equipped.filter(member => previewUnitRole(member.unit).tank).sort((a,b) => b.items.length - a.items.length);
  const carries = comp.carries.map(unit => equipped.find(member => member.unit === unit))
    .filter(member => member && !previewUnitRole(member.unit).tank);
  for (const group of [carries,tanks]) {
    for (const {unit,items} of group) {
      const available = starters.filter(starter => !gear.has(starter));
      const holder = available.includes(unit) ? unit : available.find(starter => previewCanHoldGear(starter,unit));
      if (!holder) continue;
      gear.set(holder,{items,suggested:true});
      break;
    }
  }
  return gear;
}
