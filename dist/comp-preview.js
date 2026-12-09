"use strict";

function tierPreviewUnit(id, gear = []) {
  const name = unitLabel(id);
  const info = [units[id].cost + " vàng",units[id].traits.map(traitName).join(" · "),unlockText(id)].filter(Boolean).join("\n");
  return '<div class="preview-unit"><a href="' + unitRoute(id) + '"' + sheetHintAttributes(name,info) + '>' +
    portrait(id,52) + '<span>' + esc(name) + '</span></a>' +
    (gear.length ? '<div class="preview-unit-gear">' + gear.map(record => tierPreviewItem(record,23)).join("") + '</div>' : "") + '</div>';
}

function tierPreviewItem(record,size) {
  const label = displayOption(record.kind,record.name);
  return '<a class="preview-item" href="' + itemRoute(record) + '" aria-label="' + esc(label) + '"' +
    sheetHintItemAttributes(record) + '>' + optionImage(record,size) + '</a>';
}

function tierPreviewMarkup(comp) {
  const lead = comp.carries.find(id => units[id]) || comp.roster[0].unit;
  const primary = compPrimary(comp.id);
  const branches = [[primary,"Bàn chính"],...(compGroups[primary] || [])];
  const goals = compStars(comp);
  const emblems = exampleEmblem(comp.id);
  const report = evaluate(teamBoard(comp,goals,emblems)).filter(trait => trait.active);
  const options = branches.length > 1 ? '<div class="preview-tabs" role="group" aria-label="Các bàn Flex">' + branches.map(([id,label]) =>
    '<button type="button" data-tier-preview-flex="' + esc(id) + '" aria-pressed="' + (id === comp.id) + '">' +
    esc(label) + '</button>').join("") + '</div>' : "";
  const traitsOn = report.map(({id,active,count}) => '<span tabindex="0"' +
    sheetHintAttributes(traitName(id),id === kda ? count + "★ trên bàn" : "Mốc " + active) +
    '>' + compTraitIcon(id) + '<b>' + active + '</b><span>' + esc(traitName(id)) + '</span></span>').join("");
  const core = comp.core.map(referenceItem).filter(Boolean);
  const priority = [...new Set(core.length ? core : comp.roster.filter(member => comp.carries.includes(member.unit))
    .flatMap(member => member.items.map(referenceForBoardItem)).filter(Boolean))].slice(0,5);
  const augments = [...new Set(comp.conditions.map(tag => referenceItem(tag.name)).filter(record => record?.kind === "augment"))].slice(0,6);
  const opener = conditionOpenerMarkup(comp);
  const lineup = [...comp.roster].sort((a,b) => a.position - b.position).map(member => {
    const emblem = emblems[member.unit] && referenceItem(traits[emblems[member.unit]].name + " Emblem");
    const gear = member.items.map(referenceForBoardItem).filter(Boolean);
    if (emblem && !gear.includes(emblem)) gear.unshift(emblem);
    return tierPreviewUnit(member.unit,gear.slice(0,3));
  }).join("");
  return '<section id="tier-preview" class="tier-preview" data-rank="' + esc(comp.tier) + '" aria-labelledby="tier-preview-title">' +
    '<header class="preview-head"><a class="preview-lead" href="' + unitRoute(lead) + '" aria-label="Hồ sơ ' + esc(unitLabel(lead)) + '">' +
    portrait(lead,66) + '</a><div class="preview-title"><h3 id="tier-preview-title" tabindex="-1">' + esc(comp.title) + '</h3>' +
    '<div>' + tierBadge(comp.tier) + '<span>' + esc(playbook.paces[comp.pace]) + ' · ' + esc(comp.damage) + '</span></div></div>' +
    '<div class="preview-actions">' + teamPlannerButton(comp.roster.map(member => member.unit),"Sao chép mã") +
    '<a class="btn primary" href="' + compDetailHash(comp) + '">Xem chi tiết <span aria-hidden="true">↗</span></a>' +
    '<button type="button" class="btn preview-close" data-close-tier-preview aria-label="Đóng xem nhanh">×</button></div></header>' +
    options + '<div class="preview-grid"><div class="preview-main"><div class="preview-lineup" aria-label="Tướng và đồ trên bàn mẫu">' + lineup +
    '</div><div class="preview-stage">' + boardMarkup(comp.roster,goals,emblems) + '</div></div>' +
    '<aside class="preview-side"><div class="preview-overview"><div class="preview-traits" aria-label="Tộc hệ kích hoạt">' + traitsOn + '</div>' +
    (comp.signal ? '<p>' + esc(comp.signal) + '</p>' : '') + '</div>' +
    (opener || "") +
    (priority.length ? '<div class="preview-support"><h4>' + (core.length ? 'Đồ ưu tiên' : 'Đồ chủ lực trên bàn') +
      '</h4><div class="preview-icons">' + priority.map(record => tierPreviewItem(record,32)).join("") + '</div></div>' : "") +
    (augments.length ? '<div class="preview-support"><h4>Lõi phù hợp</h4><div class="preview-icons">' + augments.map(record => tierPreviewItem(record,32)).join("") + '</div></div>' : "") +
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
