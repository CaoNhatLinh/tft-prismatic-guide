"use strict";

const teamModeContent = {
  smeech:{title:"Mở Smeech",art:"Smeech",description:"Giữ khung chính, ghép đủ 9 hệ thường ở cấp 9 rồi xem nên thay ai khi mua Smeech."},
  rank:{title:"Thứ Hạng Tộc Hệ",art:"Galio",description:"Chọn mốc lõi cần nhận quà. So sánh bàn đủ hệ, có hàng trước và hợp với chủ lực của bạn."},
  jazz:{title:"Ghép đội Jazz",art:"Bard",description:"Chọn mốc Jazz, giữ người cầm đồ và nối các hệ có ích cho bàn đấu."}
};

function teamModeNav(mode) {
  return '<nav class="team-mode-nav team-mode-tabs" aria-label="Chế độ ghép đội">' +
    [["collab","Collab"],["smeech","Mở Smeech"],["rank","Thứ Hạng Tộc Hệ"],["jazz","Jazz"]].map(([key,label]) =>
      '<a href="#ghep-doi/' + key + '"' + (mode === key ? ' aria-current="page"' : '') + '>' + label + '</a>').join('') + '</nav>';
}

function teamBudgetPresets() {
  return teamDraft.mode === "smeech" ? {easy:[4,1],balanced:[5,2],cap:[10,4]} : {easy:[4,0],balanced:[5,1],cap:[10,3]};
}

function teamBudgetChoices() {
  const prefs = teamDraft.options;
  return '<div class="team-budget-choices" role="group" aria-label="Ngân sách bàn đấu">' +
    Object.entries(teamBudgetPresets()).map(([key,[max4,max5]]) => '<button type="button" data-team-budget="' + key +
      '" aria-pressed="' + (prefs.max4 === max4 && prefs.max5 === max5) + '">' +
      {easy:"Dễ kiếm",balanced:"Cân bằng",cap:"Cap cao"}[key] + '</button>').join('') + '</div>';
}

function teamRankReward(target) {
  const row = TFT_REWARD_TABLES["trait-ladder"].rows.find(([n]) => n === Number(target));
  const describe = value => typeof value === "string" ? esc(value) : value.map(([chance,text]) => '<span>' + chance + '% · ' + esc(text) + '</span>').join('');
  return row ? '<div class="team-reward-peek"><small>Quà mốc ' + row[0] + '</small><b>' + describe(row[1]) +
    '</b><a href="#tra-cuu/phan-thuong/trait-ladder">Xem bảng quà ↗</a></div>' : '';
}

function teamGoalOptions(mode) {
  const prefs = teamDraft.options;
  const jazz = teamChoiceButtons("jazz",(mode === "jazz" ? [] : [[0,"Tùy bàn"]]).concat([[2,"Jazz 2"],[3,"Jazz 3"],[4,"Jazz 4"]]),"Mốc Jazz");
  if (mode === "smeech") return '<div class="team-goal-callout"><b>9 hệ thường</b><span>Bàn trước khi mua Smeech · Không tính hệ độc nhất</span></div>' +
    '<input type="hidden" name="target" value="' + prefs.target + '"><div class="team-setting-row"><b>Jazz trên bàn mở</b>' + jazz +
    '</div><p class="team-field-note">Trước khi mở Smeech, mốc Jazz 4 cần Ấn Jazz.</p><div class="team-setting-row">' + smeechGuFengToggle("solver") + '</div>';
  if (mode === "rank") return '<div class="team-setting-row"><b>Mốc hệ cần đạt</b>' + teamChoiceButtons("target",
    TFT_REWARD_TABLES["trait-ladder"].rows.map(([n]) => [n,String(n)]),"Mốc Thứ Hạng Tộc Hệ") + '</div><div data-team-reward-peek>' +
    teamRankReward(prefs.target) + '</div><div class="team-setting-row"><b>Giữ thêm Jazz</b>' + jazz + '</div><p class="team-field-note">Cấp 4–7 ưu tiên quân giá rẻ. Tướng khóa đã có hãy thêm vào Bàn đang có.</p>';
  return '<div class="team-setting-row"><b>Mốc Jazz</b>' + jazz + '</div><div class="team-setting-row"><b>Ít nhất bao nhiêu hệ thường?</b>' +
    teamChoiceButtons("target",[[0,"Tùy bàn"],[6,"6"],[7,"7"],[8,"8"],[9,"9"]],"Số hệ tối thiểu") + '</div><p class="team-field-note">Jazz 4 cần Ấn Jazz hoặc Smeech đã mở. Cấp 4–7 ưu tiên quân giá rẻ.</p>';
}

