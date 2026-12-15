"use strict";

const fitDraft = {level:6,stage:3,hp:70,gold:40,pace:"any",allow10:true,inspirations:0,units:[],collab:[],copies:{},keep:[],query:"",pool:"units",cost:0};
let fitResults = [];
let fitEpoch = 0;
const fitRoles = id => previewUnitRole(id);
const fitSelected = () => [...ui.flexChosen].map(key => flexOptions.get(key)).filter(Boolean);
const fitCopies = id => fitDraft.units.includes(id) ? Number(fitDraft.copies[id] || 1) : 0;

function fitContextMarkup() {
  const input = (name,label,min,max) => '<label>' + label + '<input class="field" type="number" data-fit-field="' + name + '" min="' + min + '" max="' + max + '" value="' + fitDraft[name] + '"></label>';
  return '<section class="fit-context"><div class="fit-heading"><div><h3>Thế trận của bạn</h3><p>Có thể để trống tướng và Collab. Đồ, Ấn và lõi chọn ở khay bên dưới.</p></div>' +
    '<button type="button" class="btn" data-fit-reset>Đặt lại thế trận</button></div><div class="fit-fields">' +
    input("level","Cấp hiện tại",4,10) + '<label>Giai đoạn<select class="field" data-fit-field="stage">' +
    [2,3,4,5,6].map(stage => option(stage,"Vòng " + stage + (stage === 6 ? "+" : ""),fitDraft.stage)).join("") + '</select></label>' +
    input("hp","Máu",1,100) + input("gold","Vàng",0,200) +
    '<label>Hướng chơi<select class="field" data-fit-field="pace">' + [["any","Tự so sánh"],["reroll","Reroll"],["levels","Lên cấp"]].map(([key,label]) => option(key,label,fitDraft.pace)).join("") +
    '</select></label><label class="fit-check"><input type="checkbox" data-fit-field="allow10"' + (fitDraft.allow10 ? ' checked' : '') + '> Cân nhắc cấp 10</label></div>' +
    '<div id="fit-owned">' + fitOwnedMarkup() + '</div><details class="fit-picker"><summary>Thêm tướng đang có / nhóm Collab</summary><div class="fit-picker-tools">' +
    '<div role="group" aria-label="Thêm vào nhóm">' + [["units","Tướng đang có"],["collab","Collab của trận"]].map(([key,label]) =>
    '<button type="button" data-fit-pool="' + key + '" aria-pressed="' + (fitDraft.pool === key) + '">' + label + '</button>').join("") + '</div>' +
    searchInput("fit-unit-query",fitDraft.query,"Tìm tên tướng hoặc tộc hệ") + '<div class="fit-costs" role="group" aria-label="Giá tướng">' +
    [0,1,2,3,4,5].map(cost => '<button type="button" data-fit-cost="' + cost + '" aria-pressed="' + (fitDraft.cost === cost) + '">' +
    (cost === 0 ? 'Tất cả' : cost === 5 ? '5+' : cost) + '</button>').join("") + '</div></div><div id="fit-unit-pool">' + fitPoolMarkup() + '</div></details>' +
    '<details class="fit-advanced"><summary>Tiến độ Collab và cách đánh giá</summary><div class="fit-fields">' + input("inspirations","Tổng lần Cảm Hứng đã tích",0,200) +
    '</div><p>Collab là lựa chọn hỗ trợ, không phải ràng buộc phải giữ. Công cụ xét nhóm giá nhận quà theo giai đoạn, người cầm đồ, mốc hệ chiến đấu, tướng sẵn có và nhịp lên cấp. ' +
    'Điểm là đánh giá biên soạn, không phải tỷ lệ thắng hay mô phỏng giao tranh. Số liệu trận chỉ hiện khi khớp bàn nguồn.</p>' +
    '<p>Ba Ấn: ưu tiên tận dụng cả ba khi có ích, cho phép bỏ Ấn không giúp bàn mạnh hơn. Không tự thêm tướng Smeech, Janna hay Rakan chưa mở; Sona cần đủ điều kiện.</p></details>' +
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
    '" aria-label="Bỏ Collab ' + esc(unitLabel(id)) + '">' + portrait(id,32) + '</button>').join("") + '</div>' : '<p>Chưa nhập Collab; vẫn tìm bài bình thường.</p>') + '</div>';
}

