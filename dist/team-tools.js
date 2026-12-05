"use strict";

const teamModes = {
  smeech:["Mở Smeech","Cấp 9 trở lên · Bày 9 hệ thường cùng lúc."],
  rank:["Thứ Hạng Tộc Hệ","Chọn số hệ cần kích để đạt mốc lõi."],
  jazz:["Jazz","Giữ Jazz hoạt động và ghép thêm các hệ có ích cho bàn."],
  collab:["Collab","Chọn nhóm Collab trong trận để ghép bàn đánh chính, rồi xem hướng xoay Jazz và thêm Sona."]
};
const teamPickLabels = { carry:"Chủ lực", required:"Bắt buộc có", banned:"Không dùng", collab:"Collab trong trận" };
const teamDraft = {mode:"", picks:{carry:[], required:[], banned:[], collab:[]}, emblems:[], options:{}, boards:[]};
let teamWorker;
let teamRun = 0;

function teamDefaults(mode) {
  return {
    level:mode === "smeech" ? 9 : 8, tankMin:2, damageMin:2, kdaStars:2,
    unlock:"any", target:7, jazz:mode === "jazz" || mode === "collab" ? 2 : 0, collabTarget:3,
    forceTrait:"", forceLevel:0, crown:false, shield:false,
    min3:0, min4:0, min5:0, max3:10, max4:10, max5:10
  };
}

function teamPickMarkup(key) {
  const label = teamPickLabels[key];
  return '<fieldset class="team-picker"><legend>' + label + '</legend><div class="team-picked" data-team-picked="' + key + '">' +
    teamDraft.picks[key].map(id => '<button type="button" class="team-pill" data-team-remove="' + key + '" data-unit="' + esc(id) +
      '" aria-label="Bỏ ' + esc(unitLabel(id)) + '">' + portrait(id,24) + esc(unitLabel(id)) + '<span aria-hidden="true">×</span></button>').join("") +
    '</div><input class="field" type="search" list="team-unit-names" data-team-unit="' + key + '" aria-label="Chọn ' + label +
    '" placeholder="Tìm tên tướng"></fieldset>';
}

function teamInteger(name,label,min,max) {
  return '<label class="team-number"><span>' + label + '</span><input class="field" type="number" name="' + name +
    '" min="' + min + '" max="' + max + '" value="' + teamDraft.options[name] + '"></label>';
}

function teamSelect(name,label,choices) {
  return '<label class="team-number"><span>' + label + '</span><select class="field" name="' + name + '">' +
    choices.map(([value,text]) => option(value,text,String(teamDraft.options[name]))).join("") + '</select></label>';
}

function teamEmblemsMarkup() {
  return [...referenceById.values()].filter(record => record.kind === "emblem" && traitForEmblem(record)).map(record => {
    const id = traitForEmblem(record);
    const label = displayOption("emblem",record.name);
    return '<button type="button" class="team-emblem" data-team-emblem="' + esc(id) + '" aria-pressed="' +
      teamDraft.emblems.includes(id) + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">' +
      optionImage(record,35) + '</button>';
  }).join("");
}

