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

function tierPreviewUnit(id) {
  const name = unitLabel(id);
  const needsUnlock = units[id].unlock ? " · Cần mở khóa" : "";
  return '<a class="preview-unit-link" href="' + unitRoute(id) + '" aria-label="' + esc(name + needsUnlock) + '"' +
    sheetHintAttributes(name,unlockText(id)) + '>' + tierPreviewPortrait(id) +
    '<span class="preview-unit-name">' + esc(name) + '</span></a>';
}

function tierPreviewSection(title,content,className = "") {
  return content ? '<section class="preview-section ' + className + '"><h4>' + title + '</h4>' + content + '</section>' : "";
}

function tierPreviewGear(comp) {
  const boardGear = comp.roster.flatMap(member => member.items.map(referenceForBoardItem));
  const core = comp.core.map(referenceItem).filter(Boolean);
  const priority = [...new Set(core.length ? core : boardGear.filter(Boolean))].slice(0,5);
  return tierPreviewSection("Đồ ưu tiên",priority.length ? '<ol class="preview-item-priority" aria-label="Thứ tự ưu tiên trang bị">' +
    priority.map(record => '<li>' + tierPreviewItem(record,30) + '</li>').join("") + '</ol>' : "");
}

function tierPreviewAugments(comp) {
  const linked = window.TFT_FLOW_CONDITIONS.rows.filter(row => row.category === "augment" && row.teams[comp.id])
    .sort((a,b) => flowConditionRanks.indexOf(a.teams[comp.id][0]) - flowConditionRanks.indexOf(b.teams[comp.id][0]))
    .map(row => referenceById.get(row.id));
  const curated = comp.conditions.map(tag => referenceItem(tag.name));
  const icons = [...new Set([...linked,...curated].filter(record => record?.kind === "augment"))].slice(0,8);
  const setup = window.COMP_NOTES[comp.id]?.setup || [];
  const order = setup.length ? '<ol class="preview-augment-order" aria-label="Thứ tự chọn lõi">' +
    setup.map(tag => '<li data-setup="' + esc(tag) + '">' + esc(setupNames[tag] || tag) + '</li>').join("") + '</ol>' : "";
  return tierPreviewSection(icons.length ? "Lõi phù hợp" : "Ưu tiên lõi",
    (icons.length ? '<div class="preview-augment-icons">' + icons.map(record => tierPreviewItem(record,34)).join("") + '</div>' : "") +
    order,"preview-augments");
}

function tierPreviewRoster(comp,goals,emblems) {
  const stars = new Map(goals.map(goal => [goal.id,goal]));
  const current = new Set(comp.roster.map(member => member.unit));
  const levelUp = comp.levelNine?.roster.filter(member => !current.has(member.unit)) || [];
  return '<ul class="preview-roster" aria-label="Tướng trên bàn">' + comp.roster.map(member => {
    const {unit,items,copy,requiredStar} = member;
    const goal = copy || requiredStar ? {star:member.star} : stars.get(unit);
    const emblem = emblems[unit] && referenceItem(traits[emblems[unit]].name + " Emblem");
    const gear = items.map(referenceForBoardItem).filter(Boolean);
    if (emblem && !gear.includes(emblem)) gear.unshift(emblem);
    return '<li class="preview-roster-unit">' + tierPreviewUnit(unit) +
      (goal ? '<b class="preview-stars' + (goal.priority === "optional" ? " optional" : "") + '" aria-label="' + goal.star +
        ' sao">' + '★'.repeat(goal.star) + '</b>' : '') +
      (gear.length ? '<div class="preview-unit-gear">' + gear.slice(0,3).map(record => tierPreviewItem(record,22)).join("") +
        '</div>' : '') + '</li>';
  }).join("") + (levelUp.length ? '<li class="preview-level-up" aria-label="Thêm ở cấp 9"><b>Cấp 9</b>' +
    levelUp.map(member => tierPreviewUnit(member.unit)).join("") + '</li>' : '') + '</ul>';
}

function tierPreviewOpener(comp) {
  const opener = compOpener(comp);
  const slots = opener && (opener.examples?.[comp.id] || opener.slots);
  const starter = slots?.length ? '<div class="preview-flex">' + slots.map(id => units[id] ?
    tierPreviewUnit(id) : traitBadge({id},{className:"preview-starter-trait"})).join("") + '</div>' : "";
  return tierPreviewSection("Tướng mở đầu",starter);
}

function tierPreviewFlex(comp,branches) {
  const current = new Set((comp.levelNine?.roster || comp.roster).map(member => member.unit));
  const replacements = (window.COMP_NOTES[comp.id]?.variants || []).filter(variant => variant.flex).flatMap(variant => variant.in);
  const alternative = branches.filter(([id]) => id !== comp.id && catalogueById[id])
    .flatMap(([id]) => compWithBoard(catalogueById[id]).roster.map(member => member.unit));
  const flex = [...new Set([...replacements,...alternative])].filter(id => units[id] && !current.has(id)).slice(0,5);
  return tierPreviewSection("Tướng flex",flex.length ? '<div class="preview-flex">' + flex.map(tierPreviewUnit).join("") + '</div>' : "");
}