function teamRosterPanel() {
  const picker = teamRosterFilter.picker;
  return '<details class="team-face-picker"><summary>Chọn bằng ảnh tướng <small>Giá thấp → cao</small></summary>' +
    '<div class="team-roster-roles" role="group" aria-label="Thêm tướng vào nhóm">' +
    ["current","carry","required","banned","collab"].map(key => '<button type="button" data-team-roster-role="' + key +
      '" aria-pressed="' + (picker === key) + '">' + teamPickLabels[key] + '</button>').join('') + '</div><div class="team-roster-toolbar">' +
    '<label><span>Tìm trong danh sách</span><input type="search" class="field" id="team-roster-search" value="' + esc(teamRosterFilter.query) +
    '" placeholder="Tên tướng hoặc tên tắt…"></label><div class="team-roster-costs" role="group" aria-label="Lọc giá tướng">' +
    [0,1,2,3,4,5].map(cost => '<button type="button" data-team-roster-cost="' + cost + '" aria-pressed="' + (teamRosterFilter.cost === cost) +
      '">' + (cost === 5 ? '5+' : cost || 'Tất cả') + '</button>').join('') + '</div></div><div class="team-roster-grid">' + teamRosterMarkup() + '</div></details>';
}

function teamCurrentImportPanel() {
  return '<section class="team-setup-card team-import-panel"><h3 class="team-small-title">Nhập bàn từ game</h3><p class="team-field-note">Dán mã để điền Bàn đang có. Bạn vẫn có thể thay quân khi tìm kết quả.</p>' +
    '<div class="team-import"><label><span>Mã Team Planner</span><input class="field" name="plannerCode" placeholder="02…TFTSet19"></label>' +
    '<button class="btn" type="button" data-team-import>Dùng mã</button></div></section>';
}

