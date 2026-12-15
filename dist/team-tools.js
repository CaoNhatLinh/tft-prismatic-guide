"use strict";

const teamModes = {
  smeech:["Mở Smeech","Cấp 9 trở lên · Bày 9 hệ thường cùng lúc."],
  rank:["Thứ Hạng Tộc Hệ","Chọn số hệ cần kích để đạt mốc lõi."],
  jazz:["Jazz","Giữ Jazz hoạt động và ghép thêm các hệ có ích cho bàn."],
  collab:["Collab","Chọn nhóm Collab của trận, so sánh các bàn và xem nên thêm hoặc rút tướng ở từng cấp."]
};
const teamPickLabels = { carry:"Chủ lực", required:"Bắt buộc có", banned:"Không dùng", collab:"Collab trong trận" };
const teamDraft = {mode:"", picks:{carry:[], required:[], banned:[], collab:[]}, emblems:[], options:{}, boards:[], activeBoard:null, activeLevel:null};
let teamWorker;
let teamRun = 0;

function teamDefaults(mode) {
  return {
    level:mode === "smeech" ? 9 : 8, tankMin:2, damageMin:2, kdaStars:2,
    unlock:"any", target:7, jazz:mode === "jazz" || mode === "collab" ? 2 : 0, collabTarget:3,
    forceTrait:"", forceLevel:0, crown:false, shield:false, damageType:"any", resultCount:8,
    min3:0, min4:0, min5:0, max3:10, max4:mode === "collab" ? 5 : 10, max5:mode === "collab" ? 1 : 10
  };
}

const teamSearchAliases = new Map(Object.entries({
  "tf":"Twisted Fate", "mf":"Miss Fortune", "mundo":"Dr. Mundo", "wukong":"Ngộ Không",
  "ngo khong":"Ngộ Không", "yas":"Yasuo", "renata":"Renata Glasc"
}));
const teamSearchKey = value => normalize(value).replace(/[^a-z0-9]/g,"");
const teamCollabPool = new Set(window.TFT_COLLAB_POOL.units);

function teamPickAllowed(key,id) {
  return Boolean(units[id]) && (key !== "collab" || teamCollabPool.has(id));
}

function teamSearchUnit(text) {
  const name = text.trim();
  if (!name) return;
  const key = teamSearchKey(name);
  return unitId(name) || unitId(teamSearchAliases.get(normalize(name)) || "") ||
    unitList.find(id => teamSearchKey(unitLabel(id)) === key || teamSearchKey(units[id].name) === key);
}

function teamPickedMarkup(key) {
  return teamDraft.picks[key].map(id => '<button type="button" class="team-pill" data-team-remove="' + key + '" data-unit="' + esc(id) +
    '" aria-label="Bỏ ' + esc(unitLabel(id)) + '">' + portrait(id,24) + esc(unitLabel(id)) +
    '<span aria-hidden="true">×</span></button>').join("");
}

function teamPickMarkup(key) {
  const label = teamPickLabels[key];
  return '<fieldset class="team-picker" data-picker="' + key + '"><legend>' + label +
    '</legend><div class="team-picked" data-team-picked="' + key + '">' + teamPickedMarkup(key) +
    '</div><div class="team-search"><input class="field" type="search" role="combobox" aria-autocomplete="list" ' +
    'aria-expanded="false" aria-controls="team-suggestions-' + key + '" autocomplete="off" data-team-unit="' + key +
    '" aria-label="Chọn ' + label + '" placeholder="Tên hoặc tên tắt">' +
    '<div class="team-suggestions" role="listbox" id="team-suggestions-' + key + '" aria-label="' + label + '" hidden></div></div></fieldset>';
}

function teamInteger(name,label,min,max) {
  return '<label class="team-number"><span>' + label + '</span><input class="field" type="number" name="' + name +
    '" min="' + min + '" max="' + max + '" value="' + teamDraft.options[name] + '"></label>';
}

function teamSelect(name,label,choices) {
  return '<label class="team-number"><span>' + label + '</span><select class="field" name="' + name + '" aria-label="' + esc(label) + '">' +
    choices.map(([value,text]) => option(value,text,String(teamDraft.options[name]))).join("") + '</select></label>';
}

function teamEmblemsMarkup() {
  return [...referenceById.values()].filter(record => record.kind === "emblem" && traitForEmblem(record)).map(record => {
    const id = traitForEmblem(record);
    const label = displayOption("emblem",record.name);
    return '<button type="button" class="team-emblem" data-team-emblem="' + esc(id) + '" aria-pressed="' +
      teamDraft.emblems.includes(id) + '" aria-label="' + esc(label) + '"' + sheetHintItemAttributes(record) + '>' +
      optionImage(record,35) + '</button>';
  }).join("");
}

