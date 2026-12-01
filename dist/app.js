"use strict";

const { units, traits, entries, items } = window.TFT_DATA;
const playbook = window.PLAYBOOK;
const $ = (selector, parent = document) => parent.querySelector(selector);
const normalize = (value = "") => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/[’']/g, "'");
const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
const split = (value = "") => value ? value.split("|") : [];
const sourceFilters = { cn:"Nguồn Trung Quốc", pro:"Tuyển thủ / MXH", casita:"La Casita", flow:"TFT Flow" };
const grades = { S:0, A:1, B:2, C:3, D:4 };
const categories = { emblem:"Ấn", artifact:"Tạo tác", augment:"Lõi", gear:"Trang bị", radiant:"Đồ ánh sáng" };
const unitIds = Object.keys(units);
const unitArtWidth = 176;
const unitArtHeight = 78;
const unitLabel = (id) => id.includes("akalikda") ? "Akali (K/DA)" : id.includes("akali_truedamage") ? "Akali (True Damage)" : id === "da_wukong19" ? "Ngộ Không" : units[id]?.name ?? id;
const byName = new Map(unitIds.flatMap(id => [[normalize(unitLabel(id)), id], [normalize(id), id]]));
byName.set("wukong", unitIds.find(id => units[id].name === "Wukong"));
byName.set("akali true damage", unitIds.find(id => id.includes("akali_truedamage")));
const unitId = name => byName.get(normalize(name));
const traitId = name => Object.keys(traits).find(id => traits[id].name === name);
const traitName = id => playbook.traitVi[traits[id]?.name] || traits[id]?.name || id;
const itemName = name => playbook.itemVi[name] || referenceItem(name)?.vi || name;
const displayOption = (category, name) => {
  if (category === "emblem") {
    const trait = name.replace(/ Emblem$/i, "");
    return "Ấn " + (playbook.traitVi[trait] || (trait.toLowerCase() === "illbeats" ? "Illbeats" : trait));
  }
  return category === "augment" ? (referenceEntry(category,name)?.vi || name) : itemName(name);
};

initializeReference();

function parseBoard(board) {
  return split(board).map(position => {
    const [name, placement] = position.split("@");
    const [hex, itemNames = ""] = placement.split(":");
    return { unit:unitId(name), position:Number(hex), items:itemNames.split(",").filter(Boolean).map(name => boardItem("DA_" + name)) };
  });
}

const guideDetails = Object.fromEntries(playbook.guides.map(row => {
  const [id, title, damage, carries, signal, early, mid, late, caution, pivot, requirement] = row.split("~");
  return [id, { title, damage, carries:split(carries).map(unitId), signal, early, mid, late, caution, pivot:split(pivot), requirement }];
}));
const catalogue = [...entries.map(entry => ({...entry,family:"flow"})), ...playbook.extra.map(entry => ({
  ...entry, roster:entry.roster || parseBoard(entry.board), conditions:entry.conditions || [], core:entry.core || [], curated:!entry.family
}))].map(entry => ({
  ...entry, ...guideDetails[entry.id],
  sources:[...new Set([...(entry.sourceKeys || []),...(playbook.sourceRefs[entry.id] || [])])].map(key => playbook.socialSources[key]),
  sourceRank:playbook.sourceRanks[entry.id],
  baseTier:entry.tier, tier:playbook.tierAdjustments[entry.id] || entry.tier
}));
const catalogueById = Object.fromEntries(catalogue.map(entry => [entry.id, entry]));
const sortTier = (a,b) => grades[a.tier] - grades[b.tier] || (a.curated ? 1 : 0) - (b.curated ? 1 : 0) || a.title.localeCompare(b.title,"vi");
catalogue.sort(sortTier);
const allTierCounts = Object.fromEntries(Object.keys(grades).map(tier => [tier,catalogue.filter(entry => entry.tier === tier).length]));
const allPresets = Object.fromEntries(playbook.smeech.map(preset => [preset.id, preset]));
const unitList = [...unitIds].sort((a,b) => unitLabel(a).localeCompare(unitLabel(b),"vi"));
const keyTraits = ["Jazz","Hyperpop","Ionic Spark","Classical","K/DA","Beach Pop","Rock","True Damage","Pentakill","Heartsteel","Gu Feng","EDM"].map(traitId);
const emblemTraits = Object.keys(traits).filter(id => !traits[id].tags.includes("unique") && !["Mystical Instrument","Collab","EDM","Gu Feng","R&B","Encore","Trickshot"].includes(traits[id].name)).sort((a,b) => traitName(a).localeCompare(traitName(b),"vi"));
const kda = traitId("K/DA");
const requiredTraits = 9;

function makeState(id, star = 1, emblem = "") {
  return { id, star, emblem };
}
function presetBoard(preset) {
  return split(preset.units).map(name => makeState(unitId(name), preset.stars?.[name], traitId(preset.emblems?.[name])));
}
function boardSize(board) {
  return board.reduce((total, member) => total + (units[member.id].name === "Baron Nashor" ? 2 : 1), 0);
}
function evaluate(board, collab = []) {
  const tally = new Map();
  const collabId = traitId("Collab");
  const variable = new Set(collab);
  for (const member of board) {
    const native = units[member.id].traits;
    const counts = new Set([...native, member.emblem]);
    if (variable.has(member.id)) counts.add(collabId);
    for (const id of counts) {
      if (!traits[id] || !traits[id].levels[0]) continue;
      tally.set(id, (tally.get(id) || 0) + (id === kda ? member.star : 1));
    }
  }
  return [...tally.entries()].map(([id, count]) => {
    const trait = traits[id];
    const threshold = trait.levels[0];
    const active = [...trait.levels].reverse().find(level => level <= count) ?? 0;
    return { id, count, threshold, active, unique:trait.tags.includes("unique") };
  }).sort((a,b) => Number(a.unique) - Number(b.unique) || Number(Boolean(b.active)) - Number(Boolean(a.active)) || b.count - a.count || traitName(a.id).localeCompare(traitName(b.id),"vi"));
}
const countOrdinary = (report) => report.filter(trait => trait.active && !trait.unique).length;
function exampleEmblem(id) {
  const example = { ...allPresets[id]?.emblems, ...catalogueById[id]?.emblems };
  return Object.fromEntries(Object.entries(example).map(([name, trait]) => [unitId(name),traitId(trait)]));
}
function teamBoard(comp) {
  const emblems = exampleEmblem(comp.id);
  const levels = new Map(compStars(comp).filter(goal => goal.priority === "main" || goal.priority === "upgrade")
    .map(goal => [goal.id,goal.star]));
  return comp.roster.map(row => makeState(row.unit,levels.get(row.unit) || row.star,emblems[row.unit]));
}
const teamTraits = comp => evaluate(teamBoard(comp));

function selectedTraitLabels(comp) {
  return teamTraits(comp).filter(t => t.active && !t.unique)
    .sort((a,b) => (keyTraits.includes(b.id) ? 1 : 0) - (keyTraits.includes(a.id) ? 1 : 0) || b.active - a.active)
    .map(t => t.active + " " + traitName(t.id));
}
function activeUnlocks(comp) {
  return comp.roster.filter(row => units[row.unit].unlock).map(row => row.unit);
}
function unlockText(id) {
  const info = units[id];
  return playbook.unlockVi[unitLabel(id)] || playbook.unlockVi[info.name] || info.unlock?.parts.join(" · ") || "";
}
function readStars() {
  try {
    const value = JSON.parse(localStorage.getItem("prismatic-favorites") || "[]");
    return new Set(Array.isArray(value) ? value : []);
  } catch { return new Set(); }
}
const favorite = readStars();
const ui = {
  page:"", detail:null, smeechChoice:0, filter:{ text:"",tier:"",pace:"",damage:"",source:"",favorite:false,smeech:false },
  flexKind:"gear", flexQuery:"", flexTier:"", flexRarity:"", flexChosen:new Set(), flexAll:false, builder:{ preset:playbook.smeech[0].id, board:presetBoard(playbook.smeech[0]), level:9, collab:new Set(), locked:"", status:"" },
  unlockSearch:"", unlockCost:"", armory:{unitQuery:"",cost:"",kind:"gear",itemQuery:"",tier:"",rarity:""}
};
const getView = () => $("#view");
const dialog = $("#comp-detail");

function favoriteToggle(id, button) {
  if (favorite.has(id)) favorite.delete(id); else favorite.add(id);
  try { localStorage.setItem("prismatic-favorites",JSON.stringify([...favorite])); } catch { /* use in-memory state */ }
  button.setAttribute("aria-pressed",String(favorite.has(id)));
  button.setAttribute("aria-label",favorite.has(id) ? "Bỏ lưu " + catalogueById[id].title : "Lưu " + catalogueById[id].title);
  button.textContent = favorite.has(id) ? "★" : "☆";
  if (ui.page === "doi-hinh" && ui.filter.favorite && dialog.open === false) renderCatalogueResults();
}
function option(value, label, current = "") {
  return '<option value="' + esc(value) + '"' + (String(current) === String(value) ? ' selected' : '') + '>' + esc(label) + '</option>';
}
function pageHeading(kicker, title, subtitle) {
  return '<header class="sub-head"><p class="eyebrow"><span class="eyebrow-line"></span>' + esc(kicker) + '</p><h2>' + esc(title) + '</h2><p class="subtitle">' + esc(subtitle) + '</p></header>';
}
function searchInput(id, value, placeholder) {
  return '<label class="search-field"><span class="search-icon" aria-hidden="true">⌕</span><input id="' + id + '" type="search" value="' + esc(value) + '" aria-label="' + esc(placeholder) + '" placeholder="' + esc(placeholder) + '"></label>';
}
function chip(label, attr, value, active = false, extra = "") {
  return '<button type="button" class="chip ' + extra + '" ' + attr + '="' + esc(value) + '" aria-pressed="' + active + '">' + esc(label) + '</button>';
}
function cover(id) {
  return '<span class="cover-frame">' + portrait(id,unitArtWidth) + '<small>' + esc(unitLabel(id)) + '</small></span>';
}
function tierBadge(tier) { return '<span class="tier ' + tier + '" aria-label="Tier ' + tier + '">' + tier + '</span>'; }
function markButton(comp) {
  const saved = favorite.has(comp.id);
  return '<button class="mark" type="button" data-mark="' + comp.id + '" aria-label="' + (saved ? 'Bỏ lưu ' : 'Lưu ') + esc(comp.title) + '" aria-pressed="' + saved + '">' + (saved ? '★' : '☆') + '</button>';
}
function compCard(comp, matchText = "") {
  const roster = [...new Set([...comp.carries, ...comp.roster.map(row => row.unit)])].filter(Boolean).slice(0,3);
  const tags = selectedTraitLabels(comp).slice(0,2);
  const goals = compStars(comp).filter(row => row.priority === "main").slice(0,2);
  const hasSmeech = usesSmeech(comp);
  const source = comp.sources[0];
  return '<article class="comp"><button class="card-main" type="button" data-open="' + comp.id + '">' +
    '<span class="card-title-row">' + tierBadge(comp.tier) + '<span><span class="card-title">' + esc(comp.title) + '</span><span class="card-meta"><span>' + esc(playbook.paces[comp.pace]) + '</span><span>' + esc(comp.damage) + '</span>' +
    (comp.ceiling && comp.ceiling !== comp.tier ? '<span title="Tiềm năng khi có điều kiện phù hợp">Trần ' + esc(comp.ceiling) + '</span>' : '') + '</span></span></span>' +
    '<span class="comp-cover">' + roster.map(cover).join("") + '</span>' +
    '<span class="card-desc">' + esc(matchText || comp.signal) + '</span></button>' +
    '<div class="card-foot"><div class="card-tags">' + tags.map(tag => '<span class="tag">' + esc(tag) + '</span>').join("") +
    goals.map(({id,star}) => '<span class="tag star-tag">' + esc(unitLabel(id)) + ' ' + star + '★</span>').join("") +
    (hasSmeech ? '<button class="tag lime tag-button" type="button" data-open-smeech="' + comp.id + '">Smeech</button>' : '') + (comp.requirement ? '<span class="tag warn">Có điều kiện</span>' : '') + (source ? '<span class="tag origin" title="' + esc(source.name) + '">' + esc(source.kind === "cn" ? source.platform + " · Trung Quốc" : source.name.split(" · ")[0]) + '</span>' : '') + '</div>' + markButton(comp) + '</div></article>';
}
function isReroll(comp) { return comp.pace.startsWith("reroll"); }
function renderCatalogue() {
  const f = ui.filter;
  getView().innerHTML = '<section class="view-section"><header class="section-head"><div><h2>Đội hình mùa 19</h2><p>Tier tham khảo PBE · Bấm vào bài để xem đội hình, trang bị và nguồn gốc.</p></div><span class="quiet">01/12/2026 · PBE</span></header>' +
    '<div class="control-panel"><div class="filter-line">' + searchInput("comp-search",f.text,"Tìm tướng, tộc/hệ hoặc đội hình") +
    '<select class="field" id="pace" aria-label="Nhịp lên cấp">' + option("","Mọi nhịp lên cấp",f.pace) + option("reroll","Reroll",f.pace) + ["fast8","fast9","fast10"].map(pace => option(pace,playbook.paces[pace],f.pace)).join("") + '</select>' +
    '<select class="field" id="damage" aria-label="Loại sát thương">' + option("","Mọi loại sát thương",f.damage) + ["AD","AP","Hỗn hợp"].map(t => option(t,t,f.damage)).join("") + '</select>' +
    '<button class="btn" type="button" data-clear-catalogue>Đặt lại</button></div>' +
    '<div class="tier-bar"><span class="filter-label">Tier</span>' + [["","Tất cả"], ...Object.keys(grades).map(tier => [tier,tier + " · " + allTierCounts[tier]])].map(([tier,label]) => chip(label,"data-tier",tier,f.tier === tier)).join("") +
    chip("Smeech","data-catalogue-toggle","smeech",f.smeech,"action") + chip("★ Đã lưu","data-catalogue-toggle","favorite",f.favorite,"action") +
    '<select class="field source-filter" id="source" aria-label="Nguồn đội hình">' + option("","Tất cả nguồn",f.source) +
    Object.entries(sourceFilters).map(([key,label]) => option(key,label,f.source)).join("") + '</select></div></div>'  +
    '<div class="list-heading"><span id="catalogue-count" aria-live="polite"></span><a href="https://tftflow.com/tier-list/" target="_blank" rel="noopener">Cách đọc tier</a></div><div id="catalogue-grid" class="card-grid"></div></section>';
  renderCatalogueResults();
}
function renderCatalogueResults() {
  const { text,tier,pace,damage,source,smeech,favorite:onlySaved } = ui.filter;
  const terms = normalize(text.trim()).split(/\s+/).filter(Boolean);
  const comps = catalogue.filter(comp => {
    if (tier && comp.tier !== tier || damage && comp.damage !== damage || pace && (pace === "reroll" ? !isReroll(comp) : comp.pace !== pace)) return false;
    if ((onlySaved && !favorite.has(comp.id)) || (smeech && !usesSmeech(comp))) return false;
    if (source && comp.family !== source && !comp.sources.some(entry => entry.kind === source)) return false;
    const searchable = normalize([comp.title,comp.signal,...comp.sources.map(source => source.name),...comp.roster.flatMap(row => [unitLabel(row.unit),units[row.unit].name,row.unit === "da_baronnashor19" ? "3ron" : "",...units[row.unit].traits.map(id => traitName(id)),...units[row.unit].traits.map(id => traits[id]?.name)])].join(" "));
    return terms.every(term => searchable.includes(term));
  });
  $("#catalogue-count").innerHTML = '<strong>' + comps.length + '</strong> / ' + catalogue.length + ' đội hình';
  $("#catalogue-grid").innerHTML = comps.length ? comps.map(comp => compCard(comp)).join("") : '<p class="empty">Không có đội hình khớp bộ lọc.</p>';
}


function portrait(id, width = 38) {
  const unit = units[id];
  const height = Math.round(width * unitArtHeight / unitArtWidth);
  const frame = "portrait cost-" + unit.cost;
  const image = '<img class="' + (unit.unlock ? "portrait-art" : frame) + '" src="' + esc(unit.image) + '" alt="" width="' + width + '" height="' + height + '" loading="lazy">';
  if (!unit.unlock) return image;
  return '<span class="' + frame + ' portrait-locked" style="--portrait-width:' + width + 'px" role="img" aria-label="Cần mở khóa" title="' +
    esc(unlockText(id) || "Cần mở khóa trong trận") + '">' + image + portraitLockIcon() + '</span>';
}

function portraitLockIcon() {
  return '<svg class="portrait-lock-icon" aria-hidden="true" focusable="false" viewBox="0 0 20 20" fill="none">' +
    '<path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" stroke="currentColor" stroke-width="2"/>' +
    '<rect x="4" y="8.5" width="12" height="9" rx="1.5" fill="currentColor"/>' +
    '<path d="M10 11.5v3" stroke="#20172d" stroke-width="2" stroke-linecap="round"/></svg>';
}
function itemIcon(id) {
  const item = items[id];
  if (!item) return "";
  const label = esc(itemName(item.name));
  return item.image ? '<img src="' + item.image + '" alt="' + label + '" title="' + label + '" width="17" height="17">' : "";
}

function boardMarkup(comp,goals) {
  const positions = new Map(comp.roster.map(member => [member.position,member]));
  const emblems = exampleEmblem(comp.id);
  const stars = new Map(goals.map(row => [row.id,row]));
  return '<div class="arena" aria-label="Sơ đồ xếp đội, hàng trước đến hàng sau">' +
    Array.from({length:4}, (_, row) => '<div class="arena-row">' + Array.from({length:7},(_,col) => {
      const member = positions.get(row * 7 + col);
      if (!member) return '<div class="hex empty-hex" aria-hidden="true"></div>';
      const id = member.unit;
      const badge = stars.get(id);
      const emblem = emblems[id] && referenceItem(traits[emblems[id]].name + " Emblem");
      const gear = (emblem ? optionImage(emblem,15) : "") + member.items.map(itemIcon).join("");
      const starMark = badge ? '<span class="hex-stars ' + (badge.priority === "optional" ? "optional" : "") + '">' + badge.star + '★</span>' : "";
      return '<a class="hex filled" href="' + unitRoute(id) + '" title="' + esc(unitLabel(id) + (badge ? " · Mục tiêu " + badge.star + "★" : "")) + '">' + portrait(id,60) +
        '<small class="hex-name">' + esc(unitLabel(id)) + '</small>' +
        (gear || starMark ? '<div class="hex-meta">' + (gear ? '<span class="hex-items">' + gear + '</span>' : "") + starMark + '</div>' : "") + '</a>';
    }).join("") + '</div>').join("") + '</div>';
}

function unlockRow(id, links = false) {
  const unit = units[id];
  const related = links ? catalogue.filter(comp => activeUnlocks(comp).includes(id)).slice(0,3) : [];
  const level = unit.unlock.level || (unit.name === "Rakan" ? 8 : 0);
  return '<article class="unlock-row">' + portrait(id,56) + '<div><div class="unlock-name"><a class="unlock-unit-link" href="' + unitRoute(id) + '">' + esc(unitLabel(id)) + '</a>' +
    '<span class="tag">' + unit.cost + ' vàng</span>' + (level ? '<span class="tag">Cấp ' + level + '+</span>' : '') +
    (unit.name === "Seraphine" ? '<span class="tag warn">Trước chợ 2-4</span>' : '') + '</div>' +
    '<p>' + esc(unlockText(id)) + '</p>' +
    (related.length ? '<div class="compact-links">' + related.map(comp => '<button type="button" class="text-btn" data-open="' + comp.id + '">' + esc(comp.title) + '</button>').join("") + '</div>' : '') + '</div></article>';
}

function detailItems(comp) {
  const emblems = exampleEmblem(comp.id);
  const stocked = comp.roster.filter(member => member.items.length || emblems[member.unit]);
  if (!stocked.length) return '<p class="subtitle">Xem gợi ý đồ trong lộ trình bên dưới.</p>';
  return '<div class="equipment-list">' + stocked.map(member => {
    const id = member.unit;
    const equipped = member.items.map(referenceForBoardItem).filter(Boolean);
    const emblem = emblems[id] && referenceItem(traits[emblems[id]].name + " Emblem");
    const swaps = compItemSwaps(id,member.items);
    const special = member.items.filter(key => !referenceForBoardItem(key) && items[key]);
    return '<article class="equipment-row"><a class="equipment-unit" href="' + unitRoute(id) + '">' + portrait(id,34) +
      '<b>' + esc(unitLabel(id)) + '</b></a><div class="equipment-items">' +
      [...(emblem ? [emblem] : []),...equipped].map(record => itemLink(record,24)).join("") +
      special.map(key => '<span class="item-link">' + itemIcon(key) + esc(itemName(items[key].name)) + '</span>').join("") + '</div>' +
      (swaps.length ? '<details class="gear-swaps"><summary>Nếu thiếu đồ</summary>' + loadoutList(swaps) + '</details>' : '') + '</article>';
  }).join("") + '</div>';
}

function openDetail(id, jumpToSmeech = false) {
  const comp = catalogueById[id];
  if (!comp) return;
  ui.detail = id;
  ui.smeechChoice = 0;
  const currentUnlocks = activeUnlocks(comp);
  const showSmeech = usesSmeech(comp);
  const tags = selectedTraitLabels(comp);
  const goals = compStars(comp);
  const teamText = comp.roster.map(row => unitLabel(row.unit)).join(", ");
  const cost = boardSize(comp.roster.map(row => makeState(row.unit)));
  $("#detail-body").innerHTML =
    '<header class="detail-head">' + tierBadge(comp.tier) + '<div><p class="eyebrow">' + esc(playbook.paces[comp.pace] + " · " + comp.damage) + '</p>' +
    '<h2 id="detail-title">' + esc(comp.title) + '</h2></div><div class="detail-tools">' + markButton(comp) +
    '<button type="button" class="btn close" data-close aria-label="Đóng đội hình">×</button></div></header>' +
    '<div class="detail-scroll"><div class="detail-intro"><p>' + esc(comp.signal) + '</p>' +
    (comp.requirement ? '<p class="callout warn"><strong>Điều kiện</strong> ' + esc(comp.requirement) + '</p>' : '') + '</div>' +
    '<div class="detail-grid"><section><div class="block-head"><h3>Bàn đấu cuối</h3><span class="tag">' + cost + ' ô</span></div>' +
    boardMarkup(comp,goals) + '<p class="roster-text">' + esc(teamText) + '</p>' +
    '<div class="pill-row">' + tags.map(tag => '<span class="tag">' + esc(tag) + '</span>').join("") + '</div>' +
    '<div class="detail-actions"><button class="btn" type="button" data-copy="' + id + '">Sao chép tên tướng</button>' +
    (showSmeech ? '<button class="btn primary" type="button" data-jump-smeech>Bàn mở Smeech</button>' : '') + '<span id="copy-status" class="subtitle" role="status"></span></div></section>' +
    '<section><div class="block-head"><h3>Trang bị gợi ý</h3></div>' + detailItems(comp) + '</section></div>' +
    (showSmeech ? '<section class="detail-section smeech-inline" id="detail-smeech" aria-labelledby="smeech-title"></section>' : '') +
    goalMarkup(goals) + conditionPanel(comp) +
    '<section class="detail-section"><h3>Lộ trình trong trận</h3><div class="plan-grid">' +
    [["Đầu trận",comp.early],["Giữa trận",comp.mid],["Cuối trận",comp.late]].map(([title,note]) => '<div><h4>' + title + '</h4><p>' + esc(note) + '</p></div>').join("") + '</div>' +
    '<p class="callout"><strong>Lưu ý</strong> ' + esc(comp.caution) + '</p></section>' +
    (currentUnlocks.length ? '<section class="detail-section"><h3>Tướng cần mở khóa</h3><div class="unlock-list">' + currentUnlocks.map(id => unlockRow(id)).join("") + '</div></section>' : '') +
    '<section class="detail-section"><h3>Hướng xoay</h3><div class="compact-links">' + comp.pivot.map(pivot => '<button class="btn" type="button" data-open="' + pivot + '">' + esc(catalogueById[pivot].title) + '</button>').join("") + '</div></section>' +
    referenceMarkup(comp) + '</div>';
  if (showSmeech) renderInlineSmeech(comp);
  if (!dialog.open) dialog.showModal();
  $(".detail-scroll").scrollTop = 0;
  $(".close",dialog).focus();
  if (jumpToSmeech) focusSmeech();
}

async function copyTeam(id, button) {
  const text = catalogueById[id].roster.map(row => unitLabel(row.unit)).join(", ");
  try {
    if (!navigator.clipboard?.writeText) {
      const field = document.createElement("textarea");
      field.value = text;
      field.className = "clipboard-proxy";
      dialog.append(field);
      try {
        field.select();
        if (!document.execCommand("copy")) throw new Error("copy");
      } finally {
        field.remove();
        button.focus();
      }
    } else {
      await navigator.clipboard.writeText(text);
    }
    if (ui.detail === id) $("#copy-status").textContent = "Đã sao chép.";
  } catch {
    if (ui.detail === id) $("#copy-status").textContent = "Có thể bôi đen dòng tên tướng dưới bàn đấu và sao chép.";
  }
}

const flexOptions = new Map();
function linkOption(kind,name,id,explanation = "") {

  const key = referenceKey(kind,name);
  const info = referenceByKey.get(key);
  const entry = flexOptions.get(key) || { ...info,key,kind,name:info?.name || name,matches:new Set(),explanation:"" };
  entry.matches.add(id);
  if (explanation) entry.explanation = explanation;
  flexOptions.set(key,entry);
}
for (const line of playbook.flex) {
  const [kind,name,note,keys] = line.split("~");
  for (const id of split(keys)) linkOption(kind,name,id,note);
}
for (const comp of catalogue) {
  for (const tag of comp.conditions) {
    if (tag.name === "Required Condition Icon") continue;
    linkOption(referenceItem(tag.name)?.kind || tag.kind,tag.name,comp.id);
  }
  for (const gear of comp.core) {
    const record = referenceItem(gear);
    if (record) linkOption(record.kind,record.name,comp.id);
  }
  const emblems = exampleEmblem(comp.id);
  for (const member of comp.roster) {
    for (const id of member.items) {
      const record = referenceForBoardItem(id);
      if (record) linkOption(record.kind,record.name,comp.id);
    }
    const emblem = emblems[member.unit];
    if (emblem) linkOption("emblem",traits[emblem].name + " Emblem",comp.id);
  }
}
for (const record of referenceByKey.values()) {
  if (categories[record.kind] && !flexOptions.has(record.key)) flexOptions.set(record.key,{...record,matches:new Set(),explanation:""});
}
buildLoadouts();
for (const record of flexOptions.values()) record.rank = sourceRanking(record);

function renderFlex() {
  getView().innerHTML = '<section class="subview">' +
    pageHeading("LINH HOẠT TRONG TRẬN","Xoay bài theo đồ","Chọn món bạn đang có để xem bài phù hợp.") +
    '<div class="flex-layout"><div class="module"><div class="block-head"><h3>Đồ và lõi đang có</h3><button class="btn" type="button" data-clear-flex>Xóa lựa chọn</button></div>' +
    '<div class="tier-bar option-tabs">' + Object.entries(referenceKinds).map(([kind,title]) => chip(title,"data-flex-tab",kind,ui.flexKind === kind)).join("") + '</div>' +
    '<div class="armory-filter-grid ' + (ui.flexKind === "augment" ? 'with-rarity' : '') + '">' +
    searchInput("flex-search",ui.flexQuery,"Tìm theo tên tiếng Việt hoặc tiếng Anh") +
    '<select class="field" id="flex-tier" aria-label="Tier đồ và lõi">' + rankOptions(ui.flexTier) + '</select>' +
    (ui.flexKind === "augment" ? '<select class="field" id="flex-rarity" aria-label="Bậc lõi">' + rarityOptions(ui.flexRarity) + '</select>' : '') +
    '</div>' + referenceTierHelp() + '<div class="option-grid ranked-flex" id="options-list"></div></div>' +
    '<aside class="module flex-selection"><h3>Đã chọn</h3><div id="selected-options"></div></aside></div>' +
    '<div class="block-head flex-result-title"><div><h3>Hướng chơi gợi ý</h3><p class="subtitle" id="flex-count" aria-live="polite"></p></div><label class="label-toggle"><input type="checkbox" id="flex-all"' + (ui.flexAll ? ' checked' : '') + '> Khớp toàn bộ</label></div><div class="card-grid" id="flex-results"></div></section>';
  renderFlexOptions();
  renderFlexResults();
}

function renderFlexOptions() {
  const choices = findMatchingOptions(ui.flexKind,ui.flexQuery,ui.flexTier,ui.flexKind === "augment" ? ui.flexRarity : "");
  $("#options-list").innerHTML = galleryMarkup(choices,true);
}

function renderFlexResults() {
  const selected = [...ui.flexChosen].map(key => flexOptions.get(key));
  $("#selected-options").innerHTML = selected.length ? '<ul class="selection-list">' + selected.map(cond =>
    '<li><div>' + optionImage(cond,25) + '<strong>' + esc(displayOption(cond.kind,cond.name)) + '</strong><span class="tag">' + categories[cond.kind] + '</span><button class="text-btn" type="button" data-flex-option="' + esc(cond.key) + '" aria-label="Bỏ chọn ' + esc(displayOption(cond.kind,cond.name)) + '">×</button></div>' +
    (cond.explanation ? '<p>' + esc(cond.explanation) + '</p>' : '') + '</li>').join("") + '</ul>' :
    '<p class="subtitle">Chưa có lựa chọn. Bạn có thể chọn nhiều nhóm cùng lúc.</p>';
  const matches = selected.length ? catalogue.map(comp => ({ comp,hits:selected.filter(cond => cond.matches.has(comp.id)) })).filter(rec => ui.flexAll ? rec.hits.length === selected.length : rec.hits.length) :
    ["ionic-jazz","classical-jhin","choreographer-ahri"].map(id => ({ comp:catalogueById[id],hits:[] }));
  matches.sort((a,b) => b.hits.length - a.hits.length || sortTier(a.comp,b.comp));
  $("#flex-count").textContent = selected.length ? matches.length + (ui.flexAll ? " bài khớp toàn bộ lựa chọn" : " bài có ít nhất một lựa chọn phù hợp") : "Ba hướng dễ giữ đồ khi chưa chốt";
  $("#flex-results").innerHTML = matches.length ? matches.map(({comp,hits}) => compCard(comp,hits.length ?
    "Hợp " + hits.length + "/" + selected.length + " · " + hits.map(e => displayOption(e.kind,e.name)).join(", ") : "")).join("") :
    '<p class="empty">Chưa có bài phù hợp. Có thể thử đồ khác hoặc mở toàn bộ đội hình.</p>';
}


const lockedIds = unitList.filter(id => Boolean(units[id].unlock)).sort((a,b) => units[a].cost - units[b].cost || unitLabel(a).localeCompare(unitLabel(b),"vi"));
const currentBoard = () => ui.builder.board;
function changePreset(id, variant = 0) {
  const comp = catalogueById[id];
  if (!comp) return;
  const options = smeechProposals(comp);
  const choice = options[variant] || options[0];
  if (!choice) return;
  ui.builder = { board:choice.board.map(member => ({...member})), preset:id, level:9, collab:new Set(), status:"", plan:choice };
}
function builderUnitOptions(selection = "") {
  const occupied = new Set(currentBoard().map(member => member.id));
  return unitList.filter(id => !occupied.has(id) && unitLabel(id) !== "Smeech")
    .map(id => option(id,unitLabel(id) + " · " + units[id].cost + " vàng",selection)).join("");
}
function builderRow(member) {
  const id = member.id;
  const memberName = unitLabel(id);
  const variantTraits = emblemTraits.filter(key => !units[id].traits.includes(key));
  const marked = ui.builder.collab.has(id);
  return '<article class="builder-unit">' + portrait(id,45) + '<div class="builder-unit-name"><b>' + esc(memberName) + '</b><small>' +
    units[id].traits.filter(id => traits[id]).map(traitName).map(esc).join(" · ") + '</small></div>' +
    '<select class="field mini-select" data-member-stars="' + id + '" aria-label="Số sao của ' + esc(memberName) + '">' +
    [1,2,3,4].map(count => option(count,count + "★",member.star)).join("") + '</select>' +
    '<select class="field emblem-select" data-member-emblem="' + id + '" aria-label="Ấn của ' + esc(memberName) + '">' +
    option("","Chọn ấn",member.emblem) + variantTraits.map(key => option(key,traitName(key),member.emblem)).join("") + '</select>' +
    '<button type="button" class="text-btn" data-remove-unit="' + id + '" aria-label="Xóa ' + esc(memberName) + '">×</button>' +
    (!units[id].traits.includes(traitId("Collab")) ? '<label class="collab-toggle"><input type="checkbox" data-member-collab="' + id + '"' + (marked ? ' checked' : '') + '> Collab trong ván</label>' : '') + '</article>';
}
function builderSuggestions(normal) {
  const board = currentBoard();
  const level = ui.builder.level;
  const space = level - boardSize(board);
  if (space < 1 || normal >= requiredTraits) return "";
  const seen = new Set(board.map(member => member.id));
  const picks = unitList.filter(id => !seen.has(id) && unitLabel(id) !== "Smeech" && (space > 1 || unitLabel(id) !== "Baron Nashor"))
    .map(id => ({ id, gain:countOrdinary(evaluate([...board,makeState(id)],ui.builder.collab)) - normal }))
    .filter(pick => pick.gain > 0)
    .sort((a,b) => b.gain - a.gain || Number(Boolean(units[a.id].unlock)) - Number(Boolean(units[b.id].unlock)) || units[a.id].cost - units[b.id].cost)
    .slice(0,5);
  return picks.length ? '<div class="suggestions"><h4>Tướng có thể kích thêm hệ</h4><div class="pill-row">' +
    picks.map(({id,gain}) => '<button class="chip" type="button" data-suggest-unit="' + id + '">' + esc(unitLabel(id)) + ' · +' + gain + '</button>').join("") + '</div></div>' : "";
}
function renderBuilderResults() {
  const board = currentBoard();
  const level = ui.builder.level;
  const size = boardSize(board);
  const report = evaluate(board,ui.builder.collab);
  const normal = countOrdinary(report);
  const ready = normal >= requiredTraits && level >= 9 && size <= level;
  const explanation = size > level ? "Đội có nhiều ô hơn cấp đã chọn." : level < 9 ? "Cần ít nhất cấp 9 để mở Smeech." : normal >= requiredTraits ?
    "Đủ điều kiện tộc/hệ và cấp. Giữ đội hình này để hoàn tất trong trận." : "Cần kích thêm " + (requiredTraits - normal) + " hệ thường.";
  const standard = report.filter(trait => !trait.unique);
  const unique = report.filter(trait => trait.unique);
  $("#builder-roster").innerHTML = board.length ? board.map(builderRow).join("") : '<p class="empty">Bàn trống. Chọn một tướng hoặc một khung mẫu.</p>';
  $("#builder-progress").innerHTML = '<div class="block-head"><h3>Số hệ tính cho Smeech</h3><span class="tag ' + (ready ? "lime" : "warn") + '">' + (ready ? "Đủ điều kiện" : "Chưa đủ") + '</span></div>' +
    '<div class="big-count"><strong>' + normal + '</strong><span> / 9</span></div><progress max="9" value="' + Math.min(normal,9) + '" aria-label="Số hệ mở Smeech"></progress><p class="subtitle">' + esc(explanation) + '</p>' +
    '<p class="subtitle board-size">' + size + ' / ' + level + ' ô trên bàn</p>' +
    '<div class="computed-traits">' + standard.map(t => '<span class="tag ' + (t.active ? "lime" : "inactive") + '">' +
      esc(traitName(t.id)) + ' ' + (t.active ? t.active : t.count + "/" + t.threshold) + '</span>').join("") + '</div>' +
    (unique.length ? '<div class="unique-traits"><h4>Hệ độc nhất</h4><p class="subtitle">' + unique.map(t => esc(traitName(t.id))).join(" · ") + '</p></div>' : '') +
    builderSuggestions(normal);
  $("#add-unit").innerHTML = option("","Chọn tướng") + builderUnitOptions();
  $("#add-unit").disabled = size >= level;
  $("#add-unit-button").disabled = size >= level;
  $("#builder-status").textContent = ui.builder.status;
  const preset = allPresets[ui.builder.preset];
  $("#builder-note").textContent = ui.builder.plan ? "Mẫu của " + catalogueById[ui.builder.preset].title + ". " + describeSmeechChange(ui.builder.plan) : preset ? preset.hint : "Bạn đang thử bàn riêng. Có thể chỉnh số sao cho K/DA và đánh dấu các tướng Collab của ván.";
}
function renderUnlock(showBuilder) {
  const tabs = '<div class="reference-tabs" role="navigation" aria-label="Mở khóa">' +
    '<a class="ref-tab" href="#mo-khoa"' + (showBuilder ? '' : ' aria-current="page"') + '>Điều kiện mở khóa</a>' +
    '<a class="ref-tab" href="#mo-khoa/smeech"' + (showBuilder ? ' aria-current="page"' : '') + '>Bàn mở Smeech</a></div>';
  const heading = showBuilder
    ? pageHeading("MỞ KHÓA", "Bàn mở Smeech", "Thử khung cấp 9, điều chỉnh số sao và ấn để kích đủ 9 tộc hệ.")
    : pageHeading("MỞ KHÓA", "Điều kiện mở khóa tướng", "Tra nhiệm vụ và các đội hình dùng tướng đó.");
  getView().innerHTML = '<section class="subview">' + heading + tabs +
    (showBuilder ? builderPanel() : unlockPanel()) + '</section>';
  if (showBuilder) renderBuilderResults();
  else renderUnlockList();
}
function builderPanel() {
  return '<div class="module" id="smeech-builder"><div class="block-head"><h3>Xếp đội</h3><button type="button" class="btn" data-reset-board>Bàn trống</button></div>' +
  '<div class="preset-list">' + playbook.smeech.map(preset => chip(preset.label,"data-preset",preset.id,ui.builder.preset === preset.id)).join("") + '</div>' +
  '<p id="builder-note" class="subtitle"></p><div class="builder-layout"><div><div class="builder-controls">' +
  '<label>Cấp<select class="field" id="board-level">' + [7,8,9,10,11].map(n => option(n,"Cấp " + n,ui.builder.level)).join("") + '</select></label>' +
  '<form id="add-form"><label>Thêm tướng<select class="field" id="add-unit"></select></label><button type="submit" id="add-unit-button" class="btn primary">Thêm</button></form></div>' +
  '<p id="builder-status" class="subtitle" role="status"></p><div id="builder-roster" class="builder-roster"></div></div>' +
  '<aside id="builder-progress" class="builder-progress" aria-live="polite"></aside></div></div>';
}
function unlockPanel() {
  return '<div id="unit-unlocks" class="module unlock-module"><div class="block-head"><h3>Tra điều kiện mở khóa</h3><span class="tag">' + lockedIds.length + ' tướng</span></div><div class="unlock-controls">' +
    searchInput("unlock-search",ui.unlockSearch,"Tìm tên tướng hoặc nhiệm vụ") +
    '<select class="field" id="unlock-cost" aria-label="Giá tướng">' + option("","Mọi mức giá",ui.unlockCost) +
    [1,2,3,4,5,7].map(cost => option(cost,cost + " vàng",ui.unlockCost)).join("") + '</select></div>' +
    '<div id="unlock-results" class="unlock-list"></div></div>';
}
function renderUnlockList() {
  const query = normalize(ui.unlockSearch.trim());
  const matches = lockedIds.filter(id => (!ui.unlockCost || Number(ui.unlockCost) === units[id].cost) &&
    normalize(unitLabel(id) + " " + units[id].name + " " + unlockText(id)).includes(query));
  $("#unlock-results").innerHTML = matches.length ? matches.map(id => unlockRow(id,true)).join("") : '<p class="empty">Không tìm thấy tướng khớp bộ lọc.</p>';
}
function addBoardUnit(id) {
  if (!units[id] || currentBoard().some(member => member.id === id) || unitLabel(id) === "Smeech") return;
  const newBoard = [...currentBoard(),makeState(id)];
  if (boardSize(newBoard) > ui.builder.level) {
    $("#builder-status").textContent = "Bàn không còn đủ ô cho " + unitLabel(id) + ".";
    return;
  }
  ui.builder.board = newBoard;
  ui.builder.status = "Đã thêm " + unitLabel(id) + ".";
  renderBuilderResults();
  $("#add-unit").focus();
}

function renderTips() {
  getView().innerHTML = '<section class="subview">' +
    pageHeading("TỪ ĐẦU ĐẾN CUỐI TRẬN","Mẹo chơi và các hướng đi","Dùng các mốc dưới đây để quyết định ghép đồ, roll, lên cấp hoặc chuyển bài.") +
    '<div class="tip-grid">' + playbook.tips.map(([title,note]) => '<article class="module"><h3>' + esc(title) + '</h3><p>' + esc(note) + '</p></article>').join("") + '</div>' +
    '<div class="module route-module"><div class="block-head"><h3>Ba bài để tập xoay</h3><a class="btn" href="#xoay-bai">Chọn từ đồ của bạn</a></div>' +
    '<div class="card-grid">' + ["classical-jhin","jazz-kayle","choreographer-ahri"].map(id => compCard(catalogueById[id])).join("") + '</div></div></section>';
}

function route() {
  const segments = location.hash.replace(/^#/, "").split("/");
  const page = ["doi-hinh","xoay-bai","tra-cuu","mo-khoa","meo"].includes(segments[0]) ? segments[0] : "doi-hinh";
  ui.page = page;
  if (dialog.open) dialog.close();
  $("#home-hero").hidden = page !== "doi-hinh";
  document.querySelectorAll("[data-page]").forEach(link => {
    if (link.dataset.page === page) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  if (page === "doi-hinh") renderCatalogue();
  if (page === "xoay-bai") renderFlex();
  if (page === "tra-cuu") renderArmory(segments);
  if (page === "mo-khoa") {
    if (segments[1] === "smeech" && segments[2]) changePreset(segments[2],Number(segments[3]) || 0);
    renderUnlock(segments[1] === "smeech");
  }
  if (page === "meo") renderTips();
  const heading = getView().querySelector("h2");
  if (heading) document.title = heading.textContent + " · Prismatic Playbook";
  window.scrollTo(0,0);
}

document.addEventListener("click", e => {
  if (e.target.closest(".skip")) {
    e.preventDefault();
    $("#main").focus();
    return;
  }
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.open) { openDetail(d.open); return; }
  if (d.openSmeech) { openDetail(d.openSmeech,true); return; }
  if (d.useSmeech) {
    const next = "#mo-khoa/smeech/" + d.useSmeech + "/" + ui.smeechChoice;
    if (location.hash === next) route(); else location.hash = next;
    return;
  }
  if (d.jumpSmeech !== undefined) { focusSmeech(); return; }
  if (d.smeechVariant !== undefined) {
    ui.smeechChoice = Number(d.smeechVariant);
    renderInlineSmeech(catalogueById[ui.detail]);
    $("[data-smeech-variant='" + ui.smeechChoice + "']",dialog)?.focus();
    return;
  }
  if (d.mark) { favoriteToggle(d.mark,b); return; }
  if (d.close !== undefined) { dialog.close(); return; }
  if (d.copy) { void copyTeam(d.copy,b); return; }
  if (d.tier !== undefined) {
    ui.filter.tier = d.tier;
    document.querySelectorAll("[data-tier]").forEach(elem => elem.setAttribute("aria-pressed",String(elem === b)));
    renderCatalogueResults();
  }
  if (d.catalogueToggle) {
    ui.filter[d.catalogueToggle] = !ui.filter[d.catalogueToggle];
    b.setAttribute("aria-pressed",String(ui.filter[d.catalogueToggle]));
    renderCatalogueResults();
  }
  if (d.clearCatalogue !== undefined) {
    ui.filter = { text:"",tier:"",pace:"",damage:"",source:"",favorite:false,smeech:false };
    renderCatalogue();
    $("#comp-search").focus();
  }
  if (d.flexTab) {
    ui.flexKind = d.flexTab;
    ui.flexQuery = "";
    ui.flexTier = "";
    renderFlex();
    $('[data-flex-tab="' + d.flexTab + '"]').focus({preventScroll:true});
    return;
  }
  if (d.gearTab) {
    ui.armory.kind = d.gearTab;
    ui.armory.itemQuery = "";
    ui.armory.tier = "";
    renderEquipmentPicker($("#armory-view"));
    $('[data-gear-tab="' + d.gearTab + '"]').focus({preventScroll:true});
    return;
  }
  if (d.armoryReturn) {
    ui.armory.kind = d.armoryReturn;
    ui.armory.itemQuery = "";
    ui.armory.tier = "";
    location.hash = "#tra-cuu/mon";
    return;
  }
  if (d.pickForFlex) {
    const selected = flexOptions.get(d.pickForFlex);
    if (!selected) return;
    ui.flexChosen.add(selected.key);
    ui.flexKind = selected.kind;
    ui.flexQuery = "";
    ui.flexTier = "";
    location.hash = "#xoay-bai";
    return;
  }
  if (d.flexOption) {
    if (ui.flexChosen.has(d.flexOption)) ui.flexChosen.delete(d.flexOption); else ui.flexChosen.add(d.flexOption);
    renderFlexOptions();
    renderFlexResults();
    document.querySelectorAll("#options-list [data-flex-option]").forEach(elem => { if (elem.dataset.flexOption === d.flexOption) elem.focus({preventScroll:true}); });
  }
  if (d.clearFlex !== undefined) {
    ui.flexChosen.clear();
    renderFlexOptions();
    renderFlexResults();
  }
  if (d.preset) {
    changePreset(d.preset);
    $("#board-level").value = "9";
    document.querySelectorAll("[data-preset]").forEach(elem => elem.setAttribute("aria-pressed",String(elem === b)));
    renderBuilderResults();
  }
  if (d.resetBoard !== undefined) {
    ui.builder = { board:[],preset:"",level:ui.builder.level,collab:new Set(),status:"Đã làm trống bàn." };
    document.querySelectorAll("[data-preset]").forEach(elem => elem.setAttribute("aria-pressed","false"));
    renderBuilderResults();
  }
  if (d.removeUnit) {
    ui.builder.board = currentBoard().filter(member => member.id !== d.removeUnit);
    ui.builder.collab.delete(d.removeUnit);
    ui.builder.status = "Đã xóa " + unitLabel(d.removeUnit) + ".";
    renderBuilderResults();
    $("#add-unit").focus();
  }
  if (d.suggestUnit) addBoardUnit(d.suggestUnit);
});
document.addEventListener("input", e => {
  const field = e.target;
  if (field.id === "comp-search") { ui.filter.text = field.value; renderCatalogueResults(); }
  if (field.id === "flex-search") { ui.flexQuery = field.value; renderFlexOptions(); }
  if (field.id === "unit-search") { ui.armory.unitQuery = field.value; renderUnitGrid(); }
  if (field.id === "armory-search") { ui.armory.itemQuery = field.value; renderArmoryItems(); }
  if (field.id === "unlock-search") { ui.unlockSearch = field.value; renderUnlockList(); }
});
document.addEventListener("change", e => {
  const field = e.target;
  if (["pace","damage","source"].includes(field.id)) { ui.filter[field.id] = field.value; renderCatalogueResults(); }
  if (field.id === "flex-tier") { ui.flexTier = field.value; renderFlexOptions(); }
  if (field.id === "flex-rarity") { ui.flexRarity = field.value; renderFlexOptions(); }
  if (field.id === "unit-cost") { ui.armory.cost = field.value; renderUnitGrid(); }
  if (field.id === "armory-tier") { ui.armory.tier = field.value; renderArmoryItems(); }
  if (field.id === "armory-rarity") { ui.armory.rarity = field.value; renderArmoryItems(); }
  if (field.id === "inspect-unit") location.hash = unitRoute(field.value);
  if (field.id === "flex-all") { ui.flexAll = field.checked; renderFlexResults(); }
  if (field.id === "unlock-cost") { ui.unlockCost = field.value; renderUnlockList(); }
  if (field.id === "board-level") { ui.builder.level = Number(field.value); renderBuilderResults(); }
  const d = field.dataset;
  const label = d.memberStars ? "stars" : d.memberEmblem ? "emblem" : d.memberCollab ? "collab" : "";
  if (!label) return;
  const id = d.memberStars || d.memberEmblem || d.memberCollab;
  const member = currentBoard().find(member => member.id === id);
  if (label === "stars") member.star = Number(field.value);
  if (label === "emblem") member.emblem = field.value;
  if (label === "collab") {
    if (field.checked) ui.builder.collab.add(id); else ui.builder.collab.delete(id);
  }
  renderBuilderResults();
  $('[data-member-' + label + '="' + id + '"]')?.focus();
});
document.addEventListener("submit", e => {
  if (e.target.id !== "add-form") return;
  e.preventDefault();
  addBoardUnit($("#add-unit").value);
});
dialog.addEventListener("close",() => { ui.detail = null; if (ui.page === "doi-hinh" && ui.filter.favorite) renderCatalogueResults(); });
dialog.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (event.target === dialog || (link && link.hash === location.hash)) dialog.close();
});
window.addEventListener("hashchange",route);
route();


function referenceMarkup(comp) {
  const baseUrl = comp.url;
  const baseName = comp.family === "casita" ? "La Casita" : comp.family === "flow" ? "TFT Flow" : "Nguồn đối chiếu";
  const rankText = comp.family ? baseName + " · Tier " + comp.baseTier : "Tier tham khảo do trang xếp";
  return '<section class="references" aria-label="Nguồn đội hình"><h3>Nguồn & tier tham khảo</h3>' +
    '<div class="reference-row"><span>' + esc(rankText) + '</span>' +
    (baseUrl ? '<a href="' + esc(baseUrl) + '" target="_blank" rel="noopener">Xem khung tham chiếu</a>' : '') +
    (comp.tier !== comp.baseTier ? '<span>Tier tổng hợp · ' + esc(comp.tier) + '</span>' : '') +
    (comp.sourceRank ? '<a href="https://tftanalytics.com/zh-tw/set-19/tier-list" target="_blank" rel="noopener">TFT Analytics 中文 · Nhánh tương ứng ' + esc(comp.sourceRank) + '</a>' : '') + '</div>' +
    comp.sources.map(source => '<div class="reference-row"><span class="tag origin">' + esc(source.platform) + '</span><a href="' + esc(source.url) +
    '" target="_blank" rel="noopener">' + esc(source.name) + '</a>' +
    (source.notes ? '<a href="' + esc(source.notes) + '" target="_blank" rel="noopener">Bản ghi đối chiếu</a>' : '') + '</div>').join("") +
    (comp.sources.length || comp.family === "casita" ? '<p class="source">Khung đấu tham chiếu PBE. Trang bị và cách xoay có điều chỉnh cho dễ áp dụng.</p>' : '') + '</section>';
}