function renderTeamBuilder(mode) {
  mode = Object.hasOwn(teamModes,mode) ? mode : "collab";
  if (mode === "collab") return renderCollabBuilder(mode);
  if (teamDraft.mode !== mode) {
    ++teamRun; teamWorker?.terminate(); teamWorker = null;
    teamDraft.mode = mode; teamDraft.options = teamDefaults(mode); teamDraft.boards = []; teamDraft.activeBoard = null;
    if (teamDraft.picks.current.length) teamDraft.options.level = Math.min(10,Math.max(teamDraft.options.level,boardSize(teamDraft.picks.current.map(id => makeState(id)))));
    teamDraft.compare = []; teamDraft.resultPhase = "before";
    Object.assign(teamRosterFilter,{picker:"current",query:"",cost:0});
  }
  const prefs = teamDraft.options, page = teamModeContent[mode];
  const forceLevels = traits[prefs.forceTrait]?.levels || [];
  const check = (key,label) => '<label class="team-check"><input type="checkbox" name="' + key + '"' + (prefs[key] ? ' checked' : '') + '> ' + label + '</label>';
  getView().innerHTML = '<section class="subview utility-route team-builder-route team-workbench trait-workbench" data-team-mode="' + mode + '">' +
    seasonHeading(page.title,page.description,unitId(page.art)) + teamModeNav(mode) +
    '<form id="team-builder-form" class="team-form team-workbench-form" aria-label="' + page.title + '"><div class="team-workbench-layout">' +
    '<div class="team-workbench-main"><section class="team-setup-card"><div class="team-step-label"><span>01</span><div><h3>Khung bạn muốn giữ</h3>' +
    '<p>Chủ lực và Bắt buộc có sẽ được giữ. Bàn đang có chỉ dùng để tìm cách đổi ít quân.</p></div></div>' +
    '<div class="team-owned-grid">' + teamPickMarkup("carry") + teamPickMarkup("required") + '</div><div class="team-current-board">' +
    teamPickMarkup("current") + '</div>' + teamRosterPanel() + '<details class="team-banned-panel"><summary>Không dùng và Collab của trận</summary>' +
    '<div class="team-owned-grid">' + teamPickMarkup("banned") + teamPickMarkup("collab") + '</div></details></section>' +
    '<section class="team-setup-card team-emblem-box"><div class="team-setting-heading"><h3>Ấn đang có</h3><small data-team-emblem-count>' +
    teamDraft.emblems.length + ' / 3</small></div><div class="team-emblems">' + teamEmblemsMarkup() + '</div></section>' + teamCurrentImportPanel() + '</div>' +
    '<aside class="team-workbench-preferences"><section class="team-setup-card"><div class="team-step-label"><span>02</span><div><h3>Mục tiêu bàn đấu</h3>' +
    '<p>' + (mode === "smeech" ? 'Đủ điều kiện mở rồi mới đưa Smeech lên bàn.' : 'Đạt mốc đã chọn, sau đó ưu tiên khung chiến đấu.') +
    '</p></div></div>' + teamLevelChoices() + teamGoalOptions(mode) + '<div class="team-setting-row"><b>Ưu tiên khi ghép</b>' +
    teamChoiceButtons("planStyle",[["balanced","Cân bằng"],["keep","Ít đổi quân"],["power","Chất lượng tướng"]],"Ưu tiên kết quả") +
    '</div><div class="team-setting-row"><b>Hướng trang bị</b>' + teamChoiceButtons("damageType",[["any","Linh hoạt"],["physical","Vật lý"],["magic","Phép"]],"Hướng trang bị") +
    '</div><div class="team-setting-row"><b>Ngân sách bàn cuối</b>' + teamBudgetChoices() + '</div></section></aside></div>' +
    '<details class="team-extra-settings team-setup-card"><summary>Tùy chỉnh thêm <small>vai trò, mở khóa, ô đội và giới hạn giá</small></summary><div class="team-extra-grid">' +
    '<section><h3>Chủ lực và hàng trước</h3><div class="team-options">' + teamInteger("tankMin","Đỡ đòn tối thiểu",1,10) + teamInteger("damageMin","Gây sát thương tối thiểu",1,10) +
    teamSelect("unlock","Tướng cần mở khóa",[["practical","Hạn chế tướng khó mở"],["available","Chỉ tướng có sẵn"],["any","Cho phép tất cả"],["locked","Ưu tiên tướng khóa"]]) +
    teamSelect("kdaStars","Giả định sao K/DA",[[1,"1★"],[2,"2★"],[3,"3★"]]) + teamSelect("resultCount","Số khung gợi ý",[[4,4],[6,6],[8,8],[10,10]]) +
    '</div><p class="team-field-note">Tướng khóa đã nhập ở Bàn đang có hoặc Bắt buộc có được xem là đã mở. Sona mặc định chọn K/DA.</p>' +
    '<div class="team-slot-options">' + check("shield","Giáp Chiến Thuật +1 ô") + check("crown","Vương Miện +1 ô") + '</div></section>' +
    '<section><h3>Ép mốc hệ</h3><div class="team-options team-force">' + teamSelect("forceTrait","Tộc hệ",[["","Tùy bàn"],...Object.keys(traits)
      .filter(id => !traits[id].tags.includes("unique") && traits[id].levels[0]).sort((a,b) => traitName(a).localeCompare(traitName(b),"vi")).map(id => [id,traitName(id)])]) +
    teamSelect("forceLevel","Mốc cần bật",forceLevels.length ? [...new Set(forceLevels)].map(n => [n,n]) : [[0,"Tùy bàn"]]) + '</div></section>' +
    '<section class="team-price-settings"><h3>Giới hạn tướng theo giá</h3><div class="team-options">' + [[3,"3 vàng"],[4,"4 vàng"],[5,"5 vàng trở lên"]].map(([n,label]) =>
      '<div class="team-price"><b>' + label + '</b>' + teamInteger("min"+n,"Ít nhất",0,10) + teamInteger("max"+n,"Tối đa",0,10) + '</div>').join('') +
    '</div></section></div></details><input type="hidden" name="collabTarget" value="' + prefs.collabTarget + '">' +
    '<div class="team-submit"><p id="team-status" role="status">Chọn khung đang có hoặc để trống để khám phá nhiều hướng.</p><button type="button" class="btn" data-team-reset>Đặt lại</button>' +
    '<button type="submit" class="btn primary">Tìm khung đội hình <span aria-hidden="true">↗</span></button></div></form>' +
    '<section id="team-results" aria-label="Phương án ghép đội"><div class="team-results-empty"><h3>' +
    (mode === "smeech" ? 'Bàn mở và bàn sau khi mua Smeech' : 'So sánh nhiều khung, chọn cách xoay phù hợp') +
    '</h3><p>Kết quả có carry, tank, các hệ đã kích, tướng cần mở và số quân phải đổi. Bấm thẻ để xem bàn cùng trang bị.</p></div></section></section>';
  updateTeamPoolSummary();
  if (teamDraft.boards.length) showTeamResults(teamDraft.boards,teamDraft.solved);
}