function fitPoolMarkup() {
  const query = normalize(fitDraft.query);
  const pool = unitList.filter(id => (fitDraft.pool !== "collab" || teamCollabPool.has(id)) &&
    (!fitDraft.cost || (fitDraft.cost === 5 ? units[id].cost >= 5 : units[id].cost === fitDraft.cost)) &&
    normalize([unitLabel(id),units[id].name,...units[id].traits.map(traitName)].join(" ")).includes(query))
    .sort((a,b) => units[a].cost-units[b].cost || unitLabel(a).localeCompare(unitLabel(b),"vi"));
  return [...new Set(pool.map(id => units[id].cost))].map(cost => '<section><h5>' + cost + ' vàng</h5><div class="fit-unit-grid">' +
    pool.filter(id => units[id].cost === cost).map(id => '<button type="button" data-fit-unit="' + id + '" aria-pressed="' +
    fitDraft[fitDraft.pool].includes(id) + '" aria-label="' + esc(unitLabel(id)) + '">' + portrait(id,40) + '<span>' + esc(unitLabel(id)) + '</span></button>').join("") + '</div></section>').join("") || '<p>Không thấy tướng phù hợp.</p>';
}

function fitProfile(comp,roster) {
  const source = new Set(comp.roster.map(row => row.unit));
  const main = compLevelCore(comp,9,[]).main;
  const states = roster.map(row => ({...makeState(row.unit,row.star || 2),extraEmblems:[...(row.grantedTraits || []),...row.items.map(editorTraitForItem).filter(Boolean)]}));
  const report = evaluate(states,fitDraft.collab);
  const active = report.filter(entry => entry.active);
  const native = new Set(units[main]?.traits);
  let corePower = 0,tankPower = 0,ad = 0,ap = 0;
  let tankCount = 0,melee = 0;
  for (const row of roster) {
    const role = fitRoles(row.unit);
    const stats = window.CHAMPION_DETAILS.byId[row.unit]?.stats || {};
    const star = fitCopies(row.unit) >= 9 ? 3 : row.star || 2;
    const combat = active.filter(entry => entry.members.includes(row.unit) && !entry.unique &&
      !["da_collab19","da_manager19","da_heartsteel19"].includes(entry.id));
    const synergy = combat.map(entry => Math.min(3,1+traits[entry.id].levels.indexOf(entry.active))).sort((a,b)=>b-a).slice(0,2).reduce((sum,n)=>sum+n,0);
    const power = Math.min(units[row.unit].cost,5)*3 + star*4 + synergy*3 + row.items.length*2;
    if (role.tank) { tankCount++; tankPower += power + Math.min(10,(stats.health || 600)/150) + Math.min(5,(stats.armor || 30)/15); }
    else if (row.unit === main) corePower += power*2;
    else corePower += power*.3;
    if (row.unit === main && role.tank) corePower += power*2;
    if (!role.tank) { if (role.damage === "Magic") ap += power; else if(role.damage === "Attack") ad += power; else {ad+=power/2;ap+=power/2;} }
    melee += Number(role.melee);
  }
  const coreSynergies = active.filter(entry => native.has(entry.id) && !entry.unique).length;
  const collab = active.find(entry => entry.id === traitId("Collab"))?.active || 0;
  const original = roster.filter(row=>source.has(row.unit)).length;
  const combat = corePower*.7 + tankPower*.55 + coreSynergies*8 + Math.min(2,tankCount)*12 + original;
  return {report,active,combat,corePower,tankPower,tankCount,ad,ap,melee,collab,main,coreSynergies};
}

