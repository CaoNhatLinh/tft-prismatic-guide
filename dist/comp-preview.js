"use strict";

function tierPreviewItem(record,size) {
  const label = displayOption(record.kind,record.name);
  return '<a class="preview-item" href="' + itemRoute(record) + '" aria-label="' + esc(label) + '"' +
    sheetHintItemAttributes(record) + '>' + optionImage(record,size) + '</a>';
}

function tierPreviewPortrait(id) {
  return '<span class="preview-hex cost-' + units[id].cost + '"><img src="' + esc(unitAvatar(id)) +
    '" alt="" width="128" height="128" loading="lazy" decoding="async"></span>' + (units[id].unlock ? portraitLockIcon() : '');
}

function tierPreviewUnit(id,{items = [],goal,itemLabel,lead = false} = {}) {
  const name = unitLabel(id);
  const gear = items.slice(0,3);
  const star = goal?.star;
  const label = [name,star && star + " sao",units[id].unlock && "Cần mở khóa"].filter(Boolean).join(" · ");
  return '<span class="preview-unit-piece"><span class="preview-unit-face"><a class="preview-unit-link' +
    (lead ? ' preview-lead' : '') + '" href="' + unitRoute(id) + '" aria-label="' + esc(label) + '"' +
    unitHintAttributes(id,{items:gear,star,itemLabel}) + '>' + tierPreviewPortrait(id) +
    (star ? '<b class="preview-stars' + (goal.priority === "optional" ? ' optional' : '') +
      '" aria-hidden="true">' + '★'.repeat(star) + '</b>' : '') + '</a>' +
    (gear.length ? '<span class="preview-unit-gear">' + gear.map(record =>
      record.original || record.source ? buildSlotIcon(record) : tierPreviewItem(record,22)).join("") + '</span>' : '') +
    '</span>' + (lead ? '' : '<span class="preview-unit-name">' + esc(name) + '</span>') + '</span>';
}

function tierPreviewEquipped(member,emblems) {
  const emblem = emblems[member.unit] && referenceItem(traits[emblems[member.unit]].name + " Emblem");
  const gear = member.items.map(id => referenceForBoardItem(id) || buildRecord(id.toLowerCase())).filter(Boolean);
  if (emblem && !gear.includes(emblem)) gear.unshift(emblem);
  return gear;
}

function tierPreviewSection(title,content,className = "") {
  return content ? '<section class="preview-section ' + className + '"><h4>' + title + '</h4>' + content + '</section>' : "";
}

function tierPreviewGear(comp) {
  const boardGear = comp.roster.flatMap(member => member.items.map(referenceForBoardItem));
  const core = comp.core.map(referenceItem).filter(Boolean);
  const priority = [...new Set(core.length ? core : boardGear.filter(Boolean))].slice(0,5);
  return tierPreviewSection("Đồ ưu tiên",priority.length ? '<ol class="preview-item-priority" aria-label="Thứ tự ưu tiên trang bị">' +
    priority.map((record,index) => '<li>' + (index ? '<span aria-hidden="true" class="preview-priority-arrow">→</span>' : '') +
      tierPreviewItem(record,30) + '</li>').join("") + '</ol>' : "");
}

function compAugmentRecords(comp) {
  const linked = window.TFT_FLOW_CONDITIONS.rows.filter(row => row.category === "augment" && row.teams[comp.id])
    .sort((a,b) => flowConditionRanks.indexOf(a.teams[comp.id][0]) - flowConditionRanks.indexOf(b.teams[comp.id][0]))
    .map(row => referenceById.get(row.id));
  const required = comp.requiredAugment && referenceEntry("augment",comp.requiredAugment);
  const curated = comp.conditions.map(tag => referenceEntry(tag.kind,tag.name) || referenceItem(tag.name));
  return [...new Map([required,...linked,...curated].filter(record => record?.kind === "augment").map(record => [record.id,record])).values()];
}

