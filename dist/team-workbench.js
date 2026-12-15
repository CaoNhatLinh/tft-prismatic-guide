"use strict";

const teamRosterFilter = {query:"",cost:0};

function invalidateTeamResults() {
  if (!teamDraft.boards.length && !teamWorker) return;
  ++teamRun; teamWorker?.terminate(); teamWorker = null;
  teamDraft.boards = []; teamDraft.activeBoard = null;
  const form = document.getElementById('team-builder-form');
  form?.removeAttribute('aria-busy');
  const submit = form?.querySelector('[type=submit]');
  if (submit) submit.disabled = false;
  const section = document.getElementById('team-results');
  if (section) section.innerHTML = '<p class="team-results-updated">Tùy chọn đã đổi. Bấm tìm hướng chơi để ghép lại theo lựa chọn mới.</p>';
  teamMessage('Sẵn sàng ghép theo lựa chọn mới.');
}

function teamLevelChoices() {
  return '<div class="team-level-choices" role="group" aria-label="Cấp muốn hoàn thiện bàn">' + [4,5,6,7,8,9,10].map(level =>
    '<button type="button" data-team-level="' + level + '" aria-pressed="' + (teamDraft.options.level === level) + '"><small>Cấp</small><b>' + level + '</b></button>').join("") +
    '</div><input type="hidden" name="level" value="' + teamDraft.options.level + '">';
}

function teamChoiceButtons(name,options,label) {
  return '<div class="team-choice-group" role="group" aria-label="' + label + '">' + options.map(([value,text]) =>
    '<button type="button" data-team-setting="' + name + '" data-value="' + value + '" aria-pressed="' +
    (String(teamDraft.options[name]) === String(value)) + '">' + text + '</button>').join("") + '</div><input type="hidden" name="' + name + '" value="' + teamDraft.options[name] + '">';
}

function teamRosterMarkup() {
  const exact = teamSearchUnit(teamRosterFilter.query);
  const filtered = unitList.filter(id => teamPickAllowed("collab",id) && (!teamRosterFilter.cost || (teamRosterFilter.cost === 5 ? units[id].cost >= 5 : units[id].cost === teamRosterFilter.cost)) &&
    (!teamRosterFilter.query || teamSearchKey(unitLabel(id)).includes(teamSearchKey(teamRosterFilter.query)) ||
      teamSearchKey(units[id].name).includes(teamSearchKey(teamRosterFilter.query)) || id === exact));
  return filtered.map(id => '<button type="button" class="team-roster-unit cost-' + units[id].cost + '" data-team-roster-unit="' + id +
    '" aria-pressed="' + teamDraft.picks.collab.includes(id) + '" aria-label="Chọn Collab ' + esc(unitLabel(id)) + '">' +
    portrait(id,40) + '<span>' + esc(unitLabel(id)) + '</span><small>' + units[id].cost + '</small></button>').join("") || '<p class="empty">Không tìm thấy tướng.</p>';
}

function updateTeamPoolSummary() {
  const summary = document.querySelector('[data-team-pool-summary]');
  if (summary) summary.textContent = teamDraft.picks.collab.length ? teamDraft.picks.collab.length + ' tướng trong nhóm trận này' : 'Chọn các tướng có biểu tượng Collab trong trận';
  for (const button of document.querySelectorAll('[data-team-roster-unit]')) button.setAttribute('aria-pressed',String(teamDraft.picks.collab.includes(button.dataset.teamRosterUnit)));
}