function fitApplyInventory(comp,base,selected) {
  const roster = base.map(row=>({...row,items:[...row.items]}));
  const used = [],assignments = [];
  const held = new Set();
  for(const record of selected.filter(record=>!["augment","emblem"].includes(record.kind))) {
    const holders = rankedHolders(record).filter(row => roster.some(member=>member.unit===row.unit) && grades[row.grade] <= grades.B);
    const best = holders.find(row=>comp.carries.includes(row.unit)) || holders[0];
    if(!best && !record.matches?.has(comp.id)) continue;
    const member = roster.find(row=>row.unit===(best?.unit || comp.carries[0]));
    if(!member) continue;
    const id = boardItem(record.id);
    if(!member.items.some(item=>referenceForBoardItem(item)?.id===record.id)) {
      const removable = member.items.findLastIndex(item=>referenceForBoardItem(item)?.kind!=='emblem' && !held.has(item));
      if(member.items.length>=3 && removable<0) continue;
      if(member.items.length>=3) member.items.splice(removable,1);
      member.items.push(id);
    }
    held.add(id);used.push(record);assignments.push({record,unit:member.unit,basis:best?.basis,note:best?.note});
  }
  for(const record of selected.filter(record=>record.kind==='augment' && record.matches?.has(comp.id))) used.push(record);
  const emblems=selected.filter(record=>record.kind==='emblem').slice(0,3);
  for(const record of emblems) {
    const trait=traitForEmblem(record);if(!trait) continue;
    const already=roster.find(row=>row.items.some(item=>editorTraitForItem(item)===trait));
    if(already){used.push(record);assignments.push({record,unit:already.unit});continue;}
    const before=fitProfile(comp,roster),baseActive=before.report.find(row=>row.id===trait)?.active || 0;
    let best;
    for(let index=0;index<roster.length;index++) {
      const row=roster[index];if(units[row.unit].traits.includes(trait))continue;
      const replace=row.items.findLastIndex(item=>referenceForBoardItem(item)?.kind!=='emblem' && !held.has(item));
      if(row.items.length>=3 && replace<0)continue;
      const next=roster.map(row=>({...row,items:[...row.items]}));
      if(next[index].items.length>=3)next[index].items.splice(replace,1);
      next[index].items.push(boardItem(record.id));
      const profile=fitProfile(comp,next),after=profile.report.find(row=>row.id===trait)?.active || 0;
      const gain=profile.combat-before.combat;
      if(after<=baseActive || gain<2)continue;
      if(!best || gain>best.gain)best={next,gain,unit:row.unit};
    }
    if(best){roster.splice(0,roster.length,...best.next);used.push(record);assignments.push({record,unit:best.unit});}
  }
  return {roster,used,assignments,profile:fitProfile(comp,roster)};
}

function fitRequired(comp,selected) {
  if(comp.requiredAugment && !selected.some(record=>record.kind==='augment' && (record.name===comp.requiredAugment || normalize(comp.requirement||'').includes(normalize(record.vi)))))return false;
  const requiredEmblems=[...new Set(compLevelSourceBoard(comp).flatMap(row=>row.items.map(editorTraitForItem).filter(Boolean)))];
  if(requiredEmblems.some(trait=>!selected.some(record=>record.kind==='emblem' && traitForEmblem(record)===trait)))return false;
  if(/cần.*(?:tạo tác|rìu đại mãng xà|silvermere|bình minh)/i.test(comp.requirement||'')) {
    if(!selected.some(record=>record.kind==='artifact' && record.matches?.has(comp.id)))return false;
  }
  return true;
}

function fitScore(comp,applied,selected) {
  const {profile,roster,used}=applied;
  const level=boardSize(roster.map(row=>makeState(row.unit)));
  const roll=/reroll/.test(comp.pace);
  const rollTargets=compStars(comp).filter(row=>row.priority==='main' && row.star===3 && roster.some(member=>member.unit===row.id));
  const optionalTargets=compStars(comp).filter(row=>row.priority==='optional' && row.star===3 && units[row.id].cost<=3 && roster.some(member=>member.unit===row.id));
  const own=roster.filter(row=>fitDraft.units.includes(row.unit));
  const ownedScore=own.reduce((sum,row)=>sum+Math.min(9,fitCopies(row.unit))*(comp.carries.includes(row.unit)?3:1),0);
  const natural=roster.filter(row=>fitDraft.collab.includes(row.unit));
  const rewards=natural.reduce((sum,row)=>sum+(fitDraft.stage<=3 && units[row.unit].cost<=2?3:fitDraft.stage===4 && units[row.unit].cost===3?4:fitDraft.stage>=5 && units[row.unit].cost===4 && fitCopies(row.unit)<5?2:0),0);
  let score=(6-(grades[comp.tier]??4))*5 + profile.combat*.2 + used.filter(record=>record.kind!=='emblem').length*15 +
    used.filter(record=>record.kind==='emblem').length*4 + ownedScore + (profile.collab>=3?Math.min(8,rewards)+5:0);
  const late=fitDraft.stage>=4;
  if(roll){const copies=rollTargets.reduce((max,row)=>Math.max(max,fitCopies(row.id)),0);score+=copies>=6?18:copies>=3?8:0;
    if(late && copies<3)score-=20;if(fitDraft.level>=8 && copies<6)score-=15;
    if(rollTargets.some(row=>fitCopies(row.id)>=9))score+=10;
  }
  if(level>=9 && fitDraft.hp<40 && fitDraft.gold<40)score-=28;
  if(level===10)score-=fitDraft.hp>=60 && fitDraft.gold>=50 && fitDraft.inspirations>=20?0:45;
  if(profile.tankCount<2)score-=30;
  return {...applied,comp,score,level,rollTargets,optionalTargets,natural,roll};
}

