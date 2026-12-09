"use strict";

function compTraitIcon(id) {
  if (!traits[id]?.levels[0]) return "";
  return '<img class="comp-trait-icon" src="assets/trait-symbols.svg#' + encodeURIComponent(id) +
    '" width="18" height="18" alt="">';
}

function compBoardPicker(comp) {
  if (!comp.boards?.length) return "";
  const stages = [["8","Cấp 8"]];
  if (comp.levelNine) stages.push(["9","Cấp 9"]);
  if (comp.smeechPlan) stages.push(["smeech","Mở Smeech"]);
  let note = '<p>' + esc(comp.levelSeven) + '</p>';
  if (comp.selectedStage === "9") note = '<p>' + esc(comp.levelNine.note) + '</p>';
  if (comp.selectedStage === "smeech") {
    const {removed,added,note:extra} = comp.smeechPlan;
    const names = members => members.map(member => (member.copy ? "bản sao " : "") + unitLabel(member.unit)).join(", ");
    note = '<p><strong>Đổi ' + removed.length + ' ô.</strong> Cất ' + esc(names(removed)) +
      '. Thêm ' + esc(names(added)) + '.</p>' + (extra ? '<p>' + esc(extra) + '</p>' : '') +
      '<p>Sau khi mua Smeech, bày lại các cặp ở bàn cấp 9. Nếu muốn dùng Smeech, có thể đặt hắn vào ô bổ sung của cấp 9.</p>';
  }
  return '<div class="sheet-board-picker"><div class="sheet-pair-picker" role="group" aria-label="Chọn cặp tank và chủ lực">' +
    comp.boards.map(board => {
      const lead = board.carries[0] || board.roster[0].unit;
      return '<button type="button" data-comp-board="' + esc(board.key) +
        '" aria-pressed="' + (board.key === comp.selectedBoard) + '"' + sheetHintAttributes(board.label) + '>' +
        portrait(lead,24) + '<span>' + esc(board.label) + '</span></button>';
    }).join("") + '</div><div class="sheet-stage-picker" role="group" aria-label="Chọn giai đoạn bàn đấu">' +
    stages.map(([stage,label]) => '<button type="button" data-comp-stage="' + stage +
      '" aria-pressed="' + (stage === comp.selectedStage) + '">' + label + '</button>').join("") +
    '</div><div class="sheet-stage-note">' + note + '</div></div>';
}

function tacticalCompBoard(comp, goals, emblems) {
  const board = teamBoard(comp,goals,emblems);
  const report = evaluate(board);
  const active = report.filter(trait => trait.active).sort((a,b) => Number(b.unique) - Number(a.unique));
  const inactive = report.filter(trait => !trait.active);
  const slots = boardSize(board);
  const heading = comp.selectedStage === "smeech" ? "Bàn mở Smeech" : comp.selectedStage ? "Bàn cấp " + comp.selectedStage : "Bàn đấu cuối";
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
    '<span>' + slots + ' ô' + count + '</span></div>' + boardMarkup(comp.roster,goals,emblems,unitBadges) + '</section></div></section>';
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