function tierPreviewAlternates(comp) {
  const source = compLoadoutSources[comp.id]?.units;
  if (!source) return "";
  const roster = new Map(comp.roster.map(member => [member.unit,member]));
  const holders = [...new Set([...comp.carries,...Object.keys(source)])].filter(id => source[id] && roster.has(id));
  const buildKey = ids => [...ids].sort().join("|");
  const choices = [];
  for (const unit of holders) {
    const equipped = roster.get(unit).items.map(id => referenceForBoardItem(id)?.id || id.toLowerCase());
    const shown = new Set([buildKey(equipped)]);
    for (const [mode,slots] of Object.entries(source[unit])) {
      if ((mode !== "bis" && !mode.startsWith("alt")) || slots.length !== 3) continue;
      const items = slots.map(slot => slot.map(buildRecord).find(record => record?.image || record?.original));
      if (items.some(record => !record)) continue;
      const artifact = items.some(record => record.kind === "artifact");
      if (mode === "bis" && !artifact) continue;
      const key = buildKey(items.map(record => record.id || record.original.toLowerCase()));
      if (shown.has(key)) continue;
      shown.add(key);
      choices.push({unit,items,artifact,mode});
    }
  }
  const ordinary = choices.find(row => !row.artifact);
  const artifact = choices.find(row => row.artifact && row.mode !== "bis") || choices.find(row => row.artifact);
  const otherHolder = choices.find(row => row.unit !== ordinary?.unit && row.unit !== artifact?.unit);
  const featured = [...new Set([ordinary,artifact,otherHolder,...choices].filter(Boolean))].slice(0,3);
  if (!featured.length) return "";
  return tierPreviewSection("Đồ thay thế",'<ul class="preview-alt-list">' + featured.map(({unit,items,artifact}) =>
    '<li class="preview-alt-build' + (artifact ? ' preview-alt-artifact' : '') + '">' + tierPreviewUnit(unit) +
    (artifact ? '<span class="preview-alt-kind">Tạo tác</span>' : '') + '<div class="preview-alt-items">' +
    items.map(record => record.original || record.source ? buildSlotIcon(record) : tierPreviewItem(record,24)).join("") +
    '</div></li>').join("") + '</ul>',"preview-alternates");
}

function tierPreviewAdvice(comp) {
  const phases = [["Đầu trận",comp.early],["Giữa trận",comp.mid],["Cuối trận",comp.late]].filter(([,note]) => note);
  const tip = comp.caution ? '<p class="preview-tip">' + esc(comp.caution) + '</p>' : "";
  const roadmap = phases.length ? '<ol class="preview-roadmap" aria-label="Lộ trình trong trận">' +
    phases.map(([stage,note]) => '<li><h5>' + stage + '</h5><p>' + esc(note) + '</p></li>').join("") + '</ol>' : "";
  return tierPreviewSection("Mẹo chơi",tip + roadmap,"preview-advice");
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
  const tabs = branches.length > 1 ? '<div class="preview-tabs" role="group" aria-label="Các bàn Flex">' + branches.map(([id,label]) =>
    '<button type="button" data-tier-preview-flex="' + esc(id) + '" aria-pressed="' + (id === comp.id) + '">' +
    esc(label) + '</button>').join("") + '</div>' : "";
  const traitsOn = report.map(trait => traitBadge(trait,{compact:true})).join("");
  const utilities = tierPreviewOpener(comp) + tierPreviewGear(comp) + tierPreviewFlex(comp,branches);
  return '<section id="tier-preview" class="tier-preview" data-rank="' + esc(comp.tier) + '" aria-labelledby="tier-preview-title">' +
    '<div class="preview-head">' + tabs + '<div class="preview-actions">' +
    teamPlannerButton(comp.roster.map(member => member.unit),"Sao chép mã") +
    '<a class="btn primary" href="' + compDetailHash(comp) + '">Xem chi tiết <span aria-hidden="true">↗</span></a>' +
    '<button type="button" class="btn preview-close" data-close-tier-preview aria-label="Đóng xem nhanh">×</button></div></div>' +
    '<div class="preview-grid"><aside class="preview-side" aria-label="Thông tin đội hình"><div class="preview-feature">' +
    '<span class="preview-tier-mark" aria-hidden="true">' + esc(comp.tier) + '</span>' +
    '<a class="preview-lead" href="' + unitRoute(lead) + '" aria-label="Hồ sơ ' + esc(unitLabel(lead)) + '">' +
    tierPreviewPortrait(lead) + '</a><div class="preview-title"><h3 id="tier-preview-title" tabindex="-1">' + esc(comp.title) + '</h3>' +
    '<div class="preview-meta">' + tierBadge(comp.tier) + '<span>' + esc(playbook.paces[comp.pace]) + ' · ' + esc(comp.damage) + '</span></div></div>' +
    (traitsOn ? '<div class="preview-traits" aria-label="Tộc hệ kích hoạt">' + traitsOn + '</div>' : '') + '</div>' +
    tierPreviewAugments(comp) + (comp.signal ? '<p class="preview-signal">' + esc(comp.signal) + '</p>' : '') + '</aside>' +
    '<div class="preview-main">' + tierPreviewRoster(comp,goals,emblems) +
    (utilities ? '<div class="preview-utilities">' + utilities + '</div>' : '') +
    '<div class="preview-formation"><section class="preview-stage" aria-label="Bàn đấu mẫu"><div class="preview-stage-head"><h4>Xếp bàn</h4><span>' +
    boardSize(board) + ' ô</span></div>' + compBoardMarkup(comp,goals,emblems) + '</section>' + tierPreviewAlternates(comp) + '</div>' +
    tierPreviewAdvice(comp) + '</div></div></section>';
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
  if (event.defaultPrevented || event.key !== "Escape" || !event.target.closest("#tier-preview")) return;
  event.preventDefault();
  $("#tier-preview [data-close-tier-preview]")?.click();
});