function fitAdapt(row,selected) {
  const original=row;
  const wantedTraits=new Set(selected.filter(record=>record.kind==='emblem').map(traitForEmblem).filter(Boolean));
  const protectedIds=new Set([...row.comp.carries,...fitDraft.keep,...row.roster.filter(member=>fitCopies(member.unit)>=9).map(member=>member.unit)]);
  const candidates=unitList.filter(id=>!row.roster.some(member=>member.unit===id) && units[id].cost<=5 &&
    (units[id].unlock?.level||0)<=row.level && !['Sona','Smeech','Janna','Rakan','Baron Nashor'].includes(units[id].name) &&
    (fitDraft.collab.includes(id) || fitDraft.units.includes(id) || units[id].traits.some(trait=>wantedTraits.has(trait))))
    .sort((a,b)=>Number(fitDraft.collab.includes(b))-Number(fitDraft.collab.includes(a)) || units[b].cost-units[a].cost).slice(0,7);
  for(let step=0;step<2;step++) {
    let best=row;
    for(let index=0;index<row.roster.length;index++) {
      const member=row.roster[index];
      if(protectedIds.has(member.unit) || member.items.length || fitRoles(member.unit).tank && row.profile.tankCount<=2)continue;
      for(const id of candidates) {
        if(row.roster.some(member=>member.unit===id) || (id==='da_akalikda19' && row.roster.some(member=>member.unit==='da_akali_truedamage19')) ||
          (id==='da_akali_truedamage19' && row.roster.some(member=>member.unit==='da_akalikda19')))continue;
        const next=row.roster.map(member=>({...member,items:[...member.items]}));
        next[index]={unit:id,position:member.position,star:units[id].cost>=5?1:2,items:[]};
        const applied=fitApplyInventory(row.comp,next,selected);
        const option=fitScore(row.comp,applied,selected);
        if(option.profile.tankCount<2 || option.profile.combat<original.profile.combat*.9)continue;
        if(option.score>best.score+1)best=option;
      }
    }
    if(best===row)break;
    row=best;
  }
  row.removed=previewLineupDifference(original.roster.map(member=>member.unit),row.roster.map(member=>member.unit));
  row.added=previewLineupDifference(row.roster.map(member=>member.unit),original.roster.map(member=>member.unit));
  if(row.added.length)row.roster=compLevelPosition(row.roster,original.roster);
  return row;
}

function fitEarlyCollab(row,current,selected) {
  if(!current || fitDraft.collab.length<3 || fitDraft.level>8)return null;
  const level=fitDraft.level;
  const core=current.core;
  if(!core.carry || !core.tank)return null;
  const opts={...teamDefaults('collab'),level,jazz:0,target:0,unlock:'practical',tankMin:level<6?1:2,damageMin:level<6?1:2,
    max3:level<=4?1:level===5?2:level===6?4:10,max4:level<=6?0:level===7?2:4,max5:level<8?0:1};
  const settings=teamSolverInput(opts,{mode:'collab',picks:{carry:[core.carry],required:[core.tank],current:fitDraft.units,banned:[],collab:fitDraft.collab},emblems:[]});
  try {
    const board=solveTeam(settings,{limit:1,searchWidth:42}).find(board=>!board.missing);
    if(!board)return null;
    const earlyComp={...row.comp,carries:[core.carry,core.tank]};
    const roster=compLevelPosition(compLevelEquip(row.comp,board.units.map(unit=>({unit,star:units[unit].cost>=4?1:2,items:[]})),core,level,compLevelSourceBoard(row.comp)),current.roster);
    const applied=fitApplyInventory(earlyComp,roster,selected);
    const standard=fitApplyInventory(earlyComp,current.roster,selected);
    if(applied.profile.collab<3 || applied.profile.combat<standard.profile.combat*.9)return null;
    return applied;
  } catch(error) { if(!(error instanceof TeamRequirementsError))throw error;return null; }
}