function renderTeamBuilder(mode) {
  mode = Object.hasOwn(teamModes,mode) ? mode : "smeech";
  if (mode !== teamDraft.mode) {
    ++teamRun;
    teamWorker?.terminate();
    teamWorker = null;
    teamDraft.mode = mode;
    teamDraft.options = teamDefaults(mode);
    teamDraft.boards = [];
  }
  const [title,description] = teamModes[mode];
  const collabMode = mode === "collab";
  const jazzLevels = [[2,2],[3,3],[4,4]];
  const prefs = teamDraft.options;
  const forceLevels = traits[prefs.forceTrait]?.levels || [];
  const nav = Object.entries(teamModes).map(([key,[label]]) => '<a href="#ghep-doi/' + key + '"' +
    (key === mode ? ' aria-current="page"' : '') + '>' + label + '</a>').join("");
  const check = (key,label) => '<label class="team-check"><input type="checkbox" name="' + key + '"' +
    (prefs[key] ? ' checked' : '') + '> ' + label + '</label>';
  getView().innerHTML = '<section class="subview utility-route team-builder-route">' +
    seasonHeading("Ghép đội theo tộc hệ",description,unitId(mode === "smeech" ? "Smeech" : "Galio")) +
    '<nav class="route-tabs" aria-label="Chế độ ghép đội">' + nav + '</nav>' +
    '<form id="team-builder-form" aria-label="' + title + '" class="team-form">' +
    '<div class="team-import"><label><span>Mã Team Planner</span><input class="field" name="plannerCode" autocomplete="off" ' +
    'placeholder="02…TFTSet19"></label><button type="button" class="btn" data-team-import>Dùng mã</button></div>' +
    '<datalist id="team-unit-names">' + unitList.map(id => '<option value="' + esc(unitLabel(id)) + '"></option>').join("") + '</datalist>' +
    '<div class="team-picks">' + Object.keys(teamPickLabels).map(teamPickMarkup).join("") + '</div>' +
    '<div class="team-controls"><section class="team-box"><h3>Yêu cầu · ' + esc(title) + '</h3><div class="team-options">' +
    teamSelect("level","Cấp",Array.from({length:7},(_,i) => i + 4).filter(n => mode !== "smeech" || n >= 9).map(n => [n,n])) +
    teamInteger("tankMin","Đỡ đòn tối thiểu",Number(collabMode),10) + teamInteger("damageMin","Gây sát thương tối thiểu",Number(collabMode),10) +
    (mode === "rank" ? teamSelect("target","Số hệ cần kích",[2,3,4,5,6,7,8,9,13].map(n => [n,n])) : "") +
    (collabMode ? teamSelect("collabTarget","Mốc Collab",[[3,3],[5,5]]) : "") +
    teamSelect("jazz",collabMode ? "Jazz khi xoay" : "Mốc Jazz",collabMode ? jazzLevels : [[0,"Tùy bàn"],...jazzLevels]) +
    teamSelect("kdaStars","Sao mỗi tướng K/DA",[[1,"1★"],[2,"2★"],[3,"3★"]]) +
    teamSelect("unlock","Tướng mở khóa",[["any","Tất cả"],["available","Có sẵn"],["locked","Cần mở"]]) +
    '</div><div class="team-slot-options">' + check("shield","Giáp Chiến Thuật +1 ô") + check("crown","Vương Miện +1 ô") + '</div></section>' +
    '<div class="team-box team-emblem-box"><h3>Ấn đang cầm <small data-team-emblem-count>' + teamDraft.emblems.length +
    ' / 3</small></h3><div class="team-emblems">' + teamEmblemsMarkup() + '</div>' +
    '<div class="team-options team-force">' + teamSelect("forceTrait","Ép một mốc hệ",[["","Tùy bàn"],...Object.keys(traits)
      .filter(id => !traits[id].tags.includes("unique") && traits[id].levels[0])
      .sort((a,b) => traitName(a).localeCompare(traitName(b),"vi")).map(id => [id,traitName(id)])]) +
    teamSelect("forceLevel","Mốc cần bật",forceLevels.length ? [...new Set(forceLevels)].map(n => [n,n]) : [[0,"Tùy bàn"]]) +
    '</div></div></div><details class="team-box team-prices"><summary>Giới hạn tướng theo giá</summary><div class="team-options">' +
    [[3,"3 vàng"],[4,"4 vàng"],[5,"5 vàng trở lên"]].map(([n,text]) => '<div class="team-price"><b>' + text + '</b>' +
      teamInteger("min" + n,"Ít nhất",0,10) + teamInteger("max" + n,"Nhiều nhất",0,10) + '</div>').join("") +
    '</div></details><div class="team-submit"><button type="button" class="btn" data-team-reset>Đặt lại</button>' +
    '<button type="submit" class="btn primary">Ghép đội</button><p id="team-status" role="status"></p>' +
    (collabMode ? '' : '<a class="text-link" href="#ghep-doi/collab">Ghép đội Collab ↗</a>') + '</div></form>' +
    '<section id="team-results" aria-label="Phương án ghép đội"></section></section>';
  if (teamDraft.boards.length) showTeamResults(teamDraft.boards,teamDraft.solved,teamDraft.plan);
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

function addTeamPicks(input) {
  const value = input.value.trim();
  if (!value) return true;
  const ids = value.split(/[,\n]+/).map(text => unitId(text.trim()));
  if (ids.some(id => !id)) {
    teamMessage("Chọn tên tướng trong danh sách hoặc nhập nhiều tên cách nhau bằng dấu phẩy.");
    return false;
  }
  const key = input.dataset.teamUnit;
  teamDraft.picks[key] = [...new Set([...teamDraft.picks[key],...ids])];
  input.value = "";
  const picker = input.closest(".team-picker");
  picker.outerHTML = teamPickMarkup(key);
  $('[data-team-unit="' + key + '"]')?.focus();
  teamMessage("");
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
  const roster = unitList.map(id => {
    const unit = units[id];
    const role = window.TFT_REFERENCE.roles[id] || "";
    return {id, traits:unit.traits.filter(trait => legal.has(trait)), cost:unit.cost, locked:Boolean(unit.unlock),
      minLevel:unit.unlock?.level || (unit.name === "Rakan" ? 8 : 0), slots:unit.name === "Baron Nashor" ? 2 : 1,
      tank:/tank/i.test(role), damage:/caster|marksman|assassin|fighter/i.test(role), metaPower:meta.get(id) || 0};
  });
  return {
    units:roster, traits:traitsList, ...teamDraft.picks, emblems:teamDraft.emblems, mode:teamDraft.mode,
    level:opts.level, slots:opts.level + Number(opts.crown) + Number(opts.shield), kdaStars:opts.kdaStars,
    tankMin:Math.max(Number(collabMode),opts.tankMin), damageMin:Math.max(Number(collabMode),opts.damageMin), unlock:opts.unlock,
    costs:[[opts.min3,opts.max3],[opts.min4,opts.max4],[opts.min5,opts.max5]],
    target:teamDraft.mode === "smeech" ? 9 : teamDraft.mode === "rank" ? opts.target : 0,
    jazz:teamDraft.mode === "jazz" ? opts.jazz || 2 : opts.jazz, collabTarget:opts.collabTarget,
    force:{trait:opts.forceTrait,level:opts.forceLevel}
  };
}

function runTeamSolver(form) {
  for (const input of [...form.querySelectorAll("[data-team-unit]")]) if (!addTeamPicks(input)) return;
  const opts = teamInput(form);
  const input = teamSolverInput(opts);
  const token = ++teamRun;
  teamWorker?.terminate();
  teamDraft.boards = [];
  $("#team-results").innerHTML = "";
  const submit = form.querySelector("[type=submit]");
  submit.disabled = true;
  teamMessage("Đang thử các đội hình…");
  const finish = ({boards,pivot,sona,error}) => {
    if (token !== teamRun || !form.isConnected) return;
    submit.disabled = false;
    teamDraft.boards = boards || [];
    teamDraft.solved = input;
    teamDraft.plan = {pivot,sona};
    teamMessage(error || (boards[0].missing ? "Chưa có bàn đáp ứng mọi yêu cầu. Đây là kết quả gần nhất." :
      input.mode === "collab" ? "" : boards.length + " bàn đáp ứng yêu cầu."));
    showTeamResults(teamDraft.boards,input,teamDraft.plan);
  };
  if (location.protocol === "file:" || typeof Worker === "undefined") {
    setTimeout(() => {
      try { finish(solveTeamPlan(input)); }
      catch (error) { finish({error:error.message}); }
    },0);
    return;
  }
  const worker = new Worker("team-solver.js");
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

function teamResultMarkup(result,settings,title,open,notes = "") {
  const assigned = new Map(result.units.map(id => [id,result.emblems.filter(entry => entry.unit === id).map(entry => entry.trait)]));
  const planned = result.units.map(id => {
    const emblems = assigned.get(id);
    const band = id === teamSonaId && result.featuredBand;
    const star = band ? 1 : units[id].traits.includes(kda) || emblems.includes(kda) ? settings.kdaStars : 1;
    const receivesGear = id === result.core?.carry || id === result.core?.tank || band;
    const extraEmblems = emblems.slice(1).map(trait => referenceItem(traits[trait].name + " Emblem"))
      .filter(Boolean).map(record => boardItem(record.id));
    const gear = receivesGear ? teamSuggestedGear(id,3 - emblems.length) : [];
    return {...makeState(id,star,emblems[0]),extraEmblems:band ? [...emblems.slice(1),band] : emblems.slice(1),items:[...extraEmblems,...gear]};
  });
  const report = evaluate(planned,settings.collab);
  const labels = report.filter(t => t.active && !t.unique);
  const unlocks = result.units.filter(id => units[id].unlock);
  const level = settings.mode === "collab" ? 'Cấp ' + result.level + ' · ' : '';
  return '<details class="team-result"' + (open ? ' open' : '') + '><summary><b>' + esc(title) + '</b>' +
    '<span>' + level + result.active + ' hệ · ' + result.tank + ' đỡ đòn · ' + result.damage + ' gây sát thương</span>' +
    '<small>' + (result.missing ? 'Còn thiếu yêu cầu' : 'Đạt yêu cầu') + '</small></summary>' + notes + '<div class="team-result-body">' +
    '<div class="team-result-board">' + smeechBoardMarkup(planned,"") + '</div><div class="team-result-info">' +
    '<div class="pill-row">' + labels.map(t => '<span class="tag lime">' + esc(traitName(t.id)) + ' ' + t.active +
      (t.id === kda ? ' · ' + t.count + '★' : '') + '</span>').join("") + '</div>' +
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

function showTeamResults(boards,settings,{pivot,sona} = {}) {
  const section = $("#team-results");
  if (!section || !boards.length) return;
  if (settings.mode !== "collab") {
    section.innerHTML = boards.map((board,i) => teamResultMarkup(board,settings,"Bàn " + (i + 1),i === 0)).join("");
    return;
  }
  const [main] = boards;
  let markup = teamResultMarkup(main,settings,main.missing ? "Bàn Collab gần nhất" : "Bàn Collab chính",true);
  if (main.missing) {
    section.innerHTML = markup;
    return;
  }
  if (pivot && pivot !== main) markup += teamResultMarkup(pivot,settings,"Xoay sang 9 hệ có Jazz",true,teamMoves(main,pivot));
  else markup += '<p class="team-plan-note">' + (pivot ? 'Bàn chính đã kích đủ 9 hệ và có Jazz.' : 'Chưa tìm được bàn xoay đủ 9 hệ có Jazz với bộ lọc hiện tại.') + '</p>';
  if (sona) {
    const {board,fromJazz} = sona;
    const source = fromJazz && pivot !== main ? "bàn xoay Jazz" : "bàn Collab chính";
    const notes = '<p class="team-plan-note">Từ ' + source + ' · ' + esc(unlockText(teamSonaId)) +
      ' Sona 1★ chọn <strong>' + esc(traitName(board.featuredBand)) + '</strong>.</p>' + teamMoves(fromJazz ? pivot : main,board);
    markup += teamResultMarkup(board,settings,"Sau khi mở Sona",true,notes);
  } else markup += '<p class="team-plan-note">Chưa có bàn phù hợp để thêm Sona với các giới hạn đang chọn.</p>';
  section.innerHTML = markup;
}

document.addEventListener("submit",event => {
  if (event.target.id !== "team-builder-form") return;
  event.preventDefault();
  runTeamSolver(event.target);
});

document.addEventListener("keydown",event => {
  if (event.key !== "Enter" || !event.target.matches("[data-team-unit]")) return;
  event.preventDefault();
  addTeamPicks(event.target);
});

document.addEventListener("change",event => {
  const input = event.target;
  if (!(input instanceof HTMLElement) || input.closest("#team-builder-form") === null) return;
  if (input.matches("[data-team-unit]")) {
    if (unitId(input.value.trim())) addTeamPicks(input);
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
  const heading = (id,empty) => id ? compTraitIcon(id) + '<strong>' + esc(traitName(id)) + '</strong><small>' +
    (traits[id].tags.includes("unique") ? 'Độc nhất' : [...new Set(traits[id].levels)].join(" / ")) + '</small>' : '<strong>' + empty + '</strong>';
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
