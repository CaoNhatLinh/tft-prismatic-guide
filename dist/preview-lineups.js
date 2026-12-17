"use strict";

// TFT Academy Set 19 earlyComp examples for linked guides, verified 15/12/2026.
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
  "set-19-heartsteel":[["da_elise19"],["da_sett19"],["da_kayn19","DA_InfinityEdge","DA_GuinsoosRageblade"],["da_ezreal19"]],
  "set-19-backstage-access":[["da_taric19","DA_ProtectorsVow"],["da_zoe19","DA_JeweledGauntlet","DA_SpearOfShojin","DA_VoidStaff"],["da_annie19"],["da_renekton19"]],
  "set-19-draven-viego":[["da_gnar19"],["da_taric19"],["da_olaf19","DA_GargoyleStoneplate"],["da_viego19","DA_InfinityEdge","DA_BlueBuff"]],
  "set-19-renata-guards":[["da_lillia19"],["da_jax19"],["da_nasus19","DA_SunfireCape"],["da_renataglasc19","DA_BlueBuff","DA_ArchangelsStaff"]],
  "set-19-lucian-ez":[["da_elise19"],["da_kayn19"],["da_sett19"],["da_ezreal19","DA_BlueBuff","DA_InfinityEdge"]],
  "set-19-sad-sax":[["da_sett19"],["da_yunara19"],["da_elise19","DA_GargoyleStoneplate"],["da_bard19","DA_JeweledGauntlet","DA_NashorsTooth"]],
  "set-19-ionic-spark":[["da_sett19"],["da_elise19","DA_GargoyleStoneplate"],["da_yunara19","DA_GuinsoosRageblade","DA_InfinityEdge"],["da_annie19"]],
  "set-19-rock-idol":[["da_olaf19"],["da_varus19","DA_GuinsoosRageblade","DA_InfinityEdge"],["da_ezreal19"],["da_swain19","DA_GargoyleStoneplate"]],
  "set-19-lifeguard-on-duty-renekton":[["da_sett19"],["da_taric19","DA_GargoyleStoneplate","DA_Crownguard"],["da_ashe19"],["da_renekton19","DA_SteraksGage"]],
  "set-19-punch-line-sett":[["da_kayn19"],["da_sett19","DA_InfinityEdge","DA_HandOfJustice"],["da_ezreal19"],["da_elise19"]],
  "set-19-axe-crescendo-olaf":[["da_gnar19"],["da_olaf19"],["da_annie19"],["da_karthus19"]],
  "set-19-gu-feng":[["da_elise19"],["da_sett19"],["da_lucian19"],["da_ezreal19","DA_SpearOfShojin","DA_InfinityEdge"]],
  "set-19-dancin-n-prancin-lillia":[["da_lillia19","DA_ArchangelsStaff","DA_Bloodthirster","DA_TitansResolve"],["da_neeko19"],["da_seraphine19_indie"],["da_kennen19"]],
  "set-19-hes-electric-kennen":[["da_kennen19","DA_JeweledGauntlet","DA_HandOfJustice"],["da_qiyana19"],["da_ekko19"],["da_lillia19"]],
  "set-19-bite-marks-elise":[["da_sett19"],["da_yunara19"],["da_elise19","DA_JeweledGauntlet","DA_HandOfJustice"],["da_annie19"]],
  "set-19-tibbers-i-cant-see-the-stage-annie":[["da_elise19"],["da_yunara19"],["da_annie19","DA_JeweledGauntlet","DA_SpearOfShojin"],["da_taric19"]],
  "set-19-foxtrot-ahri":[["da_taric19"],["da_zoe19","DA_SpearOfShojin","DA_JeweledGauntlet"],["da_renekton19"],["da_annie19"]],
  "set-19-jazz-pentakill":[["da_kobuko19"],["da_zoe19"],["da_ziggs19","DA_JeweledGauntlet","DA_RedBuff"],["da_renekton19"]],
  "set-19-pentakayle":[["da_olaf19"],["da_gnar19","DA_GuinsoosRageblade"],["da_annie19"],["da_karthus19"]],
  "set-19-draven-kaisa":[["da_gnar19"],["da_taric19"],["da_olaf19"],["da_draven19","DA_InfinityEdge","DA_SpearOfShojin"]],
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
  "set-19-ashe-lulu":[["da_annie19","DA_GargoyleStoneplate"],["da_ashe19","DA_LastWhisper"],["da_lulu19"],["da_ziggs19"]],
  "set-19-firestarter":[["da_lillia19"],["da_neeko19","DA_SpearOfShojin","DA_JeweledGauntlet"],["da_gragas19"],["da_ekko19"]],
  "set-19-gu-damage":[["da_kennen19"],["da_ekko19"],["da_qiyana19"],["da_lillia19"]],
  "set-19-kaynarina":[["da_elise19"],["da_katarina19"],["da_sett19"],["da_kayn19","DA_InfinityEdge","DA_SteraksGage"]],
  "set-19-jugg-karthus":[["da_gnar19"],["da_olaf19"],["da_karthus19"],["da_seraphine19_indie"]],
  "set-19-classic-rock":[],
  "set-19-ap-juggs-kayle":[["da_olaf19"],["da_taric19"],["da_gnar19","DA_GuinsoosRageblade","DA_HextechGunblade"],["da_karthus19"]],
  "set-19-r-and-b-arcanist":[["da_annie19"],["da_taric19"],["da_zoe19","DA_BlueBuff","DA_ArchangelsStaff"],["da_renekton19"]],
  "set-19-ap-juggs-yuumi":[["da_taric19"],["da_zoe19","DA_BlueBuff","DA_ArchangelsStaff"],["da_annie19"],["da_renekton19"]]
};