function renderTeamBuilderLegacy(mode) {
  mode = Object.hasOwn(teamModes,mode) ? mode : "collab";
  if (mode !== teamDraft.mode) {
    ++teamRun;
    teamWorker?.terminate();
    teamWorker = null;
    teamDraft.mode = mode;
    teamDraft.options = teamDefaults(mode);
    teamDraft.boards = [];
    teamDraft.activeBoard = null;
  }
  const [title,description] = teamModes[mode];
  const collabMode = mode === "collab";
  const jazzLevels = [[2,2],[3,3],[4,4]];
  const prefs = teamDraft.options;
  const forceLevels = traits[prefs.forceTrait]?.levels || [];
  const modeLink = key => '<a href="#ghep-doi/' + key + '"' +
    (key === mode ? ' aria-current="page"' : '') + '><b>' + teamModes[key][0] + '</b>' +
    (key === "rank" || key === "jazz" ? '<small>' + teamModes[key][1] + '</small>' : '') + '</a>';
  const nav = modeLink("collab") + modeLink("smeech") +
    '<details class="team-mode-more"><summary>' +
    (mode === "rank" || mode === "jazz" ? 'Chế độ khác · ' + teamModes[mode][0] : 'Chế độ khác') +
    '</summary><div>' + modeLink("jazz") + modeLink("rank") + '</div></details>';
  const check = (key,label) => '<label class="team-check"><input type="checkbox" name="' + key + '"' +
    (prefs[key] ? ' checked' : '') + '> ' + label + '</label>';
  getView().innerHTML = '<section class="subview utility-route team-builder-route">' +
    seasonHeading("Ghép đội theo tộc hệ",description,unitId(mode === "smeech" ? "Smeech" : "Galio")) +
    '<nav class="team-mode-nav" aria-label="Chế độ ghép đội">' + nav + '</nav>' +
    '<form id="team-builder-form" aria-label="' + title + '" class="team-form">' +
    '<input type="hidden" name="damageType" value="' + prefs.damageType + '"><input type="hidden" name="resultCount" value="' + prefs.resultCount + '">' +
    '<div class="team-picks">' + Object.keys(teamPickLabels).map(teamPickMarkup).join("") + '</div>' +
    '<div class="team-controls"><section class="team-box"><h3>Yêu cầu · ' + esc(title) + '</h3><div class="team-options">' +
    teamSelect("level",collabMode ? "Cấp đích" : "Cấp",Array.from({length:7},(_,i) => i + 4).filter(n => mode !== "smeech" || n >= 9).map(n => [n,n])) +
    teamInteger("tankMin","Đỡ đòn tối thiểu",Number(collabMode),10) + teamInteger("damageMin","Gây sát thương tối thiểu",Number(collabMode),10) +
    (mode === "rank" ? teamSelect("target","Số hệ cần kích",TFT_REWARD_TABLES["trait-ladder"].rows.map(([n]) => [n,n])) : "") +
    (collabMode ? teamSelect("collabTarget","Mốc Collab",[[3,3],[5,5]]) : "") +
    teamSelect("jazz",collabMode ? "Jazz khi xoay" : "Mốc Jazz",collabMode ? jazzLevels : [[0,"Tùy bàn"],...jazzLevels]) +
    teamSelect("kdaStars","Sao mỗi tướng K/DA",[[1,"1★"],[2,"2★"],[3,"3★"]]) +
    teamSelect("unlock","Tướng mở khóa",[["any","Tất cả"],["available","Có sẵn"],["locked","Cần mở"]]) +
    '</div><div class="team-slot-options">' + check("shield","Giáp Chiến Thuật +1 ô") + check("crown","Vương Miện +1 ô") +
    (mode === "smeech" ? smeechGuFengToggle("solver") : "") + '</div></section>' +
    '<div class="team-box team-emblem-box"><h3>Ấn đang cầm <small data-team-emblem-count>' + teamDraft.emblems.length +
    ' / 3</small></h3><div class="team-emblems">' + teamEmblemsMarkup() + '</div>' +
    '<div class="team-options team-force">' + teamSelect("forceTrait","Ép một mốc hệ",[["","Tùy bàn"],...Object.keys(traits)
      .filter(id => !traits[id].tags.includes("unique") && traits[id].levels[0])
      .sort((a,b) => traitName(a).localeCompare(traitName(b),"vi")).map(id => [id,traitName(id)])]) +
    teamSelect("forceLevel","Mốc cần bật",forceLevels.length ? [...new Set(forceLevels)].map(n => [n,n]) : [[0,"Tùy bàn"]]) +
    '</div></div></div><div class="team-advanced"><details class="team-box team-import-panel"><summary>Dán mã Team Planner</summary>' +
    '<div class="team-import"><label><span>Mã Team Planner</span><input class="field" name="plannerCode" autocomplete="off" ' +
    'placeholder="02…TFTSet19"></label><button type="button" class="btn" data-team-import>Dùng mã</button></div>' +
    '</details><details class="team-box team-prices"><summary>Giới hạn tướng theo giá</summary><div class="team-options">' +
    [[3,"3 vàng"],[4,"4 vàng"],[5,"5 vàng trở lên"]].map(([n,text]) => '<div class="team-price"><b>' + text + '</b>' +
      teamInteger("min" + n,"Ít nhất",0,10) + teamInteger("max" + n,"Nhiều nhất",0,10) + '</div>').join("") +
    '</div></details></div><div class="team-submit"><button type="button" class="btn" data-team-reset>Đặt lại</button>' +
    '<button type="submit" class="btn primary">Ghép đội</button><p id="team-status" role="status"></p>' +
    (mode === "rank" ? '<a class="text-link" href="#tra-cuu/phan-thuong/trait-ladder">Xem quà theo mốc ↗</a>' : '') +
    '</div></form>' +
    '<section id="team-results" aria-label="Phương án ghép đội"></section></section>';
  if (mode === "smeech" && teamDraft.solved?.allowGuFeng !== smeechAllowGuFeng) teamDraft.boards = [];
  if (teamDraft.boards.length) showTeamResults(teamDraft.boards,teamDraft.solved);
}

