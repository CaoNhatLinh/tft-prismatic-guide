"use strict";

const fitDefaults = () => ({level:6,stage:3,hp:70,gold:40,pace:"any",allow10:true,inspirations:0,
  reserve:20,xp:null,units:[],collab:[],unlocks:[],justUnlocked:[],scouted:[],contested:{},copies:{},
  keep:[],query:"",pool:"units",cost:0,trueDamageSide:"A",pressure:"normal"});
const fitDraft = fitDefaults();
let fitResults = [];
let fitEpoch = 0;
let fitLevelFilter = 0;
const fitVariantSelection = new Map();
let fitActiveAugmentIds = new Set();
function fitRoles(id, augmentIds = fitActiveAugmentIds) {
  const role = fitHeroCombatRole(id,augmentIds);
  return role ? {tank:/Tank/.test(role),melee:/Fighter|Assassin|Reaper/.test(role),damage:role.split(" ")[0]} : previewUnitRole(id);
}
const fitSelected = () => [...ui.flexChosen].map(key => flexOptions.get(key)).filter(Boolean);
const fitCopies = id => fitDraft.units.includes(id) ? Number(fitDraft.copies[id] || 1) : 0;
const fitUnlocked = id => fitDraft.units.includes(id) || fitDraft.unlocks.includes(id);

function fitContextMarkup() {
  const input = (name,label,min,max) => '<label>' + label + '<input class="field" type="number" data-fit-field="' + name + '" min="' + min + '" max="' + max + '" value="' + fitDraft[name] + '"></label>';
  return '<section class="fit-context"><div class="fit-heading"><div><h3>Thế trận của bạn</h3><p>Chọn tướng, Collab và đồ đang có. Dữ liệu tướng, đồ và hệ dựa trên ' + esc(livePatch.version) + '.</p></div>' +
    '<button type="button" class="btn" data-fit-reset>Đặt lại thế trận</button></div><div class="fit-fields">' +
    input("level","Cấp hiện tại",4,10) + '<label>Giai đoạn<select class="field" data-fit-field="stage">' +
    [2,3,4,5,6].map(stage => option(stage,"Vòng " + stage + (stage === 6 ? "+" : ""),fitDraft.stage)).join("") + '</select></label>' +
    input("hp","Máu",1,100) + input("gold","Vàng",0,200) +
    '<label>Hướng chơi<select class="field" data-fit-field="pace">' + [["any","Tự so sánh"],["reroll","Reroll"],["levels","Lên cấp"]].map(([key,label]) => option(key,label,fitDraft.pace)).join("") +
    '</select></label><label>Tình trạng bàn<select class="field" data-fit-field="pressure">' +
    option("normal","Chưa cần roll gấp",fitDraft.pressure) + option("behind","Đang thua · Cần giữ máu",fitDraft.pressure) +
    '</select></label><label class="fit-check"><input type="checkbox" data-fit-field="allow10"' + (fitDraft.allow10 ? ' checked' : '') + '> Cân nhắc cấp 10</label></div>' +
    '<div id="fit-owned">' + fitOwnedMarkup() + '</div><details class="fit-picker"><summary>Thêm tướng đang có / nhóm Collab</summary><div class="fit-picker-tools">' +
    '<div role="group" aria-label="Thêm vào nhóm">' + [["units","Tướng đang có"],["collab","Collab của trận"],["unlocks","Đã mở khóa"],["scouted","Tướng bị tranh"]].map(([key,label]) =>
    '<button type="button" data-fit-pool="' + key + '" aria-pressed="' + (fitDraft.pool === key) + '">' + label + '</button>').join("") + '</div>' +
    searchInput("fit-unit-query",fitDraft.query,"Tìm tên tướng hoặc tộc hệ") + '<div class="fit-costs" role="group" aria-label="Giá tướng">' +
    [0,1,2,3,4,5].map(cost => '<button type="button" data-fit-cost="' + cost + '" aria-pressed="' + (fitDraft.cost === cost) + '">' +
    (cost === 0 ? 'Tất cả' : cost === 5 ? '5+' : cost) + '</button>').join("") + '</div></div><div id="fit-unit-pool">' + fitPoolMarkup() + '</div></details>' +
    '<details class="fit-advanced"><summary>Vàng giữ lại và tiến độ Collab</summary><div class="fit-fields">' +
    input("reserve","Vàng muốn giữ sau roll",0,100) + input("xp","XP đang có ở cấp này",0,100) + input("inspirations","Tổng Cảm Hứng đã tích",0,200) +
    '<label>Mặt True Damage<select class="field" data-fit-field="trueDamageSide">' +
    option("A","Mặt A · Giao tranh",fitDraft.trueDamageSide) + option("B","Mặt B · Tích Bling",fitDraft.trueDamageSide) + '</select></label>' +
    '</div><p>Nhập số bản sao đối thủ đang giữ trong nhóm <b>Tướng bị tranh</b>. Ví dụ một tướng 2★ tính là 3 bản sao.</p></details>' +
    '<div class="fit-context-actions"><span>Chọn thêm đồ, Ấn và lõi ở khay bên dưới.</span><button type="button" class="btn primary" data-fit-show>Xem đề xuất ↓</button></div></section>';
}

function fitOwnedMarkup() {
  return '<div class="fit-owned-group"><h4>Tướng đang có <small>Nhập tổng bản sao, kể cả quân đã ghép sao</small></h4>' +
    (fitDraft.units.length ? '<div class="fit-owned-list">' + fitDraft.units.map(id => '<div class="fit-owned-unit">' + portrait(id,38) +
    '<b>' + esc(unitLabel(id)) + '</b><label>Bản sao<input class="field" type="number" min="1" max="27" data-fit-copies="' + id + '" value="' + fitCopies(id) + '"></label>' +
    '<label><input type="checkbox" data-fit-keep="' + id + '"' + (fitDraft.keep.includes(id) ? ' checked' : '') + '> Giữ</label>' +
    '<button type="button" data-fit-remove="units" data-unit="' + id + '" aria-label="Bỏ ' + esc(unitLabel(id)) + '">×</button></div>').join("") + '</div>' :
    '<p>Chưa chọn tướng. “Giữ” bắt buộc kết quả có quân đó; các quân còn lại chỉ tạo lợi thế khi so sánh.</p>') + '</div><div class="fit-owned-group"><h4>Nhóm Collab của trận <small>Không bắt buộc dùng</small></h4>' +
    (fitDraft.collab.length ? '<div class="fit-collab-picks">' + fitDraft.collab.map(id => '<button type="button" data-fit-remove="collab" data-unit="' + id +
    '" aria-label="Bỏ Collab ' + esc(unitLabel(id)) + '">' + portrait(id,32) + '</button>').join("") + '</div>' + fitCollabPickerNote() : '<p>Chưa nhập Collab; vẫn tìm bài bình thường.</p>') + '</div>' +
    (fitDraft.unlocks.length ? '<div class="fit-owned-group"><h4>Tướng đã mở khóa <small>Tích “Vừa mở” nếu chưa đổi cửa hàng sau khi mở</small></h4><div class="fit-owned-list">' +
    fitDraft.unlocks.map(id => '<div class="fit-owned-unit">' + portrait(id,34) + '<b>' + esc(unitLabel(id)) +
    '</b><label><input type="checkbox" data-fit-just-unlocked="' + id + '"' + (fitDraft.justUnlocked.includes(id) ? ' checked' : '') +
    '> Vừa mở</label><button type="button" data-fit-remove="unlocks" data-unit="' + id + '" aria-label="Bỏ ' +
    esc(unitLabel(id)) + ' khỏi danh sách mở khóa">×</button></div>').join("") + '</div></div>' : '') +
    (fitDraft.scouted.length ? '<div class="fit-owned-group fit-scouted"><h4>Tướng bị tranh <small>Tổng bản sao đã thấy trên sân và hàng chờ của đối thủ</small></h4>' +
    '<div class="fit-owned-list">' + fitDraft.scouted.map(id => '<div class="fit-owned-unit">' + portrait(id,34) +
    '<b>' + esc(unitLabel(id)) + '</b><button type="button" data-fit-remove="scouted" data-unit="' + id + '" aria-label="Bỏ ' + esc(unitLabel(id)) + ' khỏi danh sách bị tranh">×</button>' +
    '<label>Bản sao đối thủ<input class="field" type="number" min="0" max="30" data-fit-contested="' + id + '" value="' + (fitDraft.contested[id] ?? 3) + '"></label></div>').join("") + '</div></div>' : "");
}