function traitBoardChanges(board,settings) {
  const current = settings.current || [];
  return {added:board.units.filter(id => !current.includes(id)),removed:current.filter(id => !board.units.includes(id))};
}

function traitBoardLocks(board,settings) {
  const owned = [...(settings.current || []),...settings.required];
  return board.units.filter(id => units[id].unlock && !owned.includes(id));
}

function traitGoalLabel(board,settings) {
  const target = settings.mode === "smeech" ? 9 : settings.target;
  return (target ? board.active + '/' + target + ' hệ' : board.active + ' hệ') + (settings.jazz ? ' · Jazz ' + board.jazz : '');
}

function traitComparison(settings) {
  const selected = (teamDraft.compare || []).map(i => teamDraft.boards[i]).filter(Boolean);
  if (!selected.length) return '';
  return '<section class="team-comparison" aria-label="So sánh hai khung"><div class="team-comparison-head"><h3>So sánh khung</h3>' +
    '<button type="button" data-team-clear-compare>Xóa chọn</button></div><div class="team-comparison-grid">' + selected.map(board => {
      const change = traitBoardChanges(board,settings);
      return '<div><b>' + esc(teamResultName(board)) + '</b><dl><div><dt>Mốc kích hoạt</dt><dd>' + traitGoalLabel(board,settings) + '</dd></div>' +
        '<div><dt>Cần mở thêm</dt><dd>' + traitBoardLocks(board,settings).length + ' tướng</dd></div><div><dt>Tướng 4 / 5 vàng+</dt><dd>' + board.spend[1] + ' / ' + board.spend[2] +
        '</dd></div>' + (settings.current?.length ? '<div><dt>Quân thay / thêm</dt><dd>' + change.removed.length + ' / ' + change.added.length + '</dd></div>' : '') +
        '<div><dt>Hàng trước</dt><dd>' + board.tank + ' đỡ đòn</dd></div></dl></div>';
    }).join('') + (selected.length === 1 ? '<p>Chọn thêm một khung để so sánh.</p>' : '') + '</div></section>';
}

