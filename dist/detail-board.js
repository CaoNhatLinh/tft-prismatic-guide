"use strict";

function compTraitIcon(id) {
  if (!traits[id]?.levels[0]) return "";
  return '<img class="comp-trait-icon" src="assets/trait-symbols.svg#' + encodeURIComponent(id) +
    '" width="18" height="18" alt="">';
}

function compBoardPicker(comp) {
  if (!comp.boards?.length) return "";
  const openingSmeech = comp.selectedStage === "smeech";
  let note = "";
  if (openingSmeech) {
    const {removed,added,note:extra} = comp.smeechPlan;
    const names = members => members.map(member => (member.copy ? "bản sao " : "") + unitLabel(member.unit)).join(", ");
    note = '<div class="sheet-stage-note"><p>Cất <strong>' + esc(names(removed)) +
      '</strong>. Thêm <strong>' + esc(names(added)) + '</strong>.</p>' + (extra ? '<p>' + esc(extra) + '</p>' : '') +
      '<p>Sau khi mua Smeech, quay lại đội hình đầy đủ rồi chỉnh ô muốn thay.</p></div>';
  }
  const picker = comp.boards.length > 1 ? '<div class="sheet-pair-picker" role="group" aria-label="Chọn nhánh đội hình">' +
    comp.boards.map(board => {
      const lead = board.carries[0] || board.roster[0].unit;
      return '<button type="button" data-comp-board="' + esc(board.key) +
        '" aria-pressed="' + (board.key === comp.selectedBoard) + '"' + sheetHintAttributes(board.label) + '>' +
        portrait(lead,24) + '<span>' + esc(board.label) + '</span></button>';
    }).join("") + '</div>' : "";
  if (comp.showBaseFirst && comp.levelNine) {
    if (openingSmeech && comp.smeechPlan.note) {
      note = '<div class="sheet-stage-note"><p>' + esc(comp.smeechPlan.note) + '</p></div>';
    }
    const stages = [["8","Bàn chuẩn"],["9","Lên 9 · Đổi tướng"]];
    if (comp.smeechPlan) stages.push(["smeech","Bàn mở Smeech"]);
    if (comp.selectedStage === "9" && comp.levelNine.note) {
      note = '<div class="sheet-stage-note"><p>' + esc(comp.levelNine.note) + '</p></div>';
    }
    const buttons = stages.map(([stage,label]) => '<button type="button" data-comp-stage="' + stage +
      '" aria-pressed="' + (comp.selectedStage === stage) + '">' + label + '</button>').join("");
    return '<div class="sheet-board-picker">' + picker +
      '<div class="sheet-special-picker" role="group" aria-label="Bàn theo giai đoạn">' + buttons + '</div>' + note + '</div>';
  }
  const opening = comp.smeechPlan ? '<button type="button" data-comp-stage="' +
    (openingSmeech ? 'full">Về đội hình đầy đủ' : 'smeech">Xem bàn mở Smeech') + '</button>' : "";
  const transition = comp.levelNine && comp.levelEightLabel ? '<button type="button" data-comp-stage="' +
    (comp.selectedStage === "8" ? 'full">Xem bàn hoàn thiện' : '8">' + esc(comp.levelEightLabel)) + '</button>' : "";
  const special = opening || transition ? '<div class="sheet-special-picker">' + transition + opening + '</div>' : "";
  return picker || special ? '<div class="sheet-board-picker">' + picker + special + note + '</div>' : "";
}

function tacticalCompBoard(comp, goals, emblems) {
  const board = teamBoard(comp,goals,emblems);
  const report = evaluate(board);
  const active = report.filter(trait => trait.active).sort((a,b) => Number(b.unique) - Number(a.unique));
  const inactive = report.filter(trait => !trait.active);
  const slots = boardSize(board);
  const heading = comp.selectedStage === "smeech" ? "Bàn mở Smeech" : "Bàn đấu";
  const count = comp.selectedStage === "smeech" ? ' · ' + countOrdinary(report) + '/9 hệ' : "";
  function traitList(rows) {
    return '<ul class="tactics-trait-list">' + rows.map(trait =>
      '<li>' + traitBadge(trait,{button:true,progress:true,className:"tactics-trait",highlight:true}) + '</li>').join("") + '</ul>';
  }
  function unitBadges(id) {
    const contributions = report.filter(trait => trait.members.includes(id));
    return '<span class="hex-traits" aria-hidden="true" data-unit-traits="' + esc(contributions.map(trait => trait.id).join(" ")) + '">' +
      contributions.map(trait => '<span title="" data-trait-rank="' + traitTier(trait) + '"' +
        traitHintAttributes(trait.id,trait) + '>' + compTraitIcon(trait.id) + '</span>').join("") + '</span>';
  }
  return '<section class="comp-tactics" aria-label="Tộc hệ và bàn đấu"><div class="tactics-layout">' +
    '<aside class="tactics-traits" aria-label="Tộc hệ của đội hình"><h3>Tộc hệ</h3><div class="trait-scroll">' +
    traitList(active) + (inactive.length ? '<details class="trait-inactive"><summary>Chưa đủ mốc (' +
      inactive.length + ')</summary>' + traitList(inactive) + '</details>' : '') + '</div></aside>' +
    '<section class="tactics-formation" aria-label="' + heading + '"><div class="formation-head"><h3>' + heading + '</h3>' +
    '<span>' + slots + ' ô' + count + '</span></div>' + compBoardMarkup(comp,goals,emblems,unitBadges) + '</section></div></section>';
}

document.addEventListener("click", event => {
  if (event.pointerType === "touch" && event.target.closest(".comp-tactics .hex-traits [data-sheet-hint-trait]")) {
    event.preventDefault();
    return;
  }
  const button = event.target.closest(".comp-tactics [data-board-trait]");
  if (!button) return;
  const board = button.closest(".comp-tactics");
  const selected = button.getAttribute("aria-pressed") !== "true";
  for (const item of board.querySelectorAll("[data-board-trait]")) {
    item.setAttribute("aria-pressed",String(selected && item === button));
  }
  for (const cell of board.querySelectorAll(".filled")) {
    const hasTrait = cell.querySelector(".hex-traits")?.dataset.unitTraits.split(" ").includes(button.dataset.boardTrait);
    cell.classList.toggle("trait-member",selected && hasTrait);
    cell.classList.toggle("trait-muted",selected && !hasTrait);
  }
});