function fitRankComps(selected) {
  const owns=new Set(fitDraft.units);
  const legal=comp=>{
    if(!fitRequired(comp,selected))return false;
    if(fitDraft.pace==='reroll' && !/reroll/.test(comp.pace) || fitDraft.pace==='levels' && /reroll/.test(comp.pace))return false;
    const level=boardSize(comp.roster.map(row=>makeState(row.unit)));
    if(level>9 && (!fitDraft.allow10 || fitDraft.hp<45 || fitDraft.gold<40))return false;
    if(fitDraft.keep.some(id=>!comp.roster.some(row=>row.unit===id)))return false;
    return !comp.roster.some(row=>["Sona","Smeech","Janna","Rakan","Baron Nashor"].includes(units[row.unit].name) && !owns.has(row.unit) &&
      !(units[row.unit].name==='Sona' && fitDraft.allow10 && fitDraft.inspirations>=20 && fitDraft.hp>=60 && fitDraft.gold>=50));
  };
  const shortlist=catalogue.filter(legal).map(comp=>({comp,quick:(6-(grades[comp.tier]??4))*2 +
    selected.filter(record=>record.matches?.has(comp.id)).length*10 + comp.roster.reduce((n,row)=>n+(owns.has(row.unit)?Math.min(9,fitCopies(row.unit)):0),0)}))
    .sort((a,b)=>b.quick-a.quick).slice(0,30);
  const rows=shortlist.map(({comp})=>fitScore(comp,fitApplyInventory(comp,compLevelSourceBoard(comp),selected),selected)).sort((a,b)=>b.score-a.score);
  const adapted=rows.map((row,index)=>index<8 && (fitDraft.collab.length || selected.some(record=>record.kind==='emblem'))?fitAdapt(row,selected):row)
    .filter(row=>!ui.flexAll || row.used.length===selected.length).sort((a,b)=>b.score-a.score);
  return uniqueCompRows(adapted,row=>row.comp).slice(0,12);
}

function fitRollAdvice(row) {
  const targets=row.rollTargets.filter(target=>fitCopies(target.id)<9);
  if(!row.roll || !targets.length)return row.roll?'Đã có mốc 3★ của chủ lực: ngừng roll, mua cấp để thêm quân chất lượng.':
    'Chủ lực 4–5 vàng hướng tới 2★. Không lên kế hoạch 3★ cho tướng 4–5 vàng chỉ dựa vào quà Collab.';
  const cost=Math.min(...targets.map(target=>units[target.id].cost));
  const level=cost===1?5:cost===2?6:7;
  const near=targets.filter(target=>fitCopies(target.id)>=6).map(target=>unitLabel(target.id));
  const mixed=targets.some(target=>units[target.id].cost===2) && targets.some(target=>units[target.id].cost===3);
  return (mixed?'Ổn định nhóm 2 vàng ở cấp 6, rồi lên 7 tìm nhóm 3 vàng. Mục tiêu: ':'Roll ở cấp '+level+' cho ')+targets.map(target=>unitLabel(target.id)+' 3★').join(', ')+'. '+
    (near.length?'Đang gần đủ '+near.join(', ')+': có thể hoàn tất trước khi lên cấp. ': '')+
    (row.optionalTargets.length?'Có thể thêm '+row.optionalTargets.map(target=>unitLabel(target.id)+' 3★').join(', ')+' nếu ra nhiều; không ép đuổi tất cả. ':'')+
    (fitDraft.hp<=35?'Máu thấp: ưu tiên nâng bàn ngay, không cố giữ 50 vàng.':'Dùng lợi tức khi bàn đã ổn định; còn ít bản sao và bị tranh thì giữ hướng xoay.');
}

function fitCollabAdvice(row) {
  if(!fitDraft.collab.length)return 'Không cần thông tin Collab để chơi hướng này.';
  const names=row.natural.map(member=>unitLabel(member.unit));
  const matching=row.rollTargets.filter(target=>fitDraft.collab.includes(target.id));
  const parts=[row.profile.collab>=3?'Bàn này tự bật Collab '+row.profile.collab+'.':'Bàn cuối không cần cố giữ Collab.'];
  if(matching.length)parts.push('Collab có '+matching.map(target=>unitLabel(target.id)).join(', ')+' trùng mục tiêu 3★; dùng quà để giảm số lần phải roll.');
  if(fitDraft.stage<=3)parts.push('Quà đầu trận thiên về 1–2 vàng; cân nhắc 3 Collab nếu vẫn có người giữ đồ và hàng trước.');
  else if(fitDraft.stage===4)parts.push('Giai đoạn 4 có 35% gói 3 vàng và 1% gói 3+1 vàng. Đừng giữ ba quân yếu chỉ để chờ quà.');
  else parts.push('Giai đoạn 5+: 28% gói một tướng 4 vàng. Quân 4–5 vàng đã có từ 5 bản sao bị loại khỏi quà; không dùng Collab để hứa hẹn 4 vàng 3★.');
  if(names.length)parts.push('Quân Collab sẵn trong khung: '+names.join(', ')+'.');
  return parts.join(' ');
}