function renderTeamBuilder(mode) {
  mode = Object.hasOwn(teamModes,mode) ? mode : "collab";
  teamDraft.picks.collab = teamDraft.picks.collab.filter(id => teamPickAllowed("collab",id));
  if (mode !== "collab") return renderTeamBuilderLegacy(mode);
  if (teamDraft.mode !== mode) {
    ++teamRun; teamWorker?.terminate(); teamWorker = null;
    teamDraft.mode = mode; teamDraft.options = teamDefaults(mode); teamDraft.boards = []; teamDraft.activeBoard = null;
  }
  const prefs = teamDraft.options;
  const check = (key,label) => '<label class="team-check"><input type="checkbox" name="' + key + '"' + (prefs[key] ? ' checked' : '') + '> ' + label + '</label>';
  const forceLevels = traits[prefs.forceTrait]?.levels || [];
  getView().innerHTML = '<section class="subview utility-route team-builder-route collab-workbench" id="collab-workbench">' +
    seasonHeading("Ghép đội Collab","Chọn nhóm của trận. Tìm hướng giữ máu đầu game và bàn hoàn thiện có chủ lực, chống chịu.",unitId("Ekko")) +
    '<nav class="team-mode-nav" aria-label="Chế độ ghép đội"><a href="#ghep-doi/collab" aria-current="page">Collab</a><a href="#ghep-doi/smeech">Mở Smeech</a>' +
    '<details class="team-mode-more"><summary>Chế độ khác</summary><div><a href="#ghep-doi/jazz"><b>Jazz</b><small>Giữ Jazz và nối hệ hữu ích</small></a><a href="#ghep-doi/rank"><b>Thứ Hạng Tộc Hệ</b><small>Đạt số hệ theo yêu cầu lõi</small></a></div></details></nav>' +
    '<form id="team-builder-form" class="team-form team-workbench-form" aria-label="Ghép đội Collab"><div class="team-workbench-layout"><div class="team-workbench-main">' +
    '<section class="team-setup-card team-collab-step"><div class="team-step-label"><span>01</span><div><h3>Nhóm Collab của trận</h3><p data-team-pool-summary></p></div></div>' +
    teamPickMarkup("collab") + '<p class="team-field-note">Một số tướng Collab vẫn cần mở khóa. Sona luôn có Collab sau khi mở, không cần chọn ở đây.</p><details class="team-face-picker"><summary>Chọn bằng ảnh tướng</summary><div class="team-roster-toolbar"><label><span>Tìm trong danh sách</span><input type="search" class="field" id="team-roster-search" value="' + esc(teamRosterFilter.query) + '" placeholder="Tên tướng…"></label>' +
    '<div class="team-roster-costs" role="group" aria-label="Lọc giá tướng">' + [0,1,2,3,4,5].map(cost => '<button type="button" data-team-roster-cost="' + cost + '" aria-pressed="' + (teamRosterFilter.cost === cost) + '">' + (cost === 5 ? '5+' : cost || 'Tất cả') + '</button>').join("") + '</div></div><div class="team-roster-grid">' + teamRosterMarkup() + '</div></details></section>' +
    '<section class="team-setup-card"><div class="team-step-label"><span>02</span><div><h3>Bạn đang có gì?</h3><p>Có thể để trống để xem nhiều hướng chủ lực khác nhau.</p></div></div><div class="team-owned-grid">' +
    teamPickMarkup("carry") + teamPickMarkup("required") + '</div><details class="team-banned-panel"><summary>Tướng không muốn dùng</summary>' + teamPickMarkup("banned") + '</details></section>' +
    '</div><aside class="team-workbench-preferences"><section class="team-setup-card"><div class="team-step-label"><span>03</span><div><h3>Bàn muốn hướng tới</h3><p>Có thể thay Collab đầu trận khi lên cấp.</p></div></div>' +
    teamLevelChoices() + '<div class="team-setting-row"><b>Hướng trang bị</b>' + teamChoiceButtons("damageType",[["any","Linh hoạt"],["physical","Vật lý"],["magic","Phép"]],"Hướng trang bị") + '</div>' +
    '<div class="team-setting-row"><b>Mốc Collab</b>' + teamChoiceButtons("collabTarget",[[3,"3 Collab"],[5,"5 Collab"]],"Mốc Collab") + '</div>' +
    '<div class="team-setting-row"><b>Ngân sách bàn cuối</b><div class="team-budget-choices">' + [["easy","Dễ kiếm",4,0],["balanced","Cân bằng",5,1],["cap","Cap cao",10,3]].map(([key,label,max4,max5]) =>
      '<button type="button" data-team-budget="' + key + '" aria-pressed="' + (prefs.max4 === max4 && prefs.max5 === max5) + '">' + label + '</button>').join("") + '</div><p class="team-field-note">Dễ kiếm: tối đa 4 tướng 4 vàng, không cần 5 vàng. Cân bằng: tối đa 1 tướng 5 vàng.</p></div></section>' +
    '<section class="team-setup-card team-emblem-box"><div class="team-setting-heading"><h3>Ấn đang có</h3><small data-team-emblem-count>' + teamDraft.emblems.length + ' / 3</small></div><div class="team-emblems">' + teamEmblemsMarkup() + '</div></section></aside></div>' +
    '<details class="team-extra-settings team-setup-card"><summary>Tùy chỉnh thêm <small>mở khóa, số ô, mốc hệ và giá tướng</small></summary><div class="team-extra-grid"><section><h3>Yêu cầu bàn đấu</h3><div class="team-options">' +
    teamInteger("tankMin","Đỡ đòn tối thiểu",1,10) + teamInteger("damageMin","Gây sát thương tối thiểu",1,10) +
    teamSelect("unlock","Tướng mở khóa",[["any","Cho phép tướng cần mở"],["available","Chỉ tướng không khóa"],["locked","Ưu tiên tướng cần mở"]]) +
    teamSelect("jazz","Jazz khi xoay mở Smeech",[[2,2],[3,3],[4,4]]) + teamSelect("kdaStars","Giả định sao K/DA",[[1,"1★"],[2,"2★"],[3,"3★"]]) +
    teamSelect("resultCount","Số hướng gợi ý",[[4,4],[6,6],[8,8],[10,10]]) + '</div><div class="team-slot-options">' + check("shield","Giáp Chiến Thuật +1 ô") + check("crown","Vương Miện +1 ô") + '</div>' +
    '<input type="hidden" name="target" value="' + prefs.target + '"></section><section><h3>Ép mốc hệ</h3><div class="team-options team-force">' +
    teamSelect("forceTrait","Tộc hệ",[["","Tùy bàn"],...Object.keys(traits).filter(id => !traits[id].tags.includes("unique") && traits[id].levels[0]).sort((a,b) => traitName(a).localeCompare(traitName(b),"vi")).map(id => [id,traitName(id)])]) +
    teamSelect("forceLevel","Mốc cần bật",forceLevels.length ? [...new Set(forceLevels)].map(n => [n,n]) : [[0,"Tùy bàn"]]) + '</div></section><section><h3>Giới hạn tướng theo giá</h3><div class="team-options">' +
    [[3,"3 vàng"],[4,"4 vàng"],[5,"5 vàng trở lên"]].map(([cost,label]) => '<div class="team-price"><b>' + label + '</b>' + teamInteger("min"+cost,"Ít nhất",0,10) + teamInteger("max"+cost,"Tối đa",0,10) + '</div>').join("") + '</div></section>' +
    '<section><h3>Nhập bàn đang có</h3><div class="team-import"><label><span>Mã Team Planner</span><input class="field" name="plannerCode" placeholder="02…TFTSet19"></label><button class="btn" type="button" data-team-import>Dùng mã</button></div></section></div></details>' +
    '<div class="team-submit"><p id="team-status" role="status">Chọn ít nhất 3 tướng trong nhóm Collab để bắt đầu.</p><button type="button" class="btn" data-team-reset>Đặt lại</button><button type="submit" class="btn primary">Tìm hướng chơi <span aria-hidden="true">↗</span></button></div></form>' +
    '<section id="team-results" aria-label="Phương án ghép đội"><div class="team-results-empty"><h3>Từ bàn giữ máu đến bàn hoàn thiện</h3><p>Kết quả sẽ chia theo chủ lực và hàng trước, kèm các quân thêm, rút và đổi Collab ở cấp 4–9.</p></div></section></section>';
  updateTeamPoolSummary();
  if (teamDraft.boards.length) showTeamResults(teamDraft.boards,teamDraft.solved);
}