function teamInput(form) {
  const values = new FormData(form);
  const opts = teamDraft.options;
  for (const name of Object.keys(opts)) {
    if (typeof opts[name] === "boolean") opts[name] = values.has(name);
    else if (typeof opts[name] === "number") opts[name] = Number(values.get(name));
    else opts[name] = values.get(name);
  }
  return opts;
}

function teamMessage(message) {
  const status = $("#team-status");
  if (status) status.textContent = message;
}

function closeTeamSuggestions(input) {
  const list = document.getElementById(input.getAttribute("aria-controls"));
  if (list) list.hidden = true;
  input.setAttribute("aria-expanded","false");
  input.removeAttribute("aria-activedescendant");
}

function showTeamSuggestions(input) {
  const list = document.getElementById(input.getAttribute("aria-controls"));
  const picker = input.dataset.teamUnit;
  const group = teamDraft.picks[picker];
  const query = input.value.split(/[,\n]/).at(-1).trim();
  const exact = teamSearchUnit(query);
  const key = teamSearchKey(query);
  const filterGuFeng = teamDraft.mode === "smeech" && !smeechAllowGuFeng && picker !== "banned";
  const options = unitList.filter(id => teamPickAllowed(picker,id) && !group.includes(id) && (!filterGuFeng || !isSmeechGuFengUnit(id))).map(id => {
    const label = teamSearchKey(unitLabel(id));
    const name = teamSearchKey(units[id].name);
    const score = id === exact ? 3 : label.startsWith(key) || name.startsWith(key) ? 2 :
      label.includes(key) || name.includes(key) ? 1 : 0;
    return {id,score};
  }).filter(entry => entry.score > 0).sort((a,b) => b.score - a.score || unitLabel(a.id).localeCompare(unitLabel(b.id),"vi"));
  list.innerHTML = options.map(({id},index) => '<div class="team-suggestion" role="option" aria-selected="false" id="' +
    list.id + '-' + index + '" data-team-choice="' + esc(id) + '">' + portrait(id,30) + '<b>' + esc(unitLabel(id)) +
    '</b><small>' + units[id].cost + ' vàng</small></div>').join("") ||
    '<div class="team-search-empty" role="presentation">Không tìm thấy tướng.</div>';
  list.scrollTop = 0;
  list.hidden = false;
  input.setAttribute("aria-expanded","true");
  input.removeAttribute("aria-activedescendant");
}

function addTeamPicks(input,selected) {
  const value = input.value.trim();
  if (!value && !selected) return true;
  const parts = value.split(/[,\n]+/);
  if (selected) parts.pop();
  const ids = parts.filter(text => text.trim()).map(teamSearchUnit);
  if (selected) ids.push(selected);
  if (ids.some(id => !id)) {
    teamMessage("Chọn tướng trong danh sách hoặc ngăn cách các tên bằng dấu phẩy.");
    return false;
  }
  const key = input.dataset.teamUnit;
  const excluded = ids.filter(id => !teamPickAllowed(key,id));
  if (excluded.length) {
    teamMessage(excluded.map(unitLabel).join(", ") + " không thuộc nhóm Collab ngẫu nhiên. Sona luôn có Collab sau khi mở khóa, không cần chọn trong nhóm này.");
    return false;
  }
  const next = [...new Set([...teamDraft.picks[key],...ids])];
  const changed = next.length !== teamDraft.picks[key].length;
  teamDraft.picks[key] = next;
  input.value = "";
  input.closest(".team-picker").querySelector(".team-picked").innerHTML = teamPickedMarkup(key);
  closeTeamSuggestions(input);
  teamMessage("");
  updateTeamPoolSummary();
  if (changed) invalidateTeamResults();
  return true;
}