function tierPreviewAugments(comp) {
  const icons = compAugmentRecords(comp).slice(0,8);
  const setup = window.COMP_NOTES[comp.id]?.setup || [];
  const order = setup.length ? '<ol class="preview-augment-order" aria-label="Thứ tự chọn lõi">' +
    setup.map(tag => '<li data-setup="' + esc(tag) + '">' + esc(setupNames[tag] || tag) + '</li>').join("") + '</ol>' : "";
  return tierPreviewSection(icons.length ? "Lõi phù hợp" : "Ưu tiên lõi",
    (icons.length ? '<div class="preview-augment-icons">' + icons.map(record => tierPreviewItem(record,34)).join("") + '</div>' : "") +
    order,"preview-augments");
}

function tierPreviewRoster(comp,stars,emblems) {
  const extensions = previewLevelExtensions(comp);
  const isExtension = member => extensions.some(extra => member.unit === extra.unit && member.position === extra.position);
  return '<ul class="preview-roster" aria-label="Tướng trên bàn">' + comp.roster.filter(member => !isExtension(member)).map(member => {
    const goal = member.copy || member.requiredStar ? {star:member.star} : stars.get(member.unit);
    return '<li class="preview-roster-unit">' + tierPreviewUnit(member.unit,{items:tierPreviewEquipped(member,emblems),goal}) + '</li>';
  }).join("") + (extensions.length ? '<li class="preview-level-up" aria-label="Thêm ' +
    esc(extensions.map(member => unitLabel(member.unit)).join(", ")) + ' khi có ô trống"><b aria-hidden="true">+</b>' +
    extensions.map(member => tierPreviewUnit(member.unit,{items:tierPreviewEquipped(member,emblems),
      goal:comp.selectedStage === "9" ? stars.get(member.unit) : undefined})).join("") + '</li>' : '') + '</ul>';
}

function tierPreviewOpener(comp) {
  const opener = compOpener(comp);
  const slots = previewStarterSlots(comp,opener?.examples?.[comp.id] || opener?.slots || []);
  if (!slots.length) return "";
  const holders = previewStarterGear(comp,slots);
  const starter = '<div class="preview-flex">' + slots.map(id => {
    if (!units[id]) return traitBadge({id},{className:"preview-starter-trait"});
    const build = holders.get(id);
    return tierPreviewUnit(id,{items:build?.items,itemLabel:build?.suggested ? "Đồ giữ hộ gợi ý" : "Đồ đầu trận"});
  }).join("") + '</div>';
  return tierPreviewSection("Tướng mở đầu",starter);
}

function tierPreviewFlex(comp,branches,showExtension = true) {
  const authored = comp.levelNine?.flex;
  if (authored?.length && comp.selectedStage !== "9") return "";
  const swaps = authored?.length ? authored.map(({from,to,note}) => ({
    out:[from],in:[to],label:note,swapId:to
  })) : previewFlexReplacements(comp,branches,showExtension);
  if (!swaps.length) return "";
  const portraits = ids => ids.map(id => '<span class="preview-swap-portrait">' + tierPreviewPortrait(id) + '</span>').join("");
  const rows = swaps.slice(0,3).map(({out,in:incoming,branch,label,extra,swapId}) => {
    const additions = incoming.map(unitLabel).join(", ");
    const removals = out.map(unitLabel).join(", ");
    const instruction = !out.length ? "Thêm " + additions + " khi có ô trống" :
      extra ? "Rút " + removals + " rồi thêm " + additions + " khi có thêm 1 ô" :
      "Thay " + removals + " bằng " + additions;
    const detail = !out.length || branch || swapId ? label : "";
    const applied = Boolean(swapId && comp.substitutions.includes(swapId));
    const [main,small] = swapId && !applied ? [out,incoming] : [incoming,out];
    const action = applied ? "Đưa " + removals + " trở lại thay " + additions : instruction;
    const control = swapId ? ' data-board-swap="' + esc(swapId) + '" aria-pressed="' + applied + '"' : ' data-preview-swap-tip';
    const corner = small.length ? '<span class="preview-swap-out">' + portraits(small) + '</span>' : '';
    const plus = extra ? '<b class="preview-swap-more">+</b>' : '';
    return '<li class="preview-swap-row"><button type="button" class="preview-swap-open"' + control + ' aria-label="' +
      esc(action) + '"' + sheetHintAttributes(action,applied ? "" : detail) + '><span class="preview-swap-in" aria-hidden="true">' +
      portraits(main) + corner + plus + '</span></button></li>';
  }).join("");
  return tierPreviewSection("Flex",'<ul class="preview-swap-list">' + rows + '</ul>',"preview-swaps");
}