function teamResultName(board) {
  return [...new Set([board.core?.carry,board.core?.tank].filter(Boolean))].map(unitLabel).join(" · ");
}

function teamResultDamage(board,settings) {
  return settings.units.find(unit => unit.id === board.core?.carry)?.damageType || "hybrid";
}

function showTeamResults(boards,settings) {
  if (settings.mode !== "collab") return showTeamResultsLegacy(boards,settings);
  const section = document.getElementById("team-results");
  if (!section || !boards.length) return;
  const filter = teamDraft.resultFilter || "any";
  const visible = boards.map((board,index) => ({board,index})).filter(({board}) => filter === "any" || [filter,"hybrid"].includes(teamResultDamage(board,settings)));
  section.innerHTML = '<div class="team-gallery-heading"><div><p class="eyebrow">' + boards.length + ' HƯỚNG CHƠI</p><h2>Chọn khung hợp với đồ của bạn</h2><p>Xem bàn giữ máu, bàn cấp ' + settings.level + ' và cách chuyển tướng Collab.</p></div>' +
    '<div class="team-result-filters" role="group" aria-label="Lọc hướng kết quả">' + [["any","Tất cả"],["physical","Vật lý"],["magic","Phép"]].map(([key,label]) => '<button type="button" data-team-result-filter="' + key + '" aria-pressed="' + (filter === key) + '">' + label + '</button>').join("") + '</div></div>' +
    '<div class="team-gallery">' + visible.map(({board,index}) => {
      const lead = board.core?.carry || board.units[0];
      const early = teamDraft.plan.progressions?.[index]?.find(step => step.level === 4)?.board;
      const group = board.units.filter(id => settings.collab.includes(id));
      const damage = teamResultDamage(board,settings);
      return '<button type="button" class="team-preview team-direction-card" data-team-board="' + index + '" aria-controls="team-result-detail" aria-pressed="' + (teamDraft.activeBoard === index) + '">' +
        '<span class="team-direction-head">' + portrait(lead,52) + '<span><b>' + esc(teamResultName(board)) + '</b><small>Cấp ' + board.level + ' · ' + (damage === "magic" ? "Phép" : damage === "physical" ? "Vật lý" : "Hỗn hợp") + ' · Collab ' + board.collab + '</small></span></span>' +
        '<span class="team-preview-roster" aria-label="' + esc(board.units.map(unitLabel).join(", ")) + '">' + board.units.map(id => '<span title="' + esc(unitLabel(id)) + '">' + portrait(id,29) + '</span>').join("") + '</span>' +
        '<span class="team-direction-collab"><small>Collab dùng ở bàn này</small><span>' + group.map(id => portrait(id,24)).join("") + '</span></span>' +
        (early ? '<span class="team-direction-opening"><span>Giữ máu đầu trận</span><b>' + esc(teamResultName(early)) + '</b></span>' : '') +
        '<span class="team-direction-footer"><span>' + (board.missing ? 'Cần nới điều kiện' : board.tank + ' đỡ đòn · ' + board.spend[2] + ' tướng 5 vàng+') + '</span><b>Xem lộ trình ↗</b></span></button>';
    }).join("") + '</div>' + (!visible.length ? '<p class="empty">Chưa có hướng này trong kết quả. Đổi bộ lọc hoặc chọn kiểu đồ rồi ghép lại.</p>' : '') + '<div id="team-result-detail" hidden></div>';
  showTeamResultDetail();
}