function fitResultCard(row,index) {
  const {comp,profile}=row;
  const type=profile.melee>=4?'Cận chiến / áp sát':profile.ad>profile.ap*1.4?'Sát thương vật lý':profile.ap>profile.ad*1.4?'Sát thương phép':'Sát thương hỗn hợp';
  const scoreLabel=index===0?'Hướng ưu tiên':row.roll?'Phương án reroll':'Phương án lên cấp';
  const gauge=(name,value,tone)=>'<span class="fit-gauge" data-tone="'+tone+'"><b>'+name+'</b><meter min="0" max="5" value="'+Math.min(5,Math.max(0,value))+'"></meter></span>';
  return '<article class="fit-result"><button type="button" class="fit-result-open" data-fit-result="'+index+'" aria-expanded="false">'+
    '<span class="fit-result-avatar">'+portrait(profile.main,50)+'</span><span><small>'+scoreLabel+'</small><b>'+esc(comp.title)+'</b><span>'+esc(playbook.paces[comp.pace])+' · '+type+' · Đích cấp '+row.level+'</span></span><span class="fit-base-tier">Tier gốc '+comp.tier+'</span><span aria-hidden="true">⌄</span></button>'+
    '<div class="fit-summary-roster">'+row.roster.map(member=>tierPreviewUnit(member.unit,{items:member.items.map(referenceForBoardItem).filter(Boolean),goal:member.star>1?{star:member.star}:undefined})).join('')+'</div>'+
    '<div class="fit-gauges" aria-label="Đánh giá gợi ý, thang 5; không phải xác suất thắng">'+gauge('Hàng trước',profile.tankPower/25,'tank')+gauge('Chủ lực',profile.corePower/22,'carry')+gauge('Hợp đồ / lõi',row.used.length/Math.max(1,fitSelected().length)*5,'items')+gauge('Khung sẵn có',row.roster.filter(member=>fitDraft.units.includes(member.unit)).length/row.roster.length*5,'owned')+'</div>'+
    '<p class="fit-card-reason">'+esc(row.used.length?'Dùng được '+row.used.length+'/'+fitSelected().length+' lựa chọn đang có. '+fitRollAdvice(row):fitRollAdvice(row))+'</p><div class="fit-result-detail" id="fit-detail-'+index+'" hidden></div></article>';
}

function renderFitResults(selected=fitSelected()) {
  const epoch=++fitEpoch;
  const target=$('#flex-results');if(!target)return;
  target.innerHTML='<p class="fit-loading" role="status">Đang so sánh hướng chơi và điều kiện…</p>';
  setTimeout(()=>{
    if(epoch!==fitEpoch || !target.isConnected)return;
    if(selected.filter(record=>record.kind==='emblem').length>3){target.innerHTML='<p class="empty">Chọn tối đa 3 Ấn đang có để so sánh. Có thể bỏ bớt ở cột Đã chọn.</p>';return;}
    fitResults=fitRankComps(selected);
    $('#flex-count').textContent=fitResults.length+' hướng phù hợp để cân nhắc · Đánh giá biên soạn, không phải tỷ lệ thắng';
    target.innerHTML=fitResults.length?fitResults.map(fitResultCard).join(''):'<p class="empty">Chưa có khung đủ điều kiện. Thử bỏ “Giữ”, nới hướng chơi hoặc bổ sung lõi/Ấn bắt buộc. Không cần ép dùng cả ba Ấn.</p>';
  },0);
}