function showTraitResults(boards,settings) {
  const section = document.getElementById('team-results');
  if (!section || !boards.length) return;
  const filter = teamDraft.resultFilter || "any";
  const visible = boards.map((board,index) => ({board,index})).filter(({board}) => filter === "any" || [filter,"hybrid"].includes(teamResultDamage(board,settings)));
  section.innerHTML = '<div class="team-gallery-heading"><div><p class="eyebrow">' + boards.length + ' KHUNG ĐỘI HÌNH</p><h2>Chọn khung hợp với bàn của bạn</h2>' +
    '<p>Bấm xem chi tiết hoặc chọn hai khung để so sánh.</p></div><div class="team-result-filters" role="group" aria-label="Lọc hướng kết quả">' +
    [["any","Tất cả"],["physical","Vật lý"],["magic","Phép"]].map(([key,label]) => '<button type="button" data-team-result-filter="' + key + '" aria-pressed="' +
      (filter === key) + '">' + label + '</button>').join('') + '</div>' +
    (boards[0].missing && settings.level < 10 ? '<div class="team-near-actions"><p>Chưa đủ yêu cầu với giới hạn hiện tại. Giữ lựa chọn và thử thêm một ô đội hình.</p>' +
      '<button type="button" class="btn" data-team-try-level="' + (settings.level + 1) + '">Thử cấp ' + (settings.level + 1) + '</button></div>' : '') +
    traitComparison(settings) + '<div class="team-gallery">' + visible.map(({board,index}) => {
      const changes = traitBoardChanges(board,settings), locked = traitBoardLocks(board,settings);
      return '<div class="team-direction-tile"><button type="button" class="team-preview team-direction-card" data-team-board="' + index + '" aria-controls="team-result-detail" aria-pressed="' +
        (teamDraft.activeBoard === index) + '"><span class="team-direction-head">' + portrait(board.core.carry || board.units[0],48) + '<span><b>' + esc(teamResultName(board)) +
        '</b><small>Cấp ' + board.level + ' · ' + (board.missing ? 'Cần nới điều kiện' : 'Đạt yêu cầu') + '</small></span></span>' +
        '<span class="team-goal-meter' + (board.missing ? ' is-incomplete' : '') + '">' + traitGoalLabel(board,settings) + '</span>' +
        '<span class="team-preview-roster" aria-label="' + esc(board.units.map(unitLabel).join(', ')) + '">' + board.units.map(id => portrait(id,29)).join('') + '</span>' +
        '<span class="team-trait-preview">' + board.activeTraits.slice(0,5).map(trait => '<span>' + esc(traitName(trait.id)) + ' ' + trait.count + '</span>').join('') + '</span>' +
        '<span class="team-direction-footer"><span>' + (settings.current?.length ? changes.removed.length + ' quân đổi · ' : '') + locked.length + ' cần mở · ' + board.tank +
        ' đỡ đòn</span><b>Xem bàn ↗</b></span></button><button type="button" class="team-compare-toggle" data-team-compare="' + index + '" aria-pressed="' +
        (teamDraft.compare || []).includes(index) + '">' + ((teamDraft.compare || []).includes(index) ? '✓ Đã chọn so sánh' : '+ So sánh') + '</button></div>';
    }).join('') + '</div>' + (!visible.length ? '<p class="empty">Chưa có khung khớp hướng đồ này. Đổi bộ lọc hoặc chọn hướng đồ rồi ghép lại.</p>' : '') + '<div id="team-result-detail" hidden></div>';
  showTraitResultDetail();
}

function traitMissingMarkup(board) {
  const names = {traits:"hệ",tank:"đỡ đòn",damage:"gây sát thương",price:"quân theo giá tối thiểu",forced:"đơn vị mốc hệ bắt buộc",emblems:"Ấn chưa gán",damageType:"hướng sát thương"};
  const missing = Object.entries(board.needs || {}).filter(([,n]) => n).map(([key,n]) => n + ' ' + names[key]);
  return missing.length ? '<p class="team-missing-note"><b>Chưa đạt:</b> ' + esc(missing.join(' · ')) + '. Thử tăng cấp, thêm Ấn hoặc nới giới hạn tướng.</p>' : '';
}