function fitCollabPickerNote() {
  const status = fitCollabGroupStatus();
  if (status === "complete") return '<p>Đã chọn đủ một nhóm Collab.</p>';
  const groups = fitMatchingCollabGroups();
  return '<p>' + (groups.length === 1 ? 'Đã nhận diện nhóm Collab từ các tướng đã chọn.' :
    'Chọn thêm tướng đang hiện trong nhóm Collab để xác định đúng bộ quà.') + '</p>' +
    (groups.length === 1 ? '<button type="button" class="btn" data-fit-complete-collab>Điền cả nhóm</button>' : '');
}

function fitPoolMarkup() {
  const query = normalize(fitDraft.query);
  const groups = fitDraft.pool === "collab" ? fitMatchingCollabGroups() : [];
  const possible = new Set(groups.flat());
  const pool = unitList.filter(id => (fitDraft.pool !== "collab" || teamCollabPool.has(id) && (!fitDraft.collab.length || possible.has(id))) &&
    (fitDraft.pool !== "unlocks" || units[id].unlock) &&
    (!fitDraft.cost || (fitDraft.cost === 5 ? units[id].cost >= 5 : units[id].cost === fitDraft.cost)) &&
    normalize([unitLabel(id),units[id].name,...units[id].traits.map(traitName)].join(" ")).includes(query))
    .sort((a,b) => units[a].cost-units[b].cost || unitLabel(a).localeCompare(unitLabel(b),"vi"));
  return [...new Set(pool.map(id => units[id].cost))].map(cost => '<section><h5>' + cost + ' vàng</h5><div class="fit-unit-grid">' +
    pool.filter(id => units[id].cost === cost).map(id => '<button type="button" data-fit-unit="' + id + '" aria-pressed="' +
    fitDraft[fitDraft.pool].includes(id) + '" aria-label="' + esc(unitLabel(id)) + '">' + portrait(id,40) + '<span>' + esc(unitLabel(id)) + '</span></button>').join("") + '</div></section>').join("") || '<p>Không thấy tướng phù hợp.</p>';
}

function fitMain(comp) {
  return fitHeroCombatRole(comp.carries[0],fitActiveAugmentIds) ? comp.carries[0] :
    comp.carries.find(id => !fitRoles(id).tank) || comp.carries[0] || comp.roster[0]?.unit;
}

function fitStar(member) {
  if (member.copy) return member.star || 1;
  return fitProjectedStar(member.unit,member.star || 1);
}

function fitProjectedStar(id,goal) {
  const copies = fitKnownCopies(id);
  const owned = copies >= 27 ? 4 : copies >= 9 ? 3 : copies >= 3 ? 2 : 1;
  const reachable = goal >= 3 && !fitCanChaseThree(id) ? 2 : Math.min(goal,3);
  return Math.max(owned,reachable);
}

function fitBoardReport(roster) {
  const states = roster.map(row => ({...makeState(row.unit,row.star || 1),
    extraEmblems:[...(row.grantedTraits || []),...row.items.map(editorTraitForItem).filter(Boolean)]}));
  return evaluate(states,fitUsableCollab());
}

function fitProfile(comp,roster,augmentIds = fitActiveAugmentIds) {
  const main = fitMain(comp);
  const report = fitBoardReport(roster);
  const active = report.filter(entry => entry.active);
  const collab = active.find(entry => entry.id === traitId("Collab"))?.active || 0;
  return {report,active,collab,main,...fitCombatMetrics(roster,active,main,() => 0,{
    augmentIds,trueDamageSide:fitDraft.trueDamageSide
  })};
}

function fitCopyRoster(roster) {
  return roster.map(row => ({...row,items:[...row.items]}));
}