document.addEventListener("click",event => {
  const swap = event.target.closest("[data-preview-swap-tip]");
  if (swap) showSheetHint(swap);
});

document.addEventListener("keydown",event => {
  if (event.key !== "Escape" || !sheetHintAnchor?.hasAttribute("data-preview-swap-tip")) return;
  event.preventDefault();
  hideSheetHint();
},true);

function tierPreviewAlternates(comp,emblems) {
  const choices = compAlternateLoadouts(comp,emblems);
  if (!choices.length) return "";
  const card = ({unit,items,artifact,source,patch,url,suggested,situational,sample,note,minStar}) => {
    const label = suggested ? "Gợi ý kết hợp" : artifact ? "Bộ Tạo tác từ nguồn" : "Bộ thay thế từ nguồn";
    const provenance = [source,patch,Number.isFinite(sample) ? viCount.format(sample) + " ván" : ""].filter(Boolean);
    return '<li class="preview-alt-build' + (artifact ? ' preview-alt-artifact' : '') + '">' +
      tierPreviewUnit(unit,{items,itemLabel:label,goal:minStar ? {star:minStar} : undefined}) +
      (artifact ? '<span class="preview-alt-kind">Tạo tác' + (situational ? ' · Tình huống' : suggested ? ' · Gợi ý' : '') + '</span>' : '') +
      (url && source ? '<a class="preview-alt-source" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" title="' +
        esc([...provenance,note].filter(Boolean).join(" · ")) + '">' + esc(provenance.slice(0,2).join(" · ")) + ' ↗</a>' : '') + '</li>';
  };
  const list = rows => '<ul class="preview-alt-list">' + rows.map(card).join("") + '</ul>';
  const more = choices.length > 3 ? '<details class="preview-alt-more"><summary>Xem thêm (' + (choices.length - 3) + ')</summary>' +
    list(choices.slice(3)) + '</details>' : '';
  return tierPreviewSection("Alt Builds",list(choices.slice(0,3)) + more,"preview-alternates");
}

function tierPreviewAdvice(comp) {
  const phases = [["Đầu trận",comp.early],["Giữa trận",comp.mid],["Cuối trận",comp.late]].filter(([,note]) => note);
  const tip = comp.caution ? '<p class="preview-tip">' + esc(comp.caution) + '</p>' : "";
  const roadmap = phases.length ? '<ol class="preview-roadmap" aria-label="Lộ trình trong trận">' +
    phases.map(([stage,note]) => '<li><h5>' + stage + '</h5><p>' + esc(note) + '</p></li>').join("") + '</ol>' : "";
  return tierPreviewSection("Mẹo chơi",tip + roadmap,"preview-advice");
}