function showTraitResultDetail() {
  const panel = document.getElementById('team-result-detail'), index = teamDraft.activeBoard;
  const main = teamDraft.boards[index];
  if (!panel || index === null || !main) return;
  const settings = teamDraft.solved, after = teamDraft.plan.afters?.[index];
  const isAfter = teamDraft.resultPhase === "after" && after;
  const board = isAfter ? after : main;
  const boardSettings = isAfter ? {...settings,current:[...new Set([...(settings.current || []),...main.units,"da_smeech19"])]} : settings;
  panel.hidden = false;
  panel.innerHTML = '<div class="team-step-head"><div><p class="eyebrow">' + teamModeContent[settings.mode].title.toUpperCase() + '</p><h3 tabindex="-1">' +
    esc(teamResultName(main)) + '</h3></div><button type="button" class="team-detail-close" data-team-close-detail aria-label="Đóng chi tiết">×</button></div>' +
    (settings.mode === "smeech" ? '<div class="team-phase-tabs" role="group" aria-label="Trước và sau khi mở Smeech"><button type="button" data-team-result-phase="before" aria-pressed="' +
      !isAfter + '">1 · Bàn mở Smeech</button><button type="button" data-team-result-phase="after" aria-pressed="' + Boolean(isAfter) + '"' +
      (after ? '' : ' disabled') + '>2 · Sau khi mua Smeech</button></div><p class="team-stage-note">' +
      (isAfter ? 'Đã mở Smeech rồi mới đổi sang bàn này. Giữ chủ lực và tank của bàn mở; điều kiện 9 hệ đã hoàn thành.' :
        'Bày bàn này ở cấp 9 trở lên để mở. Smeech chưa được tính vào điều kiện của chính mình.') + '</p>' +
      (!after && !main.missing ? '<p class="team-field-note">Chưa có cách đưa Smeech vào mà giữ carry/tank và các giới hạn đã chọn. Thử nới số tướng 5 vàng+ hoặc Bắt buộc có.</p>' : '') : '') +
    traitMissingMarkup(board) + (isAfter ? teamMoves(main,after) : settings.current?.length ? teamMoves({units:settings.current},board) : '') +
    teamResultMarkup(board,boardSettings,isAfter ? 'Sau khi mua Smeech' : 'Bàn hoàn thiện · ' + teamResultName(board),true,"",false,isAfter ? "Đã mở Smeech" : "") +
    (settings.mode === "rank" ? teamRankReward(settings.target) : '') + '<div class="team-detail-actions"><button type="button" class="btn" data-team-use-current="' +
      (isAfter ? 'after' : 'before') + '">Dùng làm bàn đang có</button><span>Tìm tiếp một cách xoay từ khung này.</span></div>';
}

document.addEventListener("click",event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.teamRosterRole) {
    teamRosterFilter.picker = data.teamRosterRole;
    for (const choice of document.querySelectorAll('[data-team-roster-role]')) choice.setAttribute('aria-pressed',String(choice === button));
    document.querySelector('.team-roster-grid').innerHTML = teamRosterMarkup();
  }
  if (data.teamSetting === "target") {
    const peek = document.querySelector('[data-team-reward-peek]');
    if (peek) peek.innerHTML = teamRankReward(Number(data.value));
  }
  if (data.teamCompare !== undefined) {
    const index = Number(data.teamCompare), selected = teamDraft.compare || [];
    teamDraft.compare = selected.includes(index) ? selected.filter(i => i !== index) : [...selected.slice(-1),index];
    showTraitResults(teamDraft.boards,teamDraft.solved);
    document.querySelector('[data-team-compare="' + index + '"]').focus({preventScroll:true});
  }
  if (data.teamClearCompare !== undefined) { teamDraft.compare = []; showTraitResults(teamDraft.boards,teamDraft.solved); }
  if (data.teamResultPhase) { teamDraft.resultPhase = data.teamResultPhase; showTraitResultDetail(); }
  if (data.teamTryLevel) {
    const form = document.getElementById('team-builder-form');
    teamInput(form); teamDraft.options.level = Number(data.teamTryLevel); form.elements.level.value = data.teamTryLevel;
    for (const choice of document.querySelectorAll('[data-team-level]')) choice.setAttribute('aria-pressed',String(choice.dataset.teamLevel === data.teamTryLevel));
    invalidateTeamResults(); form.requestSubmit();
  }
  if (data.teamUseCurrent) {
    const board = data.teamUseCurrent === "after" ? teamDraft.plan.afters[teamDraft.activeBoard] : teamDraft.boards[teamDraft.activeBoard];
    teamDraft.picks.current = [...board.units];
    teamInput(document.getElementById('team-builder-form'));
    invalidateTeamResults();
    if (data.teamUseCurrent === "after") {
      teamDraft.mode = "jazz";
      teamDraft.options = {...teamDraft.options,level:board.level,jazz:Math.max(2,teamDraft.solved.jazz),target:0,planStyle:"keep"};
      location.hash = "#ghep-doi/jazz";
    }
    renderTeamBuilder(teamDraft.mode);
    teamMessage("Đã đặt bàn hiện tại. Bấm tìm khung để so sánh cách xoay tiếp.");
  }
});

document.addEventListener("change",event => {
  if (event.target.dataset.smeechGuFeng === "solver") {
    const grid = document.querySelector('.team-roster-grid');
    if (grid) grid.innerHTML = teamRosterMarkup();
  }
});