function teamSolverInput(opts) {
  const collabMode = teamDraft.mode === "collab";
  const meta = new Map();
  for (const comp of catalogue) {
    const tier = 3 - grades[comp.tier];
    if (tier <= 0 || comp.requirement) continue;
    for (const member of comp.roster) {
      if (comp.carries.includes(member.unit) || member.items.length >= 2 && tankPool.has(member.unit)) {
        meta.set(member.unit,Math.max(tier,meta.get(member.unit) || 0));
      }
    }
  }
  const traitsList = Object.entries(traits).filter(([,trait]) => trait.levels[0])
    .map(([id,trait]) => ({id,levels:[...new Set(trait.levels)].sort((a,b) => a - b),unique:trait.tags.includes("unique")}));
  const legal = new Set(traitsList.map(trait => trait.id));
  const filterGuFeng = teamDraft.mode === "smeech" && !smeechAllowGuFeng;
  const roster = unitList.filter(id => !filterGuFeng || !isSmeechGuFengUnit(id)).map(id => {
    const unit = units[id];
    const role = window.TFT_REFERENCE.roles[id] || "";
    return {id, traits:unit.traits.filter(trait => legal.has(trait)), cost:unit.cost, locked:Boolean(unit.unlock),
      minLevel:unit.unlock?.level || (unit.name === "Rakan" ? 8 : 0), slots:unit.name === "Baron Nashor" ? 2 : 1,
      tank:/tank/i.test(role), damage:/caster|marksman|assassin|fighter/i.test(role),
      damageType:/^Attack/i.test(role) ? "physical" : /^Magic/i.test(role) ? "magic" : "hybrid", metaPower:meta.get(id) || 0};
  });
  return {
    units:roster, traits:traitsList, ...teamDraft.picks, emblems:teamDraft.emblems, mode:teamDraft.mode,
    allowGuFeng:!filterGuFeng,
    level:opts.level, slots:opts.level + Number(opts.crown) + Number(opts.shield), kdaStars:opts.kdaStars,
    tankMin:Math.max(Number(collabMode),opts.tankMin), damageMin:Math.max(Number(collabMode),opts.damageMin), unlock:opts.unlock,
    costs:[[opts.min3,opts.max3],[opts.min4,opts.max4],[opts.min5,opts.max5]],
    target:teamDraft.mode === "smeech" ? 9 : teamDraft.mode === "rank" ? opts.target : 0,
    jazz:teamDraft.mode === "jazz" ? opts.jazz || 2 : opts.jazz, collabTarget:opts.collabTarget, damageType:opts.damageType,resultCount:opts.resultCount,
    force:{trait:opts.forceTrait,level:opts.forceLevel}
  };
}

function runTeamSolver(form) {
  const token = ++teamRun;
  teamWorker?.terminate();
  teamWorker = null;
  teamDraft.boards = [];
  teamDraft.activeBoard = null;
  teamDraft.activeLevel = null;
  teamDraft.resultFilter = "any";
  $("#team-results").innerHTML = "";
  const submit = form.querySelector("[type=submit]");
  submit.disabled = false;
  for (const input of [...form.querySelectorAll("[data-team-unit]")]) if (!addTeamPicks(input)) return;
  const opts = teamInput(form);
  const input = teamSolverInput(opts);
  if (input.mode === "smeech" && !smeechAllowGuFeng && [...input.carry,...input.required].some(isSmeechGuFengUnit)) {
    teamMessage("Bỏ tướng Cổ Phong khỏi nhóm Chủ lực hoặc Bắt buộc có, hoặc bật lại tùy chọn.");
    return;
  }
  if (input.mode === "smeech" && !smeechAllowGuFeng && input.force.trait === traitId("Gu Feng")) {
    teamMessage("Chọn mốc hệ khác hoặc bật lại tùy chọn tướng Cổ Phong.");
    return;
  }
  submit.disabled = true;
  form.setAttribute("aria-busy","true");
  $("#team-results").innerHTML = '<div class="team-results-loading"><span aria-hidden="true"></span><div><b>Đang tìm các hướng chơi…</b><p>So sánh chủ lực, hàng trước và lộ trình giữ máu tới cấp đích.</p></div></div>';
  teamMessage("Đang ghép bàn và lộ trình cấp 4–9…");
  const finish = ({boards = [],pivot,sona,progressions,error}) => {
    if (token !== teamRun || !form.isConnected) return;
    submit.disabled = false;
    form.removeAttribute("aria-busy");
    teamDraft.boards = boards;
    teamDraft.solved = input;
    teamDraft.plan = {pivot,sona,progressions};
    teamMessage(error || (boards[0]?.missing ? "Chưa có bàn đáp ứng mọi yêu cầu. Đây là kết quả gần nhất." :
      boards.length ? boards.length + " hướng đáp ứng yêu cầu." : "Chưa có kết quả phù hợp."));
    if (!boards.length) $("#team-results").innerHTML = '';
    showTeamResults(teamDraft.boards,input);
  };
  if (location.protocol === "file:" || typeof Worker === "undefined") {
    setTimeout(() => {
      try { finish(solveTeamPlan(input)); }
      catch (error) { finish({error:error.message}); }
    },0);
    return;
  }
  const worker = new Worker(document.querySelector('script[src^="team-solver.js"]')?.src || "team-solver.js");
  teamWorker = worker;
  worker.addEventListener("message",event => {
    worker.terminate();
    if (teamWorker === worker) teamWorker = null;
    finish(event.data);
  },{once:true});
  worker.addEventListener("error",() => {
    worker.terminate();
    if (teamWorker === worker) teamWorker = null;
    finish({error:"Không tải được bộ ghép đội. Hãy tải lại trang."});
  },{once:true});
  worker.postMessage(input);
}