function showTeamResultDetail() {
  if (teamDraft.mode !== "collab") return showTeamResultDetailLegacy();
  const detail = document.getElementById("team-result-detail");
  const selected = teamDraft.activeBoard;
  const result = teamDraft.boards[selected];
  if (selected === null || !result || !detail) return;
  const settings = teamDraft.solved;
  const steps = teamDraft.plan.progressions?.[selected] || [];
  const current = steps.find(step => step.level === teamDraft.activeLevel);
  const board = current ? current.board : result;
  const previous = current && steps.find(step => step.level === current.level - 1)?.board;
  const collabOut = previous?.units.filter(id => settings.collab.includes(id) && !board?.units.includes(id)) || [];
  const collabIn = board?.units.filter(id => settings.collab.includes(id) && !previous?.units.includes(id)) || [];
  detail.hidden = false;
  detail.innerHTML = '<div class="team-step-head"><div><p class="eyebrow">LỘ TRÌNH HƯỚNG CHƠI</p><h3 tabindex="-1">' + esc(teamResultName(result)) + '</h3></div><button type="button" class="team-detail-close" data-team-close-detail aria-label="Đóng chi tiết">×</button></div>' +
    '<div class="team-stage-list" aria-label="Bàn theo cấp độ">' + steps.map(({level}) => '<button type="button" data-team-stage="' + level + '" aria-pressed="' + (current?.level === level) + '"><small>' + (level <= 5 ? 'Giữ máu' : level <= 7 ? 'Chuyển tiếp' : 'Hoàn thiện') + '</small><b>Cấp ' + level + '</b></button>').join("") +
    (!steps.some(step => step.level === result.level) ? '<button type="button" data-team-stage="0" aria-pressed="' + !current + '">Đích cấp ' + result.level + '</button>' : '') + '</div>' +
    (current ? '<p class="team-stage-note">' + esc(current.note) + '</p>' : '') +
    (previous && (collabOut.length || collabIn.length) ? '<div class="team-collab-transition"><b>Collab thêm / rút ở cấp này</b>' + teamMoves({units:collabOut},{units:collabIn}) + '</div>' : '') +
    (current && (current.added?.length || current.removed?.length) ? '<details class="team-stage-changes"><summary>Tất cả tướng thêm / rút</summary>' + teamMoves({units:current.removed},{units:current.added}) + '</details>' : '') +
    (board ? teamResultMarkup(board,settings,board.level === result.level ? 'Bàn hoàn thiện · ' + teamResultName(board) : 'Giữ máu cấp ' + board.level,true,"",board.level < result.level) : '') +
    (selected === 0 && !result.missing && (!current || current.level === result.level) ? teamFollowup(result,settings,teamDraft.plan) : '');
}

