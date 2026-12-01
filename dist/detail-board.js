"use strict";

function compTraitIcon(id) {
  if (!traits[id]?.levels[0]) return "";
  return '<img class="comp-trait-icon" src="assets/trait-symbols.svg#' + encodeURIComponent(id) +
    '" width="18" height="18" alt="">';
}

function compTraitButton(trait, board) {
  const {id,count,active} = trait;
  const members = board.filter(member => units[member.id].traits.includes(id) || member.emblem === id);
  const next = traits[id].levels.find(level => level > count);
  const progress = active ? (next ? active + ' › ' + next : active + ' · Mốc cuối') : count + ' / ' + trait.threshold;
  const name = traitName(id);
  const memberNames = [...new Set(members.map(member => unitLabel(member.id)))].join(", ");
  return '<li><button class="tactics-trait" type="button" data-board-trait="' + esc(id) + '" aria-pressed="false" title="' +
    esc(memberNames) + '" aria-label="' + esc(name + ", " + count + " điểm. Tướng đóng góp: " + memberNames) + '">' +
    '<span class="trait-medal' + (trait.unique ? ' unique' : '') + '">' + compTraitIcon(id) + '</span>' +
    '<b class="trait-count">' + count + '</b><span class="trait-label"><strong>' + esc(name) + '</strong>' +
    '<small>' + (trait.unique ? 'Độc nhất' : progress) + '</small></span></button></li>';
}

function compBoardPicker(comp) {
  if (!comp.boards?.length) return "";
  return '<div class="sheet-board-picker"><div role="group" aria-label="Chọn cặp tank và chủ lực">' +
    comp.boards.map(board => '<button type="button" data-comp-board="' + esc(board.key) +
      '" aria-pressed="' + (board.key === comp.selectedBoard) + '">' + esc(board.label) + '</button>').join("") +
    '</div><p>' + esc(comp.levelSeven) + '</p></div>';
}

function tacticalCompBoard(comp, goals, emblems) {
  const board = teamBoard(comp,goals,emblems);
  const report = evaluate(board);
  const active = report.filter(trait => trait.active).sort((a,b) => Number(b.unique) - Number(a.unique));
  const inactive = report.filter(trait => !trait.active);
  const slots = boardSize(board);
  function traitList(rows) {
    return '<ul class="tactics-trait-list">' + rows.map(trait => compTraitButton(trait,board)).join("") + '</ul>';
  }
  function unitBadges(id) {
    const ids = [...new Set([...units[id].traits,emblems[id]])].filter(key => traits[key]?.levels[0]);
    return '<span class="hex-traits" aria-hidden="true" data-unit-traits="' + esc(ids.join(" ")) + '">' +
      ids.map(trait => '<span title="' + esc(traitName(trait)) + '">' + compTraitIcon(trait) + '</span>').join("") + '</span>';
  }
  return '<section class="comp-tactics" aria-label="Tộc hệ và bàn đấu"><div class="tactics-layout">' +
    '<aside class="tactics-traits" aria-label="Tộc hệ của đội hình"><h3>Tộc hệ</h3><div class="trait-scroll">' +
    traitList(active) + (inactive.length ? '<details class="trait-inactive"><summary>Chưa đủ mốc (' +
      inactive.length + ')</summary>' + traitList(inactive) + '</details>' : '') + '</div></aside>' +
    '<section class="tactics-formation" aria-label="Bàn đấu cuối"><div class="formation-head"><h3>Bàn đấu cuối</h3>' +
    '<span>' + slots + ' ô</span></div>' + boardMarkup(comp.roster,goals,emblems,unitBadges) + '</section></div></section>';
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-board-trait]");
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