function teamSuggestedGear(id,capacity) {
  const recommendations = unitLoadouts.get(id)?.core || [];
  const fallback = strategy.roleBuilds[roleKey(id)].map(referenceItem);
  return [...new Set([...recommendations,...fallback].filter(item => item?.kind === "gear"))]
    .slice(0,capacity).map(item => boardItem(item.id));
}

function teamResultMarkup(result,settings,title,open,notes = "", interim = false) {
  const assigned = new Map(result.units.map(id => [id,result.emblems.filter(entry => entry.unit === id).map(entry => entry.trait)]));
  const planned = result.units.map(id => {
    const emblems = assigned.get(id);
    const band = id === teamSonaId && result.featuredBand;
    const coreUnit = id === result.core?.carry || id === result.core?.tank;
    const star = band ? 1 : units[id].traits.includes(kda) || emblems.includes(kda) ? settings.kdaStars :
      coreUnit && units[id].cost < 5 ? 2 : 1;
    const receivesGear = coreUnit || id === result.core?.secondary && result.level >= 7 || band;
    const extraEmblems = emblems.slice(1).map(trait => referenceItem(traits[trait].name + " Emblem"))
      .filter(Boolean).map(record => boardItem(record.id));
    const stageBudget = result.level <= 5 ? 1 : result.level <= 7 ? 2 : coreUnit ? 3 : 2;
    const gear = receivesGear ? teamSuggestedGear(id,Math.max(0,Math.min(stageBudget,3 - emblems.length))) : [];
    return {...makeState(id,star,emblems[0]),extraEmblems:band ? [...emblems.slice(1),band] : emblems.slice(1),items:[...extraEmblems,...gear]};
  });
  const report = evaluate(planned,settings.collab);
  const labels = report.filter(t => t.active && !t.unique);
  const unlocks = result.units.filter(id => units[id].unlock);
  const level = settings.mode === "collab" ? 'Cấp ' + result.level + ' · ' : '';
  return '<details class="team-result"' + (open ? ' open' : '') + '><summary><b>' + esc(title) + '</b>' +
    '<span>' + level + result.active + ' hệ · ' + result.tank + ' đỡ đòn · ' + result.damage + ' gây sát thương</span>' +
    '<small>' + (result.missing ? 'Còn thiếu yêu cầu' : interim ? 'Bàn chuyển tiếp' : 'Đạt yêu cầu') + '</small></summary>' + notes + '<div class="team-result-body">' +
    '<div class="team-result-board">' + smeechBoardMarkup(planned,"") + '</div><div class="team-result-info">' +
    '<div class="pill-row" aria-label="Tộc hệ đã kích hoạt">' + labels.map(t => traitBadge(t,{progress:t.id === kda})).join("") + '</div>' +
    '<div class="team-result-champions">' + result.units.map(id => '<a href="' + unitRoute(id) + '" class="team-result-unit">' +
      portrait(id,32) + '<span>' + esc(unitLabel(id)) +
      (id === teamSonaId && result.featuredBand ? '<small>Chọn ' + esc(traitName(result.featuredBand)) + '</small>' : '') +
      (assigned.get(id).length ? '<small>Ấn ' + esc(assigned.get(id).map(traitName).join(" · ")) + '</small>' : '') +
      '</span></a>').join("") + '</div>' +
    (unlocks.length ? '<p class="subtle">Cần mở ' + esc(unlocks.map(unitLabel).join(", ")) + '.</p>' : '') +
    teamPlannerButton(result.units) + '</div></div></details>';
}

function teamMoves(before,after) {
  const out = before.units.filter(id => !after.units.includes(id));
  const incoming = after.units.filter(id => !before.units.includes(id));
  if (!out.length && !incoming.length) return '';
  return '<div class="team-moves">' + (out.length ? '<div><b>Rút</b><span class="swap-group">' + out.map(swapPiece).join("") + '</span></div>' : '') +
    (incoming.length ? '<div><b>Thêm</b><span class="swap-group">' + incoming.map(swapPiece).join("") + '</span></div>' : '') + '</div>';
}