function fitApplyInventory(comp,base,selected,{fast=false,temporaryHolder}={}) {
  const roster = fitCopyRoster(base).map(row => ({...row,star:fitStar(row)}));
  const used = [], assignments = [];
  const held = new Set();
  const matching = {comp,roster,profile:{main:fitMain(comp)}};
  const itemChoices = selected.filter(record => ["gear","artifact","radiant"].includes(record.kind))
    .map(record => ({record,priority:fitItemPriority(record)}))
    .sort((a,b) => fitItemWeights[b.priority].fit-fitItemWeights[a.priority].fit);
  const chosenIds = new Set(itemChoices.map(({record}) => record.id));
  const matchesItem = (id,record) => referenceForBoardItem(id)?.id === record.id;
  for (const {record,priority} of itemChoices) {
    const holders = new Map(rankedHolders(record).map(holder => [holder.unit,holder]));
    const options = roster.flatMap(member => {
      const holder = holders.get(member.unit);
      const exact = member.items.some(item => matchesItem(item,record));
      const status = fitItemUnitStatus(record,member.unit,matching,priority);
      if (!exact && status !== "fit" && (!holder || grades[holder.grade] > grades.B)) return [];
      const replace = member.items.findLastIndex(item => {
        const equipped = referenceForBoardItem(item);
        return equipped?.kind !== "emblem" && !chosenIds.has(equipped?.id);
      });
      if (!exact && member.items.length >= 3 && replace < 0) return [];
      const artifactFit = priority === "artifact" && status === "fit" ? fitArtifactHolderValue(record,member.unit) : 0;
      const value = Number(status === "fit")*30 + Number(exact)*8 + artifactFit +
        Number(Boolean(holder?.comps.has(comp.id)))*3 + Number(member.unit === matching.profile.main)*2 +
        Number(exact && member.unit === temporaryHolder)*50 - (grades[holder?.grade] ?? 4) -
        Number(!exact && member.items.length >= 3);
      return [{member,replace,exact,holder,value}];
    });
    const choice = options.sort((a,b) => b.value-a.value)[0];
    if (!choice) continue;
    if (!choice.exact) {
      const donor = roster.find(member => member.items.some(item => matchesItem(item,record)));
      if (donor) donor.items.splice(donor.items.findIndex(item => matchesItem(item,record)),1);
      if (choice.member.items.length >= 3) choice.member.items.splice(choice.replace,1);
      choice.member.items.push(boardItem(record.id));
    }
    held.add(record.id);
    used.push(record);
    assignments.push({record,unit:choice.member.unit,note:choice.holder?.note});
  }
  const augments = selected.filter(record => record.kind === "augment");
  const augmentIds = new Set(augments.map(record => record.id));
  const required = fitConditionIds(comp);
  used.push(...augments.filter(record => record.matches?.has(comp.id) || required.has(record.id) ||
    roster.some(member => fitHeroCombatRole(member.unit,[record.id]))));
  const initial = {roster,used,assignments,augmentIds,replacementCost:0,emblemAffinity:0,profile:fitProfile(comp,roster,augmentIds)};
  const emblems = [];
  for (const record of selected.filter(record => record.kind === "emblem").slice(0,3)) {
    const trait = traitForEmblem(record);
    if (!trait) continue;
    const existing = roster.find(row => row.items.some(item => editorTraitForItem(item) === trait));
    if (existing) {
      used.push(record);
      assignments.push({record,unit:existing.unit});
    } else {
      const count = initial.profile.report.find(entry => entry.id === trait)?.count || 0;
      const step = initial.profile.report.find(entry => entry.id === trait)?.active || 0;
      const contribution = trait === kda ? Math.max(...roster.map(member => member.star),1) : 1;
      if (traits[trait].levels.some(level => level > step && level <= count + contribution)) emblems.push({record,trait});
    }
  }
  const rank = state => state.profile.combat + state.used.length * 1.25 - state.replacementCost + state.emblemAffinity +
    state.used.filter(record => required.has(record.id) || ui.flexAll).length * 1000;
  let beam = [initial];
  for (const {record,trait} of emblems) {
    const choices = beam.map(state => ({state,value:rank(state)}));
    const start = initial.profile.report.find(entry => entry.id === trait)?.active || 0;
    const count = initial.profile.report.find(entry => entry.id === trait)?.count || 0;
    const nextStep = traits[trait].levels.find(level => level > start);
    const boardId = boardItem(record.id);
    const holderAffinity = new Map(roster.map(({unit}) => [unit,fitEmblemHolderMatch(unit,trait,augmentIds)]));
    for (const state of beam) {
      for (const [index,member] of state.roster.entries()) {
        if (units[member.unit].traits.includes(trait) || member.grantedTraits?.includes(trait)) continue;
        if (count + (trait === kda ? member.star : 1) < nextStep) continue;
        const replace = member.items.findLastIndex(item => {
          const existing = referenceForBoardItem(item);
          return existing?.kind !== "emblem" && !held.has(existing?.id);
        });
        if (member.items.length >= 3 && replace < 0) continue;
        const next = fitCopyRoster(state.roster);
        const swappingGear = member.items.length >= 3;
        if (swappingGear) next[index].items.splice(replace,1);
        next[index].items.push(boardId);
        const profile = fitProfile(comp,next,augmentIds);
        const active = profile.report.find(entry => entry.id === trait)?.active || 0;
        if (active <= start) continue;
        const affinity = holderAffinity.get(member.unit);
        const note = `Đạt mốc ${active} ${traitName(trait)}.` +
          (trait === "da_swiftstriker19" && affinity >= 3 ?
            " Quân này tận dụng tốc đánh và sát thương chuẩn theo đòn đánh." : "");
        const core = member.unit === initial.profile.main || member.unit === initial.profile.tankId;
        const replacementCost = state.replacementCost + (swappingGear ? core ? 4 : 2 : 0);
        const emblemAffinity = state.emblemAffinity + affinity + Number(fitCopies(member.unit) > 0)*.65;
        const option = {roster:next,profile,augmentIds,replacementCost,emblemAffinity,used:[...state.used,record],
          assignments:[...state.assignments,{record,unit:member.unit,note}]};
        choices.push({state:option,value:rank(option)});
      }
    }
    beam = choices.sort((a,b) => b.value-a.value).slice(0,fast ? (ui.flexAll ? 4 : 1) : 6).map(({state}) => state);
  }
  return beam[0];
}

function fitConditionIds(comp) {
  return new Set(playbook.requiredConditions?.[comp.id] || []);
}

function fitRequired(comp,selected) {
  const ids = new Set(selected.map(record => record.id));
  if ([...fitConditionIds(comp)].some(id => !ids.has(id))) return false;
  if (comp.requiredAugment && !selected.some(record => record.kind === "augment" &&
    (record.name === comp.requiredAugment || fitConditionIds(comp).has(record.id)))) return false;
  const requiredEmblems=[...new Set(compLevelSourceBoard(comp).flatMap(row=>row.items.map(editorTraitForItem).filter(Boolean)))];
  if(requiredEmblems.some(trait=>!selected.some(record=>record.kind==='emblem' && traitForEmblem(record)===trait)))return false;
  return true;
}

function fitScore(comp,applied,selected) {
  const {profile,roster,used}=applied;
  const level=boardSize(roster.map(row=>makeState(row.unit)));
  const roll=/reroll/.test(comp.pace);
  const rerollPlan = fitRerollPlan(comp,roster,profile.main);
  const rollTargets = rerollPlan.required.filter(target => fitCanChaseThree(target.id));
  const natural=roster.filter(row=>fitUsableCollab().includes(row.unit));
  const ownedPartner = fitOwnedDamagePartner(comp,roster,profile.main);
  const row = {...applied,comp,level,rollTargets,natural,roll,rerollPlan,ownedPartner,selected};
  const economy = fitEconomy(row);
  const practical = fitPractical({...row,economy});
  const inventory = fitInventoryRelevance(row,selected);
  const score = (6-(grades[comp.tier]??4)) * (practical.urgent ? 2 : 4) +
    profile.combat * (practical.urgent ? .27 : .32) +
    inventory.score + used.filter(record => record.kind === "augment").length*10 +
    used.filter(record => record.kind === "emblem").length*5 +
    practical.score + economy.score - fitRerollEffort(row,practical) - (profile.tankCount < 2 ? 30 : 0);
  return {...row,economy,practical,inventory,score};
}

