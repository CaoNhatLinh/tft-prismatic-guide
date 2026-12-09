"use strict";

function tierPreviewItem(record,size) {
  const label = displayOption(record.kind,record.name);
  return '<a class="preview-item" href="' + itemRoute(record) + '" aria-label="' + esc(label) + '"' +
    sheetHintItemAttributes(record) + '>' + optionImage(record,size) + '</a>';
}

function tierPreviewGear(comp,emblems) {
  const core = [...new Set(comp.core.map(referenceItem).filter(Boolean))].slice(0,5);
  if (core.length) {
    return '<section class="preview-section"><h4>Đồ ưu tiên</h4><div class="preview-icons">' +
      core.map(record => tierPreviewItem(record,29)).join("") + '</div></section>';
  }
  const equipped = comp.roster.filter(member => member.items.length || emblems[member.unit]);
  const holders = [...new Set([...comp.carries,...equipped.map(member => member.unit)])]
    .map(id => equipped.find(member => member.unit === id)).filter(Boolean).slice(0,3);
  if (!holders.length) return "";
  return '<section class="preview-section"><h4>Đồ chủ lực</h4><div class="preview-builds">' +
    holders.map(({unit,items}) => {
      const gear = items.map(referenceForBoardItem).filter(Boolean);
      const emblem = emblems[unit] && referenceItem(traits[emblems[unit]].name + " Emblem");
      if (emblem && !gear.includes(emblem)) gear.unshift(emblem);
      if (!gear.length) return "";
      const name = unitLabel(unit);
      return '<div class="preview-build"><a href="' + unitRoute(unit) + '"' + sheetHintAttributes(name) + '>' +
        portrait(unit,38) + '<b>' + esc(name) + '</b></a><div class="preview-icons">' +
        gear.slice(0,3).map(record => tierPreviewItem(record,26)).join("") + '</div></div>';
    }).join("") + '</div></section>';
}

function tierPreviewMarkup(comp) {
  const lead = comp.carries.find(id => units[id]) || comp.roster[0].unit;
  const primary = compPrimary(comp.id);
  const branches = [[primary,"Bàn chính"],...(compGroups[primary] || [])];
  const goals = compStars(comp);
  const emblems = exampleEmblem(comp.id);
  const board = teamBoard(comp,goals,emblems);
  const report = evaluate(board).filter(trait => trait.active)
    .sort((a,b) => Number(a.unique) - Number(b.unique) || b.active - a.active);
  const options = branches.length > 1 ? '<div class="preview-tabs" role="group" aria-label="Các bàn Flex">' + branches.map(([id,label]) =>
    '<button type="button" data-tier-preview-flex="' + esc(id) + '" aria-pressed="' + (id === comp.id) + '">' +
    esc(label) + '</button>').join("") + '</div>' : "";
  const traitsOn = report.map(({id,active,count}) => '<span tabindex="0"' +
    sheetHintAttributes(traitName(id),id === kda ? count + "★ trên bàn" : "Mốc " + active) +
    '>' + compTraitIcon(id) + '<span>' + esc(traitName(id)) + '</span><b>' + active + '</b></span>').join("");
  const augments = [...new Set(comp.conditions.map(tag => referenceItem(tag.name)).filter(record => record?.kind === "augment"))].slice(0,6);
  return '<section id="tier-preview" class="tier-preview" data-rank="' + esc(comp.tier) + '" aria-labelledby="tier-preview-title">' +
    '<header class="preview-head"><a class="preview-lead" href="' + unitRoute(lead) + '" aria-label="Hồ sơ ' + esc(unitLabel(lead)) + '">' +
    portrait(lead,60) + '</a><div class="preview-title"><h3 id="tier-preview-title" tabindex="-1">' + esc(comp.title) + '</h3>' +
    '<div>' + tierBadge(comp.tier) + '<span>' + esc(playbook.paces[comp.pace]) + ' · ' + esc(comp.damage) + '</span></div></div>' +
    '<div class="preview-actions">' + teamPlannerButton(comp.roster.map(member => member.unit),"Sao chép mã") +
    '<a class="btn primary" href="' + compDetailHash(comp) + '">Xem chi tiết <span aria-hidden="true">↗</span></a>' +
    '<button type="button" class="btn preview-close" data-close-tier-preview aria-label="Đóng xem nhanh">×</button></div></header>' +
    options + '<div class="preview-grid"><section class="preview-stage" aria-label="Bàn đấu mẫu">' +
    '<div class="preview-stage-head"><h4>Bàn đấu</h4><span>' + boardSize(board) + ' ô</span></div>' +
    boardMarkup(comp.roster,goals,emblems) + '</section><aside class="preview-side" aria-label="Thông tin đội hình">' +
    (comp.signal ? '<p class="preview-signal">' + esc(comp.signal) + '</p>' : '') +
    (traitsOn ? '<section class="preview-section"><h4>Tộc hệ</h4><div class="preview-traits">' + traitsOn + '</div></section>' : '') +
    tierPreviewGear(comp,emblems) +
    (conditionOpenerMarkup(comp) || "") +
    (augments.length ? '<section class="preview-section"><h4>Lõi phù hợp</h4><div class="preview-icons">' +
      augments.map(record => tierPreviewItem(record,27)).join("") + '</div></section>' : "") +
    '</aside></div></section>';
}

function renderTierPreview() {
  const grid = $("#catalogue-grid");
  if (!grid) return;
  hideSheetHint();
  $("#tier-preview",grid)?.remove();
  const buttons = [...grid.querySelectorAll("[data-tier-preview]")];
  const anchor = buttons.find(button => button.dataset.tierPreview === ui.preview?.anchor);
  for (const button of buttons) {
    button.setAttribute("aria-expanded",String(button === anchor));
    if (button === anchor) button.setAttribute("aria-controls","tier-preview");
    else button.removeAttribute("aria-controls");
  }
  if (!anchor) return;
  const comp = compWithBoard(catalogueById[ui.preview.id]);
  anchor.closest(".comp-tier-row").insertAdjacentHTML("afterend",tierPreviewMarkup(comp));
}

document.addEventListener("keydown",event => {
  if (event.key !== "Escape" || !event.target.closest("#tier-preview")) return;
  event.preventDefault();
  $("#tier-preview [data-close-tier-preview]")?.click();
});