function teamFollowup(main,settings,{pivot,sona}) {
  let markup = pivot && pivot !== main ? teamResultMarkup(pivot,settings,"Xoay sang 9 hệ có Jazz",true,teamMoves(main,pivot)) :
    '<p class="team-plan-note">' + (pivot ? 'Bàn chính đã kích đủ 9 hệ và có Jazz.' :
      'Chưa tìm được bàn xoay đủ 9 hệ có Jazz với bộ lọc hiện tại.') + '</p>';
  if (sona) {
    const {board,fromJazz} = sona;
    const source = fromJazz && pivot !== main ? "bàn xoay Jazz" : "bàn Collab chính";
    const notes = '<p class="team-plan-note">Từ ' + source + ' · ' + esc(unlockText(teamSonaId)) +
      ' Sona 1★ chọn <strong>' + esc(traitName(board.featuredBand)) + '</strong>.</p>' + teamMoves(fromJazz ? pivot : main,board);
    markup += teamResultMarkup(board,settings,"Sau khi mở Sona",true,notes);
  }
  return '<details class="team-followup"><summary>Xoay bàn Jazz và Sona</summary>' + markup + '</details>';
}

function showTeamResultDetailLegacy() {
  const detail = $("#team-result-detail");
  const selected = teamDraft.activeBoard;
  const result = teamDraft.boards[selected];
  if (selected === null || !result || !detail) return;
  const settings = teamDraft.solved;
  const steps = teamDraft.plan.progressions?.[selected] || [];
  const current = steps.find(step => step.level === teamDraft.activeLevel);
  const board = current ? current.board : result;
  const title = "Bàn " + (selected + 1);
  detail.hidden = false;
  detail.innerHTML = '<div class="team-step-head"><h3 tabindex="-1">' + title + '</h3>' +
    (steps.length ? '<div class="team-stage-list" aria-label="Bàn theo cấp độ">' +
      steps.map(({level}) => '<button type="button" data-team-stage="' + level + '" aria-pressed="' +
        (current?.level === level) + '">Cấp ' + level + '</button>').join("") +
      (!steps.some(step => step.level === result.level) ? '<button type="button" data-team-stage="0" aria-pressed="' +
        !current + '">Bàn đích · Cấp ' + result.level + '</button>' : "") + '</div>' : '') + '</div>' +
    (current ? '<p class="team-stage-note">' + esc(current.note || "") + '</p>' : '') +
    (current && (current.added?.length || current.removed?.length) ?
      teamMoves({units:current.removed || []},{units:current.added || []}) : '') +
    (board ? teamResultMarkup(board,settings,result.missing && board === result ? "Bàn Collab gần nhất" :
      board.level === result.level ? "Bàn Collab cấp đích" : "Bàn cấp " + board.level,true,"",board.level < result.level) : '') +
    (selected === 0 && !result.missing && (!current || current.level === result.level) ?
      teamFollowup(result,settings,teamDraft.plan) : '');
}

function showTeamResultsLegacy(boards,settings) {
  const section = $("#team-results");
  if (!section || !boards.length) return;
  if (settings.mode !== "collab") {
    section.innerHTML = boards.map((board,i) => teamResultMarkup(board,settings,"Bàn " + (i + 1),i === 0)).join("");
    return;
  }
  const previews = boards.map((board,i) => {
    const core = [...new Set([board.core?.carry,board.core?.tank].filter(Boolean))].map(unitLabel);
    const collab = board.collab >= 5 ? 5 : board.collab >= 3 ? 3 : 0;
    return '<button class="team-preview" type="button" data-team-board="' + i + '" aria-controls="team-result-detail" aria-pressed="' +
      (teamDraft.activeBoard === i) + '"><span class="team-preview-title"><b>Bàn ' + (i + 1) + '</b><small>Cấp ' + board.level +
      (collab ? ' · Collab ' + collab : '') + '</small></span>' +
      (core.length ? '<strong>' + esc(core.join(" · ")) + '</strong>' : '') +
      '<span class="team-preview-roster" aria-label="' + esc(board.units.map(unitLabel).join(", ")) + '">' +
      board.units.map(id => '<span title="' + esc(unitLabel(id)) + '">' + portrait(id,32) + '</span>').join("") + '</span>' +
      '<small>' + (board.missing ? 'Còn thiếu yêu cầu' : board.active + ' hệ · ' + board.tank + ' đỡ đòn') + '</small></button>';
  }).join("");
  section.innerHTML = '<div class="team-gallery-title"><h2>Phương án Collab</h2><span>Chọn một bàn để xem lộ trình và trang bị</span></div>' +
    '<div class="team-gallery">' + previews + '</div><div id="team-result-detail" hidden></div>';
  showTeamResultDetail();
}

document.addEventListener("submit",event => {
  if (event.target.id !== "team-builder-form") return;
  event.preventDefault();
  runTeamSolver(event.target);
});

document.addEventListener("input",event => {
  if (event.target.matches("[data-team-unit]")) showTeamSuggestions(event.target);
});

document.addEventListener("focusin",event => {
  for (const input of document.querySelectorAll('[data-team-unit][aria-expanded="true"]')) {
    if (input !== event.target) closeTeamSuggestions(input);
  }
  if (event.target.matches("[data-team-unit]")) showTeamSuggestions(event.target);
});