function previewStarterExample(comp) {
  if (comp.starterRows?.length) return {rows:comp.starterRows};
  const source = comp.tierReviews?.find(review => review.kind === "academy")?.url;
  return {source,rows:previewAcademyOpeners[source?.split("/").pop()] || []};
}

function previewStarterSlots(comp, flowSlots = []) {
  const {rows} = previewStarterExample(comp);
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

function previewLevelExtensions(comp) {
  const plan = comp.boards?.find(board => board.key === comp.selectedBoard);
  if (!plan?.levelNine || comp.selectedStage === "smeech") return [];
  const unmatched = [...plan.levelNine.roster];
  const moved = [];
  for (const member of plan.roster) {
    const index = unmatched.findIndex(next => next.unit === member.unit && next.position === member.position);
    if (index >= 0) unmatched.splice(index,1);
    else moved.push(member.unit);
  }
  for (const id of moved) {
    const index = unmatched.findIndex(next => next.unit === id);
    if (index === -1) return [];
    unmatched.splice(index,1);
  }
  return unmatched;
}

function previewFlexSignature(comp) {
  const roster = new Set(comp.roster.map(member => member.unit));
  const carries = comp.carries.filter(id => roster.has(id));
  const carry = carries.find(id => !previewUnitRole(id).tank) || carries[0];
  const tanks = comp.roster.filter(member => previewUnitRole(member.unit).tank)
    .sort((a,b) => b.items.length - a.items.length || a.position - b.position);
  const tank = carries.find(id => previewUnitRole(id).tank) || tanks[0]?.unit;
  if (!carry || !tank) return null;

  const emblems = exampleEmblem(comp.id);
  const board = teamBoard(comp,compStars(comp),emblems);
  const active = evaluate(board).filter(entry => entry.active);
  const title = normalize(comp.title);
  const native = new Set([...units[carry].traits,...units[tank].traits]);
  const declared = active.filter(entry => !entry.unique &&
    (title.includes(normalize(traitName(entry.id))) || title.includes(normalize(traits[entry.id].name))));
  const anchors = active.filter(entry => native.has(entry.id) || declared.includes(entry));
  if (!anchors.length) {
    const dominant = active.find(entry => !entry.unique && keyTraits.includes(entry.id)) || active.find(entry => !entry.unique);
    if (dominant) anchors.push(dominant);
  }

  const gearKey = id => comp.roster.filter(member => member.unit === id)
    .flatMap(member => member.items).map(item => item.toLowerCase()).sort().join("|");
  const core = [carry,tank].map(id => ({
    id,gear:gearKey(id),stars:board.filter(member => member.id === id).map(member => member.star).sort((a,b) => b-a),
  }));
  const emblemKey = [
    ...Object.entries(emblems).map(([id,trait]) => id + ":" + trait),
    ...comp.roster.flatMap(member => member.items.filter(item => referenceForBoardItem(item)?.kind === "emblem")
      .map(item => member.unit + ":" + item.toLowerCase())),
  ].sort().join("|");

  return {board,active,anchors,core,emblems,emblemKey};
}

function previewKeepsFlexCore(before,after,exactGear = true) {
  return Boolean(after && before.emblemKey === after.emblemKey &&
    before.core.every(({id,gear,stars},index) => {
      const next = after.core[index];
      return next.id === id && (!exactGear || next.gear === gear) && next.stars.length === stars.length &&
        stars.every((star,position) => next.stars[position] >= star);
    }) &&
    before.anchors.every(({id,active}) => after.active.some(entry => entry.id === id && entry.active >= active)));
}

function previewFlexReplacements(comp,branches,showExtension = true) {
  const current = previewFlexSignature(comp);
  if (!current) return [];
  const lineup = comp.roster.map(member => member.unit);
  const currentSize = boardSize(current.board);
  const rows = new Map();
  const requirements = entry => (playbook.requiredConditions?.[entry.id] || []).slice().sort().join("|");
  function add(candidate,label,branch,before = current,from = lineup,slots = currentSize,authored = false) {
    if ((comp.requirement || "") !== (candidate.requirement || "") ||
        comp.requiredAugment !== candidate.requiredAugment || requirements(comp) !== requirements(candidate)) return;
    const other = candidate.roster.map(member => member.unit);
    const out = previewLineupDifference(from,other);
    const incoming = previewLineupDifference(other,from);
    if (!incoming.length || out.length > 2 || incoming.length > out.length + 1 || comp.pace !== candidate.pace) return;
    const next = previewFlexSignature(candidate);
    if (!previewKeepsFlexCore(before,next,!authored)) return;
    const extra = boardSize(next.board) - slots;
    if (extra < 0 || extra > 1 || boardSize(next.board) > 10 || (!extra && !out.length)) return;
    const key = [...out].sort().join("+") + ">" + [...incoming].sort().join("+");
    if (!rows.has(key)) rows.set(key,{out,in:incoming,label,branch,extra});
  }
  if (showExtension && previewLevelExtensions(comp).length) {
    const base = compWithBoard(comp,comp.selectedBoard,"8");
    const full = compWithBoard(comp,comp.selectedBoard,"9");
    const before = previewFlexSignature(base);
    if (before) add(full,comp.levelNine.note,null,before,base.roster.map(member => member.unit),boardSize(before.board),true);
  }
  for (const [id,label] of branches) {
    if (id !== comp.id && catalogueById[id]) add(compViewBoard(catalogueById[id]),label,id);
  }
  for (const {out,in:options,name,flex} of window.COMP_NOTES[comp.id]?.variants || []) {
    const beachJazz = comp.id === "beach-pop" && name === "Jazz" && out.length === 2 && options.length === 2;
    const choices = beachJazz ? [options] : flex && out.length === 1 ? options.map(unit => [unit]) : [];
    if (!choices.length || out.some(id => {
      const member = comp.roster.find(entry => entry.unit === id);
      return !member || member.items.length || current.emblems[id];
    })) continue;
    for (const incoming of choices) {
      if (incoming.some(unit => !units[unit] || lineup.includes(unit))) continue;
      const replacements = new Map(out.map((id,index) => [id,incoming[index]]));
      const roster = comp.roster.map(member => replacements.has(member.unit)
        ? {unit:replacements.get(member.unit),position:member.position,items:[],star:1} : member);
      add({...comp,roster},name);
    }
  }
  return [...rows.values()].sort((a,b) => a.out.length - b.out.length);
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
  const {source,rows} = previewStarterExample(comp);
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