function fitResultDetail(row,index) {
  const selected=fitSelected();
  const unused=selected.filter(record=>!row.used.includes(record));
  const current=compLevelPlans(row.comp).find(plan=>plan.level===fitDraft.level);
  const before=current && fitApplyInventory(row.comp,current.roster,selected);
  const temporary=fitEarlyCollab(row,current,selected);
  const threats=[];
  if(row.profile.tankCount<3)threats.push('Hàng trước mỏng khi tank chưa 2★; ưu tiên đồ tank trước carry phụ.');
  if(row.profile.ad>row.profile.ap*2)threats.push('Thiên vật lý: cần nguồn giảm giáp và thời gian đánh.');
  if(row.profile.ap>row.profile.ad*2)threats.push('Thiên phép: cần nguồn giảm kháng phép và hồi năng lượng.');
  if(row.roll && !row.rollTargets.some(target=>fitCopies(target.id)>=6))threats.push('Chưa gần đủ bản sao; kiểm tra người tranh trước khi roll sâu.');
  if(row.level>=9)threats.push('Cần ngân sách lên cấp và roll; máu thấp phải ổn định ở cấp hiện tại trước.');
  const scenarios=[row.rollTargets.length?'Nếu '+row.rollTargets.map(target=>unitLabel(target.id)).join('/')+' ra nhiều: chốt hướng reroll; đủ mốc 3★ mới mua cấp.':
    'Nếu '+unitLabel(row.profile.main)+' ra sớm: chỉ chuyển đồ khi có người thay đủ mạnh và vẫn giữ hàng trước.',
    'Nếu thiếu chủ lực hoặc bị tranh: giữ người cầm đồ hiện tại, xem hướng thứ hai có cùng kiểu trang bị.',
    fitDraft.hp>=60 && fitDraft.gold>=50?'Nếu giữ được chuỗi thắng và nhiều vàng: nâng cấp sau khi carry/tank đã 2★; cấp 10 là tùy thế trận.':'Nếu mất máu nhanh: ưu tiên roll nâng carry/tank 2★, không cố mua cấp cao.'];
  const alternatives=fitResults.filter(other=>other!==row && Math.sign(other.profile.ad-other.profile.ap)===Math.sign(row.profile.ad-row.profile.ap)).slice(0,2);
  const unlocks=[...new Set(row.roster.map(member=>member.unit))].filter(id=>units[id].unlock && !fitDraft.units.includes(id));
  return '<div class="fit-detail-columns"><section><h4>Ai cầm đồ đang có?</h4><div class="fit-item-assignments">'+row.assignments.map(({record,unit,note})=>
    '<span'+(note?sheetHintAttributes('Vì sao '+unitLabel(unit)+' cầm món này?',note):'')+'>'+tierPreviewItem(record,30)+'<span aria-hidden="true">→</span>'+swapPiece(unit)+'</span>').join('')+'</div>'+
    (unused.length?'<p>Để dành / không cần dùng: '+unused.map(record=>tierPreviewItem(record,27)).join(' ')+'</p>':'')+
    '<h4>Khi nào roll, khi nào lên cấp?</h4><p>'+esc(fitRollAdvice(row))+'</p><h4>Điểm mạnh</h4><p>'+esc('Giữ '+unitLabel(row.profile.main)+' làm chủ lực; '+row.profile.tankCount+' quân chống chịu và '+row.profile.coreSynergies+' hệ chiến đấu trên chủ lực. '+row.comp.signal)+'</p>'+
    '<h4>Điểm cần bù</h4><ul>'+threats.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ul></section><section><h4>Collab: giữ hay bỏ?</h4><p>'+esc(fitCollabAdvice(row))+'</p>'+
    '<p><a href="#tra-cuu/phan-thuong/collab">Quà theo giai đoạn ↗</a> · <a href="https://lolchess.gg/rewards/set19/collab?hl=en" target="_blank" rel="noopener">Đối chiếu cơ chế ↗</a></p>'+
    '<h4>Các nhánh quyết định</h4><ol>'+scenarios.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ol>'+
    (alternatives.length?'<h4>Hướng xoay cùng kiểu sát thương</h4><ul>'+alternatives.map(other=>'<li><a href="'+compDetailHash(other.comp)+'">'+esc(other.comp.title)+' ↗</a> · '+esc(playbook.paces[other.comp.pace])+', dùng '+other.used.length+' lựa chọn hiện có.</li>').join('')+'</ul>':'')+'</section></div>'+
    (unlocks.length?'<details class="fit-current-board"><summary>Cần mở khóa ('+unlocks.length+')</summary>'+unlocks.map(id=>'<p><b>'+esc(unitLabel(id))+'</b> · '+esc(unlockText(id))+'</p>').join('')+'</details>':'')+
    (row.added?.length?'<div class="fit-adapted"><b>Flex trong cùng bài</b><span>Rút '+esc(row.removed.map(unitLabel).join(', '))+' → Thêm '+esc(row.added.map(unitLabel).join(', '))+'</span></div>':'')+
    '<details open class="fit-final-board"><summary>Bàn đích cấp '+row.level+'</summary><div class="comp-tactics">'+boardMarkup(row.roster,[],{})+'</div>'+teamPlannerButton(row.roster.map(member=>member.unit))+'</details>'+
    (before?'<details class="fit-current-board"><summary>Khung giữ máu cấp '+fitDraft.level+'</summary><div class="comp-tactics">'+boardMarkup(before.roster,[],{})+'</div>'+teamPlannerButton(before.roster.map(member=>member.unit))+'</details>':'')+
    (temporary?'<details class="fit-current-board"><summary>Phương án Collab tạm ở cấp '+fitDraft.level+'</summary><p>Giữ người cầm đồ và tank của bàn giữ máu. So sánh với bàn thường; nếu Collab chưa nâng sao hoặc đang thua nặng, dùng bàn thường.</p><div class="comp-tactics">'+
      boardMarkup(temporary.roster,[],{})+'</div>'+teamPlannerButton(temporary.roster.map(member=>member.unit))+'<p>Để về bàn đích: rút '+
      esc(previewLineupDifference(temporary.roster.map(member=>member.unit),row.roster.map(member=>member.unit)).map(unitLabel).join(', ')||'không cần rút')+
      '; thêm '+esc(previewLineupDifference(row.roster.map(member=>member.unit),temporary.roster.map(member=>member.unit)).map(unitLabel).join(', ')||'không cần thêm')+'. Không giữ Collab bằng cách bỏ chủ lực đã lên sao.</p></details>':
      fitDraft.collab.length>=3?'<p>Chưa tìm được khung Collab tạm đủ tốt mà vẫn giữ người cầm đồ và chống chịu. Ưu tiên bàn giữ máu thường.</p>':'')+
    '<p class="fit-provenance">Bàn và tier gốc: <a href="'+compDetailHash(row.comp)+'">'+esc(row.comp.title)+' ↗</a>. Phân bổ đồ/Ấn và đánh giá theo đầu vào là gợi ý của công cụ. ' +
    (row.comp.recentStats && matchesCompRoster(row.roster,row.comp.recentStats.units)?'Mẫu thống kê khớp bàn gốc: hạng TB '+viMetric.format(row.comp.recentStats.place)+', Top 4 '+viCount.format(row.comp.recentStats.top4)+'%.':'Chưa có thống kê trận cho bộ đồ/Ấn đã điều chỉnh.')+'</p>';
}