function fitEarlyCollab(row,current,selected,level,required=[]) {
  const collab = fitUsableCollab();
  if(!current || collab.length<3 || level>8)return null;
  const core=current.core;
  if(!core.carry || !core.tank)return null;
  const opts={...teamDefaults('collab'),level,jazz:0,target:0,unlock:'practical',tankMin:level<6?1:2,damageMin:level<6?1:2,
    max3:level<=4?1:level===5?2:level===6?4:10,max4:level<=6?0:level===7?2:4,max5:level<8?0:1};
  const pins = [...new Set([core.tank,...required])].filter(id => id !== core.carry);
  const settings=teamSolverInput(opts,{mode:'collab',picks:{carry:[core.carry],required:pins,current:[...fitDraft.units,...fitDraft.unlocks],banned:[],collab},emblems:[]});
  try {
    const board=solveTeam(settings,{limit:1,searchWidth:42}).find(board=>!board.missing);
    if(!board)return null;
    const earlyComp={...row.comp,carries:[core.carry,core.tank]};
    const roster=compLevelPosition(compLevelEquip(row.comp,board.units.map(unit=>({unit,star:units[unit].cost>=4?1:2,items:[]})),core,level,compLevelSourceBoard(row.comp)),current.roster);
    const applied=fitApplyInventory(earlyComp,roster,selected);
    const standard=fitApplyInventory(earlyComp,current.roster,selected);
    if(applied.profile.collab<3 || applied.profile.combat<standard.profile.combat*.9 ||
      !required.every(id => applied.roster.some(member => member.unit === id)))return null;
    return applied;
  } catch(error) { if(!(error instanceof TeamRequirementsError))throw error;return null; }
}