document.addEventListener("pointerdown",event => {
  if (event.target.closest("[data-team-choice]")) event.preventDefault();
  if (!event.target.closest(".team-search")) {
    for (const input of document.querySelectorAll('[data-team-unit][aria-expanded="true"]')) closeTeamSuggestions(input);
  }
});

document.addEventListener("keydown",event => {
  const input = event.target;
  if (!input.matches("[data-team-unit]") || event.isComposing) return;
  const list = document.getElementById(input.getAttribute("aria-controls"));
  if (event.key === "Escape" && !list.hidden) {
    event.preventDefault();
    closeTeamSuggestions(input);
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (list.hidden) showTeamSuggestions(input);
    const choices = [...list.querySelectorAll("[data-team-choice]")];
    const index = choices.findIndex(choice => choice.id === input.getAttribute("aria-activedescendant"));
    if (!choices.length) return;
    const next = index < 0 ? (event.key === "ArrowDown" ? 0 : choices.length - 1) :
      (index + (event.key === "ArrowDown" ? 1 : -1) + choices.length) % choices.length;
    choices.forEach((choice,i) => choice.setAttribute("aria-selected",String(i === next)));
    input.setAttribute("aria-activedescendant",choices[next].id);
    choices[next].scrollIntoView({block:"nearest"});
  } else if (event.key === "Enter") {
    event.preventDefault();
    const active = document.getElementById(input.getAttribute("aria-activedescendant"));
    addTeamPicks(input,active?.dataset.teamChoice);
  }
});

document.addEventListener("change",event => {
  const input = event.target;
  if (!(input instanceof HTMLElement) || input.closest("#team-builder-form") === null) return;
  if (input.dataset.smeechGuFeng === "solver") {
    const submit = input.form.querySelector("[type=submit]");
    if (submit.disabled || teamDraft.boards.length) runTeamSolver(input.form);
    return;
  }
  if (input.name === "forceTrait") {
    const options = teamInput(input.form);
    options.forceLevel = traits[options.forceTrait]?.levels[0] || 0;
    renderTeamBuilder(teamDraft.mode);
    $("[name=forceTrait]")?.focus();
  }
});

document.addEventListener("click",event => {
  const suggestion = event.target.closest("[data-team-choice]");
  if (suggestion) {
    const input = suggestion.closest(".team-search").querySelector("[data-team-unit]");
    addTeamPicks(input,suggestion.dataset.teamChoice);
    return;
  }
  const boardChoice = event.target.closest("[data-team-board]");
  const stage = event.target.closest("[data-team-stage]");
  if (boardChoice) {
    teamDraft.activeBoard = Number(boardChoice.dataset.teamBoard);
    teamDraft.activeLevel = teamDraft.boards[teamDraft.activeBoard].level;
    document.querySelectorAll("[data-team-board]").forEach(button => button.setAttribute("aria-pressed",String(button === boardChoice)));
    showTeamResultDetail();
    $("#team-result-detail h3").focus({preventScroll:true});
    $("#team-result-detail").scrollIntoView({block:"nearest"});
    return;
  }
  if (stage) {
    teamDraft.activeLevel = Number(stage.dataset.teamStage);
    showTeamResultDetail();
    $('[data-team-stage="' + teamDraft.activeLevel + '"]')?.focus({preventScroll:true});
    return;
  }
  const button = event.target.closest("#team-builder-form button");
  if (!button) return;
  const d = button.dataset;
  if (d.teamImport !== undefined) {
    try {
      teamDraft.picks.required = decodeTeamPlanner(button.form.elements.plannerCode.value);
      teamInput(button.form);
      renderTeamBuilder(teamDraft.mode);
      teamMessage("Đã đưa " + teamDraft.picks.required.length + " tướng vào nhóm Bắt buộc có.");
    } catch (error) { teamMessage(error.message); }
  }
  if (d.teamRemove) {
    teamDraft.picks[d.teamRemove] = teamDraft.picks[d.teamRemove].filter(id => id !== d.unit);
    button.closest(".team-picker").outerHTML = teamPickMarkup(d.teamRemove);
    $('[data-team-unit="' + d.teamRemove + '"]')?.focus();
  }
  if (d.teamEmblem) {
    const present = teamDraft.emblems.includes(d.teamEmblem);
    if (!present && teamDraft.emblems.length >= 3) {
      teamMessage("Có thể chọn tối đa 3 ấn.");
      return;
    }
    teamDraft.emblems = present ? teamDraft.emblems.filter(id => id !== d.teamEmblem) : [...teamDraft.emblems,d.teamEmblem];
    button.setAttribute("aria-pressed",String(!present));
    $("[data-team-emblem-count]").textContent = teamDraft.emblems.length + " / 3";
    teamMessage("");
  }
  if (d.teamReset !== undefined) {
    ++teamRun;
    teamWorker?.terminate();
    teamDraft.picks = {carry:[],required:[],banned:[],collab:[]};
    teamDraft.emblems = [];
    teamDraft.options = teamDefaults(teamDraft.mode);
    teamDraft.boards = [];
    teamDraft.activeBoard = null;
    renderTeamBuilder(teamDraft.mode);
  }
});