function fitRefresh() {
  $('#fit-owned').innerHTML=fitOwnedMarkup();
  $('#fit-unit-pool').innerHTML=fitPoolMarkup();
  renderFlexResults();
}

document.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button)return;
  const data=button.dataset;
  if(data.fitPool){fitDraft.pool=data.fitPool;document.querySelectorAll('[data-fit-pool]').forEach(control=>control.setAttribute('aria-pressed',String(control===button)));$('#fit-unit-pool').innerHTML=fitPoolMarkup();}
  if(data.fitCost!==undefined){fitDraft.cost=Number(data.fitCost);document.querySelectorAll('[data-fit-cost]').forEach(control=>control.setAttribute('aria-pressed',String(control===button)));$('#fit-unit-pool').innerHTML=fitPoolMarkup();}
  if(data.fitUnit){const rows=fitDraft[fitDraft.pool];const index=rows.indexOf(data.fitUnit);if(index<0)rows.push(data.fitUnit);else rows.splice(index,1);fitRefresh();}
  if(data.fitRemove){fitDraft[data.fitRemove]=fitDraft[data.fitRemove].filter(id=>id!==data.unit);fitDraft.keep=fitDraft.keep.filter(id=>fitDraft.units.includes(id));fitRefresh();}
  if(data.fitReset!==undefined){Object.assign(fitDraft,{level:6,stage:3,hp:70,gold:40,pace:'any',allow10:true,inspirations:0,units:[],collab:[],copies:{},keep:[],query:'',cost:0});renderFlex();}
  if(data.fitShow!==undefined)document.querySelector('.route-shortlist')?.scrollIntoView({behavior:'smooth',block:'start'});
  if(data.fitResult!==undefined){const detail=$('#fit-detail-'+data.fitResult);const open=detail.hidden;detail.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open)detail.innerHTML=fitResultDetail(fitResults[Number(data.fitResult)],Number(data.fitResult));}
});

document.addEventListener('input',event=>{
  if(event.target.id==='fit-unit-query'){fitDraft.query=event.target.value;$('#fit-unit-pool').innerHTML=fitPoolMarkup();}
});
document.addEventListener('change',event=>{
  const control=event.target;
  if(control.dataset.fitField){const key=control.dataset.fitField;fitDraft[key]=control.type==='checkbox'?control.checked:control.tagName==='SELECT'&&key==='pace'?control.value:
    Math.max(Number(control.min)||0,Math.min(Number(control.max)||200,Number(control.value)||0));renderFlexResults();}
  if(control.dataset.fitCopies){fitDraft.copies[control.dataset.fitCopies]=Math.max(1,Math.min(27,Number(control.value)||1));renderFlexResults();}
  if(control.dataset.fitKeep){const id=control.dataset.fitKeep;fitDraft.keep=control.checked?[...new Set([...fitDraft.keep,id])]:fitDraft.keep.filter(unit=>unit!==id);renderFlexResults();}
});