function fitRankComps(selected) {
  const owns=new Set(fitDraft.units);
  fitActiveAugmentIds = new Set(selected.filter(record => record.kind === "augment").map(record => record.id));
  const levels = fitSearchLevels();
  const legal = comp => fitRequired(comp,selected) &&
    (fitDraft.pace === "any" || (fitDraft.pace === "reroll") === /reroll/.test(comp.pace));
  const playableUnlocks = row => !row.roster.some(({unit}) => {
    const name = units[unit].name;
    if (!fitSearchRareUnlocks.has(name) || fitUnlocked(unit)) return false;
    return !(name === "Sona" && row.level === 10 && fitDraft.allow10 &&
      fitDraft.inspirations >= 20 && fitDraft.hp >= 60 && fitDraft.gold >= 50);
  });
  const guideBoards = catalogue.flatMap(comp => comp.boards ? comp.boards.flatMap(board =>
    [compWithBoard(comp,board.key),...(board.levelNine ? [compWithBoard(comp,board.key,"9")] : [])]) : [comp]);
  const focused = selected.filter(record => ["gear","radiant","artifact"].includes(record.kind) &&
    ["specialized","artifact"].includes(fitItemPriority(record)));
  const seeds = guideBoards.filter(legal).map(comp => ({comp,quick:(6-(grades[comp.tier]??4))*2 +
    selected.reduce((sum,record) => sum + (record.matches?.has(comp.id) ? record.kind === "artifact" ? 16 : 10 : 0),0) +
    focused.reduce((sum,record) => {
      const targets = itemTargets.get(fitItemBase(record).key);
      const match = comp.carries.some(id => targets?.get(id) && targets.get(id).basis !== "role");
      return sum + (match ? record.kind === "artifact" ? 6 : 3 : 0);
    },0) +
    comp.roster.reduce((sum,row) => sum + (owns.has(row.unit) ? Math.min(9,fitCopies(row.unit)) : 0) +
      (fitDraft.keep.includes(row.unit) ? 10 : 0),0)
  })).sort((a,b) => b.quick-a.quick);
  const seedCounts = new Map();
  const shortlist = seeds.filter(({comp}) => {
    const family = compPrimary(comp.id);
    const count = seedCounts.get(family) || 0;
    seedCounts.set(family,count+1);
    return count < 4;
  }).slice(0,30);
  const rows=shortlist.map(({comp})=>fitScore(comp,fitApplyInventory(comp,compLevelSourceBoard(comp),selected),selected)).sort((a,b)=>b.score-a.score);
  const sources = new Map(rows.map(row => [row.comp,row]));
  const bridgeCache = new Map();
  const candidates = fitSearchBoards(rows,selected)
    .filter(row => row.level >= fitDraft.level && (row.level <= 9 || levels.includes(10)) &&
      playableUnlocks(row) && (!ui.flexAll || fitInventoryMatches(row,selected)) &&
      row.profile.tankCount >= 2 && fitDraft.keep.every(id => row.roster.some(member => member.unit === id)) &&
      [...fitConditionIds(row.comp)].every(id => row.used.some(record => record.id === id)))
    .map(row => {
      const route = fitRouteEvaluation(row,sources.get(row.comp),selected,bridgeCache);
      return route ? {...row,route,score:row.score + route.score} : row;
    })
    .sort((a,b) => b.score-a.score);
  const seen = new Set();
  const distinct = candidates.filter(row => {
    const key = row.roster.map(member => member.unit).sort().join("|") + ":" + [...fitConditionIds(row.comp)].sort().join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const families = new Map();
  const byLevel = new Map();
  for (const row of distinct) {
    const key = compPrimary(row.comp.id);
    const options = families.get(key) || [];
    options.push(row);
    families.set(key,options);
    if (!byLevel.has(row.level)) byLevel.set(row.level,key);
  }
  const partnerFamilies = distinct.filter(row => row.partnerRoute).map(row => compPrimary(row.comp.id));
  const familyKeys = new Set([...Array.from(families.keys()).slice(0,10),...byLevel.values(),...partnerFamilies]);
  const variants = new Set();
  for (const key of familyKeys) {
    const options = families.get(key);
    const best = options[0];
    const selected = new Set([best]);
    const offer = row => { if (row && selected.size < 5) selected.add(row); };
    offer(options.find(row => row.level === fitDraft.level && row.practical.feasible));
    offer(options.find(row => row.partnerRoute));
    offer(options.find(row => row.emblemSwap));
    offer(options.find(row => !row.generated));
    for (const level of new Set(options.map(row => row.level))) offer(options.find(row => row.level === level));
    offer(options.find(row => row.comp.id !== best.comp.id));
    for (const row of selected) variants.add(row);
  }
  return distinct.filter(row => variants.has(row));
}

function fitResultTitle({comp,generated,profile,roster}) {
  if (!generated) return comp.title;
  const words = text => " " + normalize(text).replace(/[^\p{L}\p{N}]+/gu," ").trim() + " ";
  const title = words(comp.title);
  const present = new Set(roster.map(member => member.unit));
  const guideUnits = new Set([...comp.carries,...comp.roster.map(member => member.unit)]);
  const named = [...guideUnits].filter(id => title.includes(words(units[id].name)) || title.includes(words(unitLabel(id))));
  const active = new Map(profile.active.map(entry => [entry.id,entry]));
  const namedTraits = Object.keys(traits).flatMap(id => {
    const label = words(traitName(id)).trim();
    const position = title.indexOf(" " + label + " ");
    if (position < 0) return [];
    const milestone = Number(title.slice(0,position).match(/ (\d+)$/)?.[1] || 1);
    return [{id,milestone}];
  });
  if (named.every(id => present.has(id)) &&
      namedTraits.every(({id,milestone}) => (active.get(id)?.active || 0) >= milestone)) return comp.title;
  const partner = [...comp.carries,...named].find(id => id !== profile.main && present.has(id));
  const match = namedTraits.find(({id}) => active.has(id));
  const trait = active.get(match?.id);
  const carryTrait = profile.active.find(entry => !entry.unique && entry.active >= 4 &&
    entry.members.includes(profile.main) && entry.id !== trait?.id);
  const fallback = profile.active.find(entry => !entry.unique && entry.members.includes(profile.main));
  const displayTrait = trait || (!carryTrait && fallback);
  return [unitLabel(profile.main),carryTrait ? carryTrait.active + " " + traitName(carryTrait.id) : partner && unitLabel(partner),
    displayTrait && (match && displayTrait.active < match.milestone ? displayTrait.active + " " : "") +
      traitName(displayTrait.id)].filter(Boolean).join(" · ");
}

function fitPlanAdvice(row) {
  const {urgent,feasible,locked,blocked,ownedSlots,path} = row.practical;
  if (row.partnerRoute && locked.includes(row.profile.main) && !path.blocked) {
    const holder = unitLabel(row.ownedPartner);
    const main = unitLabel(row.profile.main);
    const gate = units[row.profile.main].unlock?.level;
    const itemHolder = row.route?.holder ? unitLabel(row.route.holder) + " giữ đồ " + main + ". " : "";
    return itemHolder + (urgent ? "Giữ cấp và dùng " : "Dùng ") + holder + " đang có để giữ máu" +
      (urgent ? ". Khi ổn định, mở " : ". Mở ") + main + (gate ? " từ cấp " + gate : "") +
      " rồi bổ sung vào bàn. " + (row.level > fitDraft.level ? "Nhắm bàn cấp " + row.level + " sau khi ổn định." : "Nâng chủ lực và hàng trước khi có thêm bản sao.");
  }
  if (path.blocked || path.slow && (urgent || fitDraft.stage >= 3 && ownedSlots < row.level/2)) {
    return "Giữ quân đang cầm đồ và ưu tiên bàn ít điều kiện hơn. Chỉ xoay sang form này nếu đã hoàn thành các bước mở khóa.";
  }
  const unfinished = row.rerollPlan.required.filter(target => target.missing);
  if (urgent && feasible && row.level === fitDraft.level && unfinished.length && !row.economy.reroll?.blocked &&
      fitKnownCopies(row.profile.main) >= 3 && fitKnownCopies(row.profile.tankId) >= 3) {
    return "Bày khung hiện có để giữ máu. Nếu bàn đã ổn định và đủ vàng mới nhắm " + fitRerollTargetText(unfinished) + ".";
  }
  if (row.roll) return row.economy.advice;
  const prepared = path.steps.find(step => step.id === row.profile.main && step.setup?.mode === "items" &&
    !step.uncertain && step.reason && fitGoldToLevel(step.minLevel).min <= row.practical.spendable);
  if (prepared && !urgent) {
    return prepared.reason + " Giữ quân đang cầm đồ đến khi tìm được " + unitLabel(prepared.id) +
      ". Dành vàng để nâng cả chủ lực và chống chịu.";
  }
  if (!urgent) return row.economy.advice;
  if (feasible && row.level === fitDraft.level && row.economy.action === "complete") {
    return "Bày khung này để giữ máu. Nếu bàn vẫn thua, dùng vàng nâng các quân đang có trước khi mua cấp.";
  }
  if (feasible || (!locked.length && !blocked.length && row.level === fitDraft.level && ownedSlots >= row.level-1)) return row.economy.advice;
  const mainOwned = fitCopies(row.profile.main) > 0;
  return mainOwned ? "Giữ cấp hiện tại, ưu tiên nâng " + unitLabel(row.profile.main) +
    " và chống chịu đang có. Chỉ trở lại bàn này khi ổn định máu và đủ điều kiện." :
    "Dùng chủ lực và chống chịu đã có để giữ máu. Chỉ chuyển sang bàn này khi đủ điều kiện.";
}

function fitDamageType(profile) {
  const carry = profile.units.find(unit => unit.id === profile.main);
  const role = carry?.role.split(" ")[0];
  const type = {Attack:"Vật lý",Magic:"Phép",Hybrid:"Hỗn hợp"}[role];
  return type || (profile.ad > profile.ap*1.4 ? "Vật lý" : profile.ap > profile.ad*1.4 ? "Phép" : "Hỗn hợp");
}

function fitResultGroups(level) {
  const groups = new Map();
  fitResults.forEach((row,index) => {
    if (level && row.level !== level) return;
    const family = String(row.family ?? compPrimary(row.comp.id));
    if (!groups.has(family)) groups.set(family,[]);
    groups.get(family).push(index);
  });
  return groups;
}

function fitVariantButtons(indices,active) {
  if (indices.length < 2) return "";
  const labels = new Set();
  return '<div class="fit-result-variants" role="group" aria-label="Chọn bàn trong cùng hướng chơi">' +
    indices.map(index => {
      const row = fitResults[index];
      const title = fitResultTitle(row);
      const sameLevel = indices.filter(other => fitResults[other].level === row.level);
      const anchor = fitResults[sameLevel[0]];
      const switching = sameLevel.length > 1;
      const lock = row.practical.locked[0];
      const changes = previewLineupDifference(row.roster.map(member => member.unit),
        anchor.roster.map(member => member.unit)).slice(0,2).map(unitLabel);
      const detail = row.emblemSwap ? unitLabel(row.emblemSwap.out) + " → " + unitLabel(row.emblemSwap.in) :
        switching && changes.length ? "+ " + changes.join(", ") : switching ? lock ? "Cần mở " + unitLabel(lock) : title : "";
      const prefix = "Cấp " + row.level + (detail ? " · " + detail : "");
      let label = prefix;
      if (labels.has(label) && !label.includes(title)) label += " · " + title;
      if (labels.has(label)) label += " · Phương án " + (sameLevel.indexOf(index)+1);
      labels.add(label);
      return '<button type="button" class="btn" data-fit-variant="' + index + '" aria-pressed="' + (index === active) +
        '" aria-label="' + esc(switching ? label : label + " · " + title) + '">' + esc(label) + '</button>';
    }).join("") + "</div>";
}

function fitEmblemSwapMarkup(swap) {
  if (!swap) return "";
  const emblem = traitName(traitForEmblem(swap.record));
  const breakpoints = swap.traits.map(({id,before,after}) => traitName(id) + " " +
    (before ? "mốc " + traitCounter(id,before) : "chưa kích") + " → " +
    (after ? "mốc " + traitCounter(id,after) : "chưa kích"));
  return '<div class="fit-adapted fit-emblem-swap">' + tierPreviewItem(swap.record,24) +
    "<b>" + esc(unitLabel(swap.out) + " → " + unitLabel(swap.in)) + "</b><span>" +
    esc(unitLabel(swap.in) + " cầm Ấn " + emblem + ".") + "</span>" +
    (breakpoints.length ? "<span>" + esc(breakpoints.join(" · ")) + "</span>" : "") + "</div>";
}

function fitResultCard(row,index,{family,indices=[index],recommended=index === 0,open=false}={}) {
  const {comp,profile}=row;
  const carry = profile.units.find(unit => unit.id === profile.main);
  const damage = fitDamageType(profile);
  const type = [carry?.assassin ? 'Sát Thủ' : carry?.fighter ? 'Đấu Sĩ' : '',damage].filter(Boolean).join(' · ');
  const best = recommended && index === indices[0];
  const {path} = row.practical;
  const scoreLabel = path.blocked ? 'Vướng điều kiện mở khóa' : path.slow ? 'Cần chuẩn bị mở khóa' :
    best && row.practical.urgent && !row.practical.feasible ? 'Bàn cần thêm tài nguyên' :
    best ? 'Hướng ưu tiên' : row.partnerRoute ? 'Có sẵn ' + unitLabel(row.ownedPartner) :
    row.generated ? 'Bàn ghép theo trận' : row.roll ? 'Reroll' : 'Lên cấp';
  const pace = playbook.paces[comp.pace];
  const roster = fitRerollDestination(row);
  const gauge=(name,value,tone,detail="")=>'<span class="fit-gauge" data-tone="'+tone+'"><b>'+name+
    (detail ? " " + esc(detail) : "") + '</b><meter min="0" max="5" value="'+Math.min(5,Math.max(0,value))+'" aria-label="'+
    name+'"'+(detail?' aria-valuetext="'+esc(detail)+'"':'')+'></meter></span>';
  const practical = row.practical;
  const advice = fitPlanAdvice(row);
  const chosen = fitSelected();
  const matched = fitInventoryMatchCount(row,chosen);
  const owned = practical?.ownedSlots ?? boardSize(row.roster.filter(member => fitDraft.units.includes(member.unit)).map(member => makeState(member.unit)));
  const reason = practical?.reason && !advice.includes(practical.reason) ?
    '<p class="fit-card-practical">' + esc(practical.reason) + '</p>' : '';
  return '<article class="fit-result"' + (family !== undefined ? ' data-fit-family="' + esc(family) +
    '" data-fit-recommended="' + recommended + '"' : '') + (practical ? ' data-fit-feasible="' + practical.feasible + '"' : '') +
    '><button type="button" class="fit-result-open" data-fit-result="'+index+
    '" aria-expanded="'+open+'" aria-controls="fit-detail-'+index+'">'+
    '<span class="fit-result-avatar">'+portrait(profile.main,50)+'</span><span><small>'+scoreLabel+'</small><b>'+esc(fitResultTitle(row))+'</b><span>'+esc(pace)+' · '+type+' · Cấp '+row.level+'</span></span><span class="fit-base-tier">Tier gốc '+comp.tier+'</span><span aria-hidden="true">⌄</span></button>'+
    fitVariantButtons(indices,index)+
    '<div class="fit-summary-roster-label">Bàn mục tiêu' +
    (practical.upgradedTanks && practical.upgradedCarries ? ' · Đã có chống chịu và chủ lực lên sao' : '') + '</div>' +
    '<div class="fit-summary-roster">'+roster.map(member=>tierPreviewUnit(member.unit,{items:member.items.map(referenceForBoardItem).filter(Boolean),goal:member.star>1?{star:member.star}:undefined})).join('')+'</div>'+
    fitRouteMarkup(row.route)+fitChosenGearMarkup(row)+fitRerollMarkup(row)+fitEmblemSwapMarkup(row.emblemSwap)+
    '<div class="fit-gauges" aria-label="Đánh giá gợi ý, thang 5">'+gauge('Hàng trước',profile.tankPower/25,'tank')+gauge('Chủ lực',profile.corePower/22,'carry')+gauge('Hợp đồ / lõi',fitInventoryProgress(row,fitSelected())*5,'items')+gauge('Khung sẵn có',owned/row.level*5,'owned',owned+'/'+row.level)+'</div>'+
    reason+'<p class="fit-card-reason">'+esc((chosen.length ? 'Khớp '+matched+'/'+chosen.length+' lựa chọn. ' : '')+advice)+'</p><div class="fit-result-detail" id="fit-detail-'+index+
    '"'+(open?'':' hidden')+'>'+(open?fitResultDetail(row):'')+'</div></article>';
}

function renderFitResults(selected=fitSelected()) {
  const epoch=++fitEpoch;
  const target=$('#flex-results');if(!target)return;
  target.innerHTML='<p class="fit-loading" role="status">Đang so sánh hướng chơi và điều kiện…</p>';
  setTimeout(()=>{
    if(epoch!==fitEpoch || !target.isConnected)return;
    fitVariantSelection.clear();
    if(selected.filter(record=>record.kind==='emblem').length>3){
      fitResults=[];
      $('#flex-count').textContent="";
      target.innerHTML='<p class="empty">Chọn tối đa 3 Ấn đang có để so sánh. Có thể bỏ bớt ở cột Đã chọn.</p>';
      return;
    }
    fitResults=fitRankComps(selected);
    fitPaintResults(target);
  },0);
}

function fitPaintResults(target) {
  if (!fitResults.length) {
    $('#flex-count').textContent="";
    target.innerHTML = '<p class="empty">Chưa có khung đủ điều kiện. Thử nới tướng cần giữ, hướng chơi hoặc Ấn/lõi bắt buộc.</p>';
    return;
  }
  const levels = [...new Set(fitResults.map(row => row.level))].sort((a,b) => a-b);
  if (!levels.includes(fitLevelFilter)) fitLevelFilter = 0;
  const groups = fitResultGroups(fitLevelFilter);
  $('#flex-count').textContent=groups.size+' hướng chơi · Xếp theo mức phù hợp với thế trận';
  target.innerHTML = '<div class="fit-level-filter" role="group" aria-label="Lọc theo cấp đích">' +
    [[0,"Tất cả"],...levels.map(level => [level,"Cấp " + level])].map(([level,label]) =>
      '<button type="button" class="btn" data-fit-result-level="' + level + '" aria-pressed="' +
      (fitLevelFilter === level) + '">' + label + '</button>').join("") + '</div>' +
    [...groups].map(([family,indices],position) => {
      const chosen = fitVariantSelection.get(family);
      const active = indices.includes(chosen) ? chosen : indices[0];
      return fitResultCard(fitResults[active],active,{family,indices,recommended:position === 0});
    }).join("");
}

function fitCombatMarkup(profile) {
  const metrics = [
    ["health","Máu"],["armor","Giáp"],["magicResist","Kháng phép"],
    ["attackDamage","SMCK"],["abilityPower","SMPT"],["attackSpeed","Tốc đánh"],
    ["manaRegen","Hồi NL/giây"],["castTime","Chiêu đầu (giây)"],["estimatedHealing","Hồi máu"],["shield","Lá chắn"]
  ];
  const values = value => Number.isFinite(value) ? viMetric.format(value) : "—";
  const labels = {sunder:"Giảm giáp",shred:"Giảm kháng phép",wound:"Giảm hồi máu"};
  return '<details class="fit-current-board fit-combat"><summary>Chỉ số và hiệu ứng giao tranh</summary>' +
    '<p>Ước tính theo sao, đồ và hệ trên bàn trong 10 giây giao tranh chuẩn. Hiệu ứng phụ thuộc vị trí, mục tiêu và thời điểm kích hoạt có thể thay đổi trong trận.</p>' +
    '<div class="fit-stat-scroll" tabindex="0" role="region" aria-label="Chỉ số tướng"><table><thead><tr><th scope="col">Tướng</th>' +
    metrics.map(([,label]) => '<th scope="col">' + label + '</th>').join("") + '</tr></thead><tbody>' +
    profile.units.map(unit => '<tr><th scope="row"><a href="' + unitRoute(unit.id) + '">' + esc(unitLabel(unit.id)) + '</a> ' + unit.star + '★</th>' +
    metrics.map(([key]) => '<td>' + values(unit[key]) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>' +
    (profile.traitBonuses.length ? '<p>Mốc hệ đã tính vào chỉ số</p><div class="fit-step-traits">' +
      profile.active.filter(entry => profile.traitBonuses.some(trait => trait.id === entry.id)).map(entry => traitBadge(entry)).join("") + '</div>' : '') +
    (profile.effects.length ? '<ul class="fit-effects">' + profile.effects.map(effect => {
      const record = referenceForBoardItem(effect.item || "");
      return '<li><b>' + labels[effect.kind] + ' ' + effect.amount + '%</b> · ' + esc(unitLabel(effect.id)) +
        (record ? ' · ' + esc(displayOption(record.kind,record.name)) : '') + '</li>';
    }).join("") + '</ul>' : '') +
    '</details>';
}

function fitResultDetail(row) {
  const selected=fitSelected();
  const unused=selected.filter(record=>!row.used.includes(record));
  const threats=[];
  const damage = fitDamageType(row.profile);
  if(row.profile.tankCount<3)threats.push('Hàng trước mỏng khi tank chưa 2★; ưu tiên đồ tank trước carry phụ.');
  if(damage==="Vật lý" && !row.profile.effects.some(effect=>effect.kind==="sunder"))threats.push('Thiên vật lý, nên bổ sung giảm giáp.');
  if(damage==="Phép" && !row.profile.effects.some(effect=>effect.kind==="shred"))threats.push('Thiên phép, nên bổ sung giảm kháng phép.');
  if(row.rerollPlan.required.some(target => target.owned < 6))threats.push('Chưa gần đủ bản sao để chốt bài. Kiểm tra số người tranh và dùng bàn giữ máu trước khi roll sâu.');
  if(row.level>=9)threats.push('Cần ngân sách lên cấp và roll; máu thấp phải ổn định ở cấp hiện tại trước.');
  const scenarios=[row.economy.action === "pivot" ? 'Nếu quỹ còn thiếu bản, chuyển sang bài dùng lại đồ đang có và theo dõi khi đối thủ bán quân.' :
    row.rerollPlan.required.length?'Nếu đã có nhiều bản, hoàn thành '+fitRerollTargetText(row.rerollPlan.required)+' theo cấp roll ghi bên dưới.':
    'Nếu '+unitLabel(row.profile.main)+' ra sớm: chỉ chuyển đồ khi có người thay đủ mạnh và vẫn giữ hàng trước.',
    'Nếu thiếu chủ lực hoặc bị tranh: giữ người cầm đồ hiện tại, xem hướng thứ hai có cùng kiểu trang bị.',
    fitDraft.hp>=60 && fitDraft.gold>=50?'Nếu giữ được chuỗi thắng và nhiều vàng: nâng cấp sau khi carry/tank đã 2★; cấp 10 là tùy thế trận.':'Nếu mất máu nhanh: ưu tiên roll nâng carry/tank 2★, không cố mua cấp cao.'];
  const alternatives=uniqueCompRows(fitResults.filter(other=>compPrimary(other.comp.id)!==compPrimary(row.comp.id) &&
    fitDamageType(other.profile)===damage),other=>other.comp).slice(0,2);
  const unlocks = row.practical.path.steps;
  return '<div class="fit-detail-columns"><section><h4>Ai cầm đồ đang có?</h4><div class="fit-item-assignments">'+row.assignments.map(({record,unit,note})=>
    '<span'+(note?sheetHintAttributes('Vì sao '+unitLabel(unit)+' cầm món này?',note):'')+'>'+tierPreviewItem(record,30)+'<span aria-hidden="true">→</span>'+swapPiece(unit)+'</span>').join('')+'</div>'+
    (unused.length?'<p>Để dành / không cần dùng: '+unused.map(record=>tierPreviewItem(record,27)).join(' ')+'</p>':'')+
    fitChosenGearMarkup(row,true)+'<h4>Khả năng xoay bài</h4><p>'+esc(row.practical.reason)+'</p>'+fitRouteMarkup(row.route,true)+
    '<h4>Khi nào roll, khi nào lên cấp?</h4><p>'+esc(fitPlanAdvice(row))+'</p><h4>Điểm mạnh</h4><p>'+esc(unitLabel(row.profile.main)+' chủ lực, '+row.profile.tankCount+' quân chống chịu và '+row.profile.coreSynergies+' hệ trên chủ lực.'+(!row.generated && row.comp.signal ? " " + row.comp.signal : ""))+'</p>'+
    (threats.length ? '<h4>Điểm cần bù</h4><ul>'+threats.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ul>' : '')+'</section><section><h4>Collab trong trận</h4><p>'+esc(row.economy.collabAdvice || "Có thể chơi hướng này với khung tộc hệ gốc.")+'</p>'+
    '<p><a href="#tra-cuu/phan-thuong/collab">Quà theo giai đoạn ↗</a> · <a href="https://lolchess.gg/rewards/set19/collab?hl=en" target="_blank" rel="noopener">Đối chiếu cơ chế ↗</a></p>'+
    '<h4>Các nhánh quyết định</h4><ol>'+scenarios.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ol>'+
    (alternatives.length?'<h4>Hướng xoay cùng kiểu sát thương</h4><ul>'+alternatives.map(other=>'<li>'+esc(fitResultTitle(other))+' · <a href="'+compDetailHash(other.comp)+'">Bài tham khảo ↗</a>, dùng '+other.used.length+' lựa chọn hiện có.</li>').join('')+'</ul>':'')+'</section></div>'+
    (unlocks.length ? '<details class="fit-current-board" open><summary>Đường mở khóa (' + unlocks.length +
      ' bước)</summary><ol class="fit-unlock-list">' + unlocks.map(step => '<li><b>' + esc(unitLabel(step.id)) +
        '</b><span>' + esc(step.text || unlockText(step.id)) + "</span>" +
        (step.reason && step.reason !== step.text ? "<small>" + esc(step.reason) + "</small>" : "") + "</li>").join('') + '</ol></details>' : '') +
    fitRerollMarkup(row,{detail:true})+
    (row.generated ? '<div class="fit-adapted"><b>So với bàn gốc cấp '+row.baseLevel+'</b><span>'+
      (row.removed?.length ? 'Rút '+esc(row.removed.map(unitLabel).join(', '))+'. ' : '')+
      (row.added?.length ? 'Thêm '+esc(row.added.map(unitLabel).join(', '))+'.' : '')+'</span></div>' : '')+
    fitCombatMarkup(row.profile) + fitEconomyMarkup(row) + fitTransitionMarkup(row,selected) +
    '<p class="fit-provenance">Bàn và tier gốc <a href="'+compDetailHash(row.comp)+'">'+esc(row.comp.title)+' ↗</a>. Điểm sức mạnh ước tính theo tiến độ bản sao và đồ trên bàn. Lộ trình hiển thị riêng mục tiêu chốt bài. ' +
    (row.comp.recentStats && matchesCompRoster(row.roster,row.comp.recentStats.units)?'Mẫu thống kê khớp bàn gốc: hạng TB '+viMetric.format(row.comp.recentStats.place)+', Top 4 '+viCount.format(row.comp.recentStats.top4)+'%.':'Chưa có thống kê trận cho bộ đồ/Ấn đã điều chỉnh.')+'</p>';
}

function fitRefresh(focusTarget) {
  $('#fit-owned').innerHTML=fitOwnedMarkup();
  $('#fit-unit-pool').innerHTML=fitPoolMarkup();
  if (focusTarget) ($(focusTarget) || $(".fit-picker > summary"))?.focus({preventScroll:true});
  renderFlexResults();
}

document.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button)return;
  const data=button.dataset;
  if(data.fitPool){fitDraft.pool=data.fitPool;document.querySelectorAll('[data-fit-pool]').forEach(control=>control.setAttribute('aria-pressed',String(control===button)));$('#fit-unit-pool').innerHTML=fitPoolMarkup();}
  if(data.fitCost!==undefined){fitDraft.cost=Number(data.fitCost);document.querySelectorAll('[data-fit-cost]').forEach(control=>control.setAttribute('aria-pressed',String(control===button)));$('#fit-unit-pool').innerHTML=fitPoolMarkup();}
  if (data.fitUnit) {
    const id = data.fitUnit;
    const rows = fitDraft[fitDraft.pool];
    const index = rows.indexOf(id);
    if (index < 0) {
      if (fitDraft.pool === "collab" && fitCollabGroupStatus([...rows,id]) === "invalid") return;
      rows.push(id);
      if (fitDraft.pool === "scouted") fitDraft.contested[id] = 3;
    } else {
      rows.splice(index,1);
      if (fitDraft.pool === "scouted") delete fitDraft.contested[id];
      if (fitDraft.pool === "units") fitDraft.keep = fitDraft.keep.filter(unit => unit !== id);
      if (fitDraft.pool === "unlocks") fitDraft.justUnlocked = fitDraft.justUnlocked.filter(unit => unit !== id);
    }
    fitRefresh('[data-fit-unit="' + id + '"]');
  }
  if (data.fitRemove) {
    fitDraft[data.fitRemove] = fitDraft[data.fitRemove].filter(id => id !== data.unit);
    if (data.fitRemove === "scouted") delete fitDraft.contested[data.unit];
    if (data.fitRemove === "unlocks") fitDraft.justUnlocked = fitDraft.justUnlocked.filter(id => id !== data.unit);
    fitDraft.keep = fitDraft.keep.filter(id => fitDraft.units.includes(id));
    fitRefresh(".fit-picker > summary");
  }
  if (data.fitCompleteCollab !== undefined) {
    const groups = fitMatchingCollabGroups();
    if (groups.length !== 1) return;
    fitDraft.collab = [...groups[0]];
    fitRefresh(".fit-collab-picks > button");
  }
  if(data.fitReset!==undefined){Object.assign(fitDraft,fitDefaults());fitLevelFilter=0;renderFlex();}
  if (data.fitResultLevel !== undefined) {
    fitLevelFilter = Number(data.fitResultLevel);
    fitPaintResults($("#flex-results"));
    document.querySelector('[data-fit-result-level="' + fitLevelFilter + '"]')?.focus({preventScroll:true});
  }
  if (data.fitVariant !== undefined) {
    const article=button.closest(".fit-result");
    const family=article?.dataset.fitFamily;
    const index=Number(data.fitVariant);
    const indices=fitResultGroups(fitLevelFilter).get(family);
    if (!indices?.includes(index) || button.getAttribute("aria-pressed") === "true") return;
    fitVariantSelection.set(family,index);
    const open=article.querySelector(".fit-result-open").getAttribute("aria-expanded") === "true";
    article.outerHTML=fitResultCard(fitResults[index],index,{family,indices,open,recommended:article.dataset.fitRecommended === "true"});
    document.querySelector('[data-fit-variant="' + index + '"]')?.focus({preventScroll:true});
    return;
  }
  if(data.fitShow!==undefined)document.querySelector('.route-shortlist')?.scrollIntoView({behavior:'smooth',block:'start'});
  if(data.fitResult!==undefined){const detail=$('#fit-detail-'+data.fitResult);const open=detail.hidden;detail.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open && !detail.hasChildNodes())detail.innerHTML=fitResultDetail(fitResults[Number(data.fitResult)]);}
});

document.addEventListener('input',event=>{
  if(event.target.id==='fit-unit-query'){fitDraft.query=event.target.value;$('#fit-unit-pool').innerHTML=fitPoolMarkup();}
});
document.addEventListener('change',event=>{
  const control=event.target;
  if (control.dataset.fitField) {
    const key = control.dataset.fitField;
    if (control.type === "checkbox") fitDraft[key] = control.checked;
    else if (key === "pace" || key === "trueDamageSide" || key === "pressure") fitDraft[key] = control.value;
    else if (key === "xp" && control.value === "") fitDraft.xp = null;
    else {
      const min = Number(control.min) || 0;
      const max = key === "xp" ? Math.max(0,(fitLevelXp[fitDraft.level+1] || fitLevelXp[10])-fitLevelXp[fitDraft.level]-1) :
        Number(control.max) || 200;
      fitDraft[key] = Math.max(min,Math.min(max,Math.trunc(Number(control.value) || 0)));
      control.value = fitDraft[key];
    }
    if (key === "level") {
      const max = Math.max(0,(fitLevelXp[fitDraft.level+1] || fitLevelXp[10])-fitLevelXp[fitDraft.level]-1);
      if (fitDraft.xp > max) {
        fitDraft.xp = max;
        $('[data-fit-field="xp"]').value = max;
      }
    }
    renderFlexResults();
  }
  if(control.dataset.fitContested){const count=Math.max(0,Math.min(30,Math.trunc(Number(control.value)||0)));control.value=count;fitDraft.contested[control.dataset.fitContested]=count;renderFlexResults();}
  if (control.dataset.fitCopies) {
    const count = Math.max(1,Math.min(27,Math.trunc(Number(control.value) || 1)));
    control.value = count;
    fitDraft.copies[control.dataset.fitCopies] = count;
    renderFlexResults();
  }
  if(control.dataset.fitKeep){const id=control.dataset.fitKeep;fitDraft.keep=control.checked?[...new Set([...fitDraft.keep,id])]:fitDraft.keep.filter(unit=>unit!==id);renderFlexResults();}
  if (control.dataset.fitJustUnlocked) {
    const id = control.dataset.fitJustUnlocked;
    fitDraft.justUnlocked = control.checked ? [...new Set([...fitDraft.justUnlocked,id])] : fitDraft.justUnlocked.filter(unit => unit !== id);
    renderFlexResults();
  }
});