function renderTraitMap() {
  getView().innerHTML = '<section class="subview utility-route trait-map-route">' +
    seasonHeading("Sơ đồ tộc hệ","Tìm tướng nối hai hệ hoặc chọn mốc cần kích.",unitId("Ahri")) +
    '<div class="trait-map-controls"><label><span>Tìm tướng hoặc hệ</span><input type="search" id="trait-map-search" class="field"></label>' +
    '<label><span>Giá tướng</span><select id="trait-map-cost" class="field">' + option("","Mọi giá tướng","") +
    [1,2,3,4,5,7].map(value => option(value,value + " vàng","")).join("") + '</select></label>' +
    '<a class="text-link" href="#ghep-doi/collab">Ghép nhóm Collab của trận ↗</a></div>' +
    '<div class="trait-map-scroll" tabindex="0" aria-label="Sơ đồ tộc hệ cuộn ngang" id="trait-map"></div></section>';
  updateTraitMap();
}

function updateTraitMap() {
  const query = normalize($("#trait-map-search").value.trim());
  const cost = Number($("#trait-map-cost").value);
  const rows = Object.keys(traits).filter(id => traits[id].levels[0] &&
    (traits[id].tags.includes("origin") || traits[id].tags.includes("unique")));
  const columns = Object.keys(traits).filter(id => traits[id].levels[0] && traits[id].tags.includes("class"));
  const matching = unitList.filter(id => {
    const unit = units[id];
    return (!cost || unit.cost === cost) && normalize(unitLabel(id) + " " + unit.traits.map(traitName).join(" ")).includes(query);
  });
  const order = (a,b) => Number(traits[a].tags.includes("unique")) - Number(traits[b].tags.includes("unique")) ||
    traitName(a).localeCompare(traitName(b),"vi");
  rows.sort(order);
  columns.sort(order);
  rows.unshift("");
  columns.unshift("");
  const cells = new Map();
  for (const id of matching) {
    const origins = rows.filter(t => t && units[id].traits.includes(t));
    const roles = columns.filter(t => t && units[id].traits.includes(t));
    for (const origin of origins.length ? origins : [""]) for (const role of roles.length ? roles : [""]) {
      const key = origin + "/" + role;
      if (!cells.has(key)) cells.set(key,[]);
      cells.get(key).push(id);
    }
  }
  const availableRows = rows.filter(origin => columns.some(role => cells.has(origin + "/" + role)));
  const availableColumns = columns.filter(role => availableRows.some(origin => cells.has(origin + "/" + role)) || (!query && !cost));
  const heading = (id,empty) => {
    if (!id) return '<strong>' + empty + '</strong>';
    const trait = traits[id];
    const levels = window.TFT_TRAIT_DETAILS.byId[id]?.levels || [];
    const tiers = trait.tags.includes("unique") ? '<small>Độc nhất</small>' :
      '<div class="matrix-trait-levels" aria-label="Các mốc kích hoạt">' +
      levels.map(({count,tone,quest}) => '<span class="trait-chip matrix-trait-level" data-trait-rank="' + tone + '"' +
        (quest ? ' aria-label="' + traitCounter(id,count) + ', nhiệm vụ Kim Cương"' : '') + '>' +
        traitCounter(id,count) + '</span>').join("") + '</div>';
    return '<div class="matrix-trait-heading" tabindex="0"' + traitHintAttributes(id) + '>' +
      compTraitIcon(id) + '<strong>' + esc(traitName(id)) + '</strong>' + tiers + '</div>';
  };
  $("#trait-map").innerHTML = availableRows.length ? '<table class="trait-map" aria-label="Tướng theo cặp tộc và hệ">' +
    '<thead><tr><th scope="col">Tộc / Hệ</th>' + availableColumns.map(id => '<th scope="col">' + heading(id,"Không hệ") + '</th>').join("") +
    '</tr></thead><tbody>' + availableRows.map(origin => '<tr><th scope="row">' + heading(origin,"Không tộc") + '</th>' +
      availableColumns.map(role => '<td><div>' + (cells.get(origin + "/" + role) || []).map(id =>
        '<a href="' + unitRoute(id) + '" class="matrix-unit cost-' + units[id].cost + '" title="' + esc(unitLabel(id) + " · " + units[id].cost + " vàng") +
        '">' + portrait(id,42) + '<span>' + esc(unitLabel(id)) + '</span></a>').join("") + '</div></td>').join("") +
      '</tr>').join("") + '</tbody></table>' : '<p class="empty">Không có tướng khớp bộ lọc.</p>';
}

document.addEventListener("input",event => {
  if (event.target.id === "trait-map-search") updateTraitMap();
});
document.addEventListener("change",event => {
  if (event.target.id === "trait-map-cost") updateTraitMap();
});