document.addEventListener("input",event => {
  if (event.target.id !== "team-roster-search") return;
  teamRosterFilter.query = event.target.value;
  document.querySelector('.team-roster-grid').innerHTML = teamRosterMarkup();
});

document.addEventListener("click",event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.teamLevel) {
    invalidateTeamResults();
    teamDraft.options.level = Number(data.teamLevel); button.form.elements.level.value = data.teamLevel;
    for (const choice of document.querySelectorAll('[data-team-level]')) choice.setAttribute('aria-pressed',String(choice === button));
  }
  if (data.teamSetting) {
    invalidateTeamResults();
    teamDraft.options[data.teamSetting] = data.teamSetting === 'damageType' ? data.value : Number(data.value);
    button.form.elements[data.teamSetting].value = data.value;
    for (const choice of document.querySelectorAll('[data-team-setting="' + data.teamSetting + '"]')) choice.setAttribute('aria-pressed',String(choice === button));
  }
  if (data.teamBudget) {
    invalidateTeamResults();
    const [max4,max5] = {easy:[4,0],balanced:[5,1],cap:[10,3]}[data.teamBudget];
    Object.assign(teamDraft.options,{max4,max5}); button.form.elements.max4.value = max4; button.form.elements.max5.value = max5;
    for (const choice of document.querySelectorAll('[data-team-budget]')) choice.setAttribute('aria-pressed',String(choice === button));
  }
  if (data.teamRosterCost !== undefined) {
    teamRosterFilter.cost = Number(data.teamRosterCost);
    for (const choice of document.querySelectorAll('[data-team-roster-cost]')) choice.setAttribute('aria-pressed',String(choice === button));
    document.querySelector('.team-roster-grid').innerHTML = teamRosterMarkup();
  }
  if (data.teamRosterUnit && teamPickAllowed("collab",data.teamRosterUnit)) {
    invalidateTeamResults();
    const id = data.teamRosterUnit;
    teamDraft.picks.collab = teamDraft.picks.collab.includes(id) ? teamDraft.picks.collab.filter(member => member !== id) : [...teamDraft.picks.collab,id];
    document.querySelector('[data-team-picked="collab"]').innerHTML = teamPickedMarkup('collab'); updateTeamPoolSummary();
  }
  if (data.teamResultFilter) { teamDraft.resultFilter = data.teamResultFilter; teamDraft.activeBoard = null; showTeamResults(teamDraft.boards,teamDraft.solved); }
  if (data.teamCloseDetail !== undefined) { teamDraft.activeBoard = null; document.getElementById('team-result-detail').hidden = true; document.querySelectorAll('[data-team-board]').forEach(choice => choice.setAttribute('aria-pressed','false')); }
  if (data.teamRemove || data.teamEmblem) invalidateTeamResults();
  if (data.teamRemove || data.teamChoice) updateTeamPoolSummary();
});

document.addEventListener('change',event => {
  if (event.target.name && !event.target.dataset.smeechGuFeng && event.target.closest('#team-builder-form')) invalidateTeamResults();
});