function tierPreviewMarkup(comp) {
  const lead = comp.carries.find(id => comp.roster.some(member => member.unit === id)) || comp.roster[0].unit;
  const branches = compBranchOptions(comp.id);
  const goals = compStars(comp);
  const stars = new Map(goals.map(goal => [goal.id,goal]));
  const emblems = exampleEmblem(comp.id);
  const board = teamBoard(comp,goals,emblems);
  const report = evaluate(board).filter(trait => trait.active)
    .sort((a,b) => Number(a.unique) - Number(b.unique) || b.active - a.active);
  const tabs = branches.length > 1 ? '<div class="preview-tabs" role="group" aria-label="Chọn đội hình">' + branches.map(([id,label]) => {
    const title = catalogueById[id].title;
    return '<button type="button" data-tier-preview-flex="' + esc(id) + '" aria-pressed="' + (id === comp.id) + '"' +
      (label !== title ? sheetHintAttributes(title,label) : '') + '>' + esc(title) + '</button>';
  }).join("") + '</div>' : "";
  const traitsOn = report.map(trait => traitBadge(trait,{compact:true})).join("");
  const utilities = tierPreviewOpener(comp) + tierPreviewGear(comp);
  const rail = tierPreviewFlex(comp,branches,false) + tierPreviewAlternates(comp,emblems);
  const leadGear = tierPreviewEquipped(comp.roster.find(member => member.unit === lead),emblems);
  return '<section id="tier-preview" class="tier-preview" data-rank="' + esc(comp.tier) + '" aria-labelledby="tier-preview-title">' +
    '<div class="preview-head">' + tabs + '<div class="preview-actions">' +
    teamPlannerButton(comp.roster.map(member => member.unit),"Sao chép mã") +
    '<a class="btn primary" href="' + compDetailHash(comp) + '">Xem chi tiết <span aria-hidden="true">↗</span></a>' +
    '<button type="button" class="btn preview-close" data-close-tier-preview aria-label="Đóng xem nhanh">×</button></div></div>' +
    '<div class="preview-grid"><aside class="preview-side" aria-label="Thông tin đội hình"><div class="preview-feature">' +
    '<span class="preview-tier-mark" aria-hidden="true">' + esc(comp.tier) + '</span>' +
    tierPreviewUnit(lead,{items:leadGear,goal:stars.get(lead),lead:true}) +
    '<div class="preview-title"><h3 id="tier-preview-title" tabindex="-1">' + esc(comp.title) + '</h3>' +
    '<div class="preview-meta">' + tierBadge(comp.tier) + compTierSourceMarkup(comp) + '<span>' + esc(playbook.paces[comp.pace]) + ' · ' + esc(comp.damage) + '</span></div></div>' +
    (traitsOn ? '<div class="preview-traits" aria-label="Tộc hệ kích hoạt">' + traitsOn + '</div>' : '') + '</div>' +
    tierPreviewAugments(comp) + (comp.signal ? '<p class="preview-signal">' + esc(comp.signal) + '</p>' : '') + '</aside>' +
    '<div class="preview-main">' + metaImpactPanel(comp) + tierPreviewRoster(comp,stars,emblems) +
    (utilities ? '<div class="preview-utilities">' + utilities + '</div>' : '') +
    '<div class="preview-formation"><section class="preview-stage" aria-label="Bàn đấu mẫu"><div class="preview-stage-head"><h4>Xếp bàn</h4><span>' +
    boardSize(board) + ' ô</span></div>' + compBoardMarkup(comp,goals,emblems) + '</section>' +
    (rail ? '<aside class="preview-board-rail" aria-label="Đổi tướng và trang bị">' + rail + '</aside>' : '') +
    tierPreviewAdvice(comp) + '</div></div></div></section>';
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
  ui.preview.board = anchor.dataset.previewBoard;
  const board = ui.preview.id === ui.preview.anchor ? ui.preview.board : undefined;
  const comp = compViewBoard(catalogueById[ui.preview.id],board,undefined,ui.preview.substitutions);
  anchor.closest(".comp-tier-row").insertAdjacentHTML("afterend",tierPreviewMarkup(comp));
}

document.addEventListener("keydown",event => {
  if (event.defaultPrevented || event.key !== "Escape" || !event.target.closest("#tier-preview")) return;
  event.preventDefault();
  $("#tier-preview [data-close-tier-preview]")?.click();
});
