"use strict";

const referenceKinds = { gear:"Đồ ghép", artifact:"Tạo tác", emblem:"Ấn", radiant:"Ánh Sáng", augment:"Lõi" };
const referenceTabs = { tuong:"Tướng", mon:"Trang bị & lõi", "toc-he":"Sơ đồ tộc hệ", "dieu-kien":"Điều kiện mạnh", "xu-huong":"Xu hướng", combo:"Combo đột biến", "phan-thuong":"Phần thưởng tộc hệ" };
const basisLabel = {
  combo:"Combo đột biến", signature:"Gợi ý theo tướng", board:"Có trong bàn mẫu",
  alternate:"Đồ thay thế", artifact:"Tạo tác đã đối chiếu", emblem:"Chạm mốc hệ", role:"Theo vai trò"
};

function itemTierLabel(rank) {
  if (!rank) return "Chưa xếp tier";
  return rank === "X" ? "Tình huống" : "Tier " + rank;
}

function rankOptions(current) {
  const ranks = new Set([...flexOptions.values()].map(entry => entry.rank).filter(Boolean));
  const ranked = [...ranks].sort((a,b) => (grades[a] ?? 9) - (grades[b] ?? 9));
  return option("","Mọi tier",current) + ranked.map(rank => option(rank,itemTierLabel(rank),current)).join("") +
    option("unrated",itemTierLabel(""),current);
}

function rarityOptions(current) {
  return option("","Mọi bậc lõi",current) + Object.entries(upgradeRarity).map(([value,label]) => option(value,label,current)).join("");
}

function findMatchingOptions(kind, search, tier, rarity) {
  const searchTerms = normalize(search.trim()).split(/\s+/).filter(Boolean);
  return sortedOptions([...flexOptions.values()].filter(record => {
    if (record.kind !== kind || (rarity && record.rarity !== Number(rarity))) return false;
    if (tier && (record.rank || "unrated") !== tier) return false;
    const label = normalize(displayOption(kind,record.name) + " " + record.name);
    return searchTerms.every(term => label.includes(term));
  }));
}

function referenceTierHelp() {
  return '<details class="tier-help"><summary>Cách xếp tier</summary>' +
    '<p>Tier trang bị dựa trên hạng trung bình trong mẫu DataTFT ' + esc(dataTft.rank) + ' bản ' + esc(dataTft.patch) +
    '. Trang xếp từng nhóm đồ riêng và điều chỉnh theo cỡ mẫu. Tier lõi lấy từ bảng DataTFT bản ' + esc(dataTft.augmentPatch) + '. Các mục thiếu số liệu dùng gợi ý của cẩm nang.</p>' +
    '<a class="text-link" href="#tra-cuu/xu-huong">Số liệu trang bị ↗</a> · <a class="text-link" href="' + dataTftSource.augments + '" target="_blank" rel="noopener">Tier lõi DataTFT ↗</a></details>';
}

function recordedItemCard(entry, isPick = false) {
  const name = displayOption(entry.kind,entry.name);
  const extra = [];
  const stats = dataTft.items[entry.id];
  if (entry.rarity) extra.push(upgradeRarity[entry.rarity]);
  if (stats) extra.push("Top 4 " + viCount.format(stats.top4) + "%");
  else if (entry.matches.size) extra.push(uniqueCompRows([...entry.matches].map(id => catalogueById[id]).filter(Boolean)).length + " bài");
  else if (entry.rank) extra.push("Theo tướng");
  const info = esc(extra.join(" · "));
  const hint = sheetHintItemAttributes(entry);
  if (isPick) {
    const content = optionImage(entry,39) + '<span class="loot-card-text"><b>' + esc(name) + '</b>' +
      (info ? '<small>' + info + '</small>' : '') + '</span>' + (entry.rank ? tierBadge(entry.rank) : '');
    return '<button class="loot-card" type="button" data-flex-option="' + esc(entry.key) + '" aria-label="' + esc(name) + '" aria-pressed="' + ui.flexChosen.has(entry.key) + '"' + hint + '>' + content + '</button>';
  }
  return '<a class="item-tier-choice" href="' + itemRoute(entry) + '" aria-label="' + esc(name) + '"' +
    (info ? ' aria-description="' + info + '"' : '') + hint + '>' + optionImage(entry,52) +
    '<span class="item-tier-caption">' + esc(name) + (info ? '<small>' + info + '</small>' : '') + '</span></a>';
}

function galleryMarkup(records, isPick = false) {
  if (!records.length) return '<p class="empty">Không tìm thấy mục khớp bộ lọc.</p>';
  const groups = new Map();
  for (const record of records) {
    const group = record.rank || "";
    if (!groups.has(group)) groups.set(group,[]);
    groups.get(group).push(record);
  }
  return [...groups].map(([grade,list]) => {
    const label = esc(itemTierLabel(grade));
    const cards = list.map(entry => recordedItemCard(entry,isPick)).join("");
    if (isPick) return '<section class="rank-group"><h4 class="rank-group-title">' +
      (grade ? tierBadge(grade) : '') + '<span>' + label + '</span><small>' + list.length +
      '</small></h4><div class="loot-grid">' + cards + '</div></section>';
    return '<section class="item-tier-board" data-rank="' + esc(grade || "unranked") + '" data-kind="' + esc(list[0].kind) + '">' +
      '<h3 class="item-tier-heading"><span class="item-tier-tab" aria-hidden="true">' + esc(grade || "–") + '</span>' + label +
      '<small>' + list.length + ' mục</small></h3><div class="item-tier-grid">' + cards + '</div></section>';
  }).join("");
}

function conditionPanel(comp) {
  const moves = [ "augment","emblem","artifact" ];
  const label = { augment:"Lõi hợp bài", emblem:"Ấn hợp bài", artifact:"Tạo tác hợp bài" };
  const blocks = moves.map(kind => {
    const entries = [...flexOptions.values()].filter(record => record.kind === kind && record.matches.has(comp.id));
    if (!entries.length && kind !== "augment") {
      const equipped = comp.roster.filter(member => member.items.length >= 2).map(member => member.unit);
      const targetIds = [...new Set([...comp.carries,...equipped])];
      const profiles = targetIds.flatMap(id => picksForUnit(id,kind)).filter(row =>
        kind === "artifact" ? row.basis === "signature" || row.basis === "board" : row.comps.has(comp.id));
      const extras = [...new Set(profiles.map(row => row.record.key))].slice(0,4);
      entries.push(...extras.map(key => flexOptions.get(key)));
    }
    const preferred = new Set(comp.conditions.filter(cond => cond.kind === kind).map(cond => nameKey(cond.name)));
    sortedOptions(entries);
    entries.sort((a,b) => Number(preferred.has(nameKey(b.name))) - Number(preferred.has(nameKey(a.name))));
    const list = entries.map(record => '<li>' + itemLink(record,28) +
      (record.rarity ? '<span class="rarity-label rarity-' + record.rarity + '">' + upgradeRarity[record.rarity] + '</span>' : '') +
      (record.rank ? tierBadge(record.rank) : '') + '</li>');
    return '<section class="condition-block" data-category="' + kind + '"><h4>' + label[kind] + '</h4>' +
      (list.length ? '<ul class="condition-list">' + list.slice(0,4).join("") + '</ul>' : '<p class="subtle">Dùng theo đồ và thế trận.</p>') +
      (list.length > 4 ? '<details class="more-items"><summary>Còn ' + (list.length - 4) + ' gợi ý</summary><ul class="condition-list">' +
        list.slice(4).join("") + '</ul></details>' : '') + '</section>';
  });
  return '<section class="detail-section comp-conditions" aria-label="Lõi, ấn và tạo tác">' + blocks.join("") + '</section>';
}

function librarySeasonHeading(page) {
  const headings = {
    tuong: ["Đồ trấn phái theo tướng", "Chọn tướng để xem bộ đồ, kỹ năng và chỉ số.", "Ahri"],
    mon: ["Trang bị", "Chọn món để xem tướng cầm tốt và đội hình phù hợp.", "Jhin"],
    augment: ["Lõi nâng cấp", "Lọc theo bậc lõi và xem đội hình dùng tốt từng lõi.", "Seraphine"],
    "dieu-kien": ["Điều kiện mạnh", "Xem món đồ, lõi và khung mở đầu nào có thể nâng tier đội hình theo TFTFlow.", "Senna"],
    "xu-huong": ["Xu hướng trang bị", "Xem độ phổ biến, hạng trung bình, Top 4 và tướng cầm đồ trong mẫu DataTFT.", "Bard"],
    combo: ["Combo đột biến", "Tìm cặp tướng và trang bị có tương tác đặc biệt mạnh.", "Malzahar"]
  };
  const [title, subtitle, champion] = headings[page === "mon" && ui.armory.kind === "augment" ? "augment" : page];
  return seasonHeading(title, subtitle, unitId(champion));
}

function renderArmory(segments) {
  const next = Object.hasOwn(referenceTabs,segments[1]) ? segments[1] : "tuong";
  if (next === "toc-he") {
    renderTraitMap();
    return;
  }
  if (next === "phan-thuong") {
    renderRewards(segments[2]);
    return;
  }
  if (next === "tuong" && Object.hasOwn(units,segments[2])) {
    getView().innerHTML = '<section class="subview reference-view reference-profile">' + unitDetail(segments[2]) + '</section>';
    return;
  }
  const record = next === "mon" && referenceById.get(decodeURIComponentSafe(segments[2]));
  if (record) {
    const profileClass = record.kind === "augment" ? "" : " equipment-profile";
    getView().innerHTML = '<section class="subview reference-view reference-profile' + profileClass +
      '" data-equipment-kind="' + esc(record.kind) + '">' + equipmentDetail(flexOptions.get(record.key) || {...record,matches:new Set()}) + '</section>';
    return;
  }
  if (next === "mon" && Object.hasOwn(referenceKinds,segments[2]) && segments[2] !== ui.armory.kind) {
    ui.armory.kind = segments[2];
    ui.armory.itemQuery = "";
    ui.armory.tier = "";
  }
  getView().innerHTML = '<section class="subview reference-view reference-collection">' + librarySeasonHeading(next) +
    '<div id="armory-view"></div></section>';
  const pane = $("#armory-view");
  if (next === "tuong") renderUnitPicker(pane);
  if (next === "mon") renderEquipmentPicker(pane);
  if (next === "dieu-kien") renderConditionFinder(pane);
  if (next === "xu-huong") renderTrends(pane);
  if (next === "combo") renderCombos(pane,segments[2]);
}

function decodeURIComponentSafe(value) {
  try { return decodeURIComponent(value || ""); }
  catch { return ""; }
}

function renderUnitPicker(pane) {
  const { unitQuery,cost } = ui.armory;
  const prices = ["", ...new Set(unitList.map(id => units[id].cost).sort((a,b) => a - b).map(String))];
  pane.innerHTML = '<div class="armory-filter roster-filter"><div class="armory-filter-grid">' +
    searchInput("unit-search",unitQuery,"Tìm tướng hoặc tộc/hệ") +
    '<label class="roster-cost"><span>Giá tướng</span><select class="field" id="unit-cost">' +
    prices.map(value => option(value,value ? value + " vàng" : "Mọi giá",cost)).join("") + '</select></label>' +
    '<div class="price-band" role="radiogroup" aria-label="Giá tướng"><span aria-hidden="true">Giá tướng</span>' +
    prices.map(value => '<label><input type="radio" name="roster-price" value="' + value + '" aria-label="' +
      (value ? value + ' vàng' : 'Mọi giá tướng') + '"' + (value === cost ? ' checked' : '') + '><span>' +
      (value || 'Tất cả') + '</span></label>').join("") + '</div></div></div>' +
    '<div class="list-heading bis-legend"><span id="unit-count" role="status"></span>' +
    '<span class="unlock-key">' + portraitLockIcon() + 'Có điều kiện mở khóa</span>' +
    '<span class="bis-role-key"><b class="bis-role-note">*</b> Gợi ý theo vai trò</span></div><div id="unit-results"></div>';
  const select = $("#unit-cost",pane);
  const pricesBar = $(".price-band",pane);
  pricesBar.addEventListener("change",event => {
    select.value = event.target.value;
    select.dispatchEvent(new Event("change",{ bubbles:true }));
  });
  select.addEventListener("change",() => {
    for (const radio of pricesBar.querySelectorAll("input")) radio.checked = radio.value === select.value;
  });
  renderUnitGrid();
}

function bisUnitTile(id) {
  const unit = units[id];
  const name = unitLabel(id);
  const profile = unitLoadouts.get(id);
  const records = (profile?.core || []).slice(0,3);
  const fromRole = records.length > 0 && profile.fromRole;
  const itemNames = records.map(record => displayOption(record.kind,record.name));
  const build = records.length ? (fromRole ? "Đồ theo vai trò" : "Đồ gợi ý") + " · " + itemNames.join(", ") : "Chưa có gợi ý trang bị";
  const unlock = unit.unlock ? "Cần mở khóa · " + unlockText(id) : "";
  const description = [name, unit.cost + " vàng", unit.traits.map(traitName).join(", "), build, unlock].filter(Boolean).join(". ");
  const icons = records.map((record,i) => '<span class="bis-item" title="' + esc(itemNames[i]) + '">' +
    optionImage(record,21) + '</span>').join("");
  return '<a class="bis-unit" href="' + unitRoute(id) + '" aria-label="' + esc(description) + '"' + unitHintAttributes(id) + '>' +
    '<span class="bis-avatar"><span class="bis-frame"><img src="' + esc(unitAvatar(id)) + '" alt="" width="128" height="128" loading="lazy" decoding="async"></span>' +
    (unit.unlock ? '<span class="bis-lock" title="' + esc(unlock) + '">' + portraitLockIcon() + '</span>' : '') +
    (icons ? '<span class="bis-items">' + icons + '</span>' : '') + '</span>' +
    '<span class="bis-name">' + esc(name) + (fromRole ? '<sup class="bis-role-note" aria-hidden="true">*</sup>' : '') + '</span>' +
    (records.length ? '' : '<small>Chưa có gợi ý</small>') + '</a>';
}

function renderUnitGrid() {
  const { unitQuery,cost } = ui.armory;
  const tokens = normalize(unitQuery.trim()).split(/\s+/).filter(Boolean);
  const candidates = unitList.filter(id => {
    const unit = units[id];
    if (cost && unit.cost !== Number(cost)) return false;
    const names = [unitLabel(id), unit.name, roleLabel(id), window.TFT_REFERENCE.roles[id],
      ...unit.traits.map(traitName), ...unit.traits.map(key => traits[key]?.name)];
    if (id === "da_baronnashor19") names.push("3ron");
    const match = normalize(names.join(" "));
    const withoutPunctuation = match.replace(/[^\p{L}\p{N}\s]/gu, "");
    return tokens.every(token => match.includes(token) || withoutPunctuation.includes(token));
  });
  const groups = new Map();
  for (const id of candidates) {
    const cost = units[id].cost;
    if (!groups.has(cost)) groups.set(cost,[]);
    groups.get(cost).push(id);
  }
  $("#unit-count").textContent = candidates.length + ' tướng';
  $(".bis-legend .unlock-key").hidden = !candidates.some(id => units[id].unlock);
  $(".bis-role-key").hidden = !candidates.some(id => {
    const profile = unitLoadouts.get(id);
    return profile?.fromRole && profile.core.length > 0;
  });
  $("#unit-results").innerHTML = [...groups].sort(([a],[b]) => a - b).map(([price,ids]) => '<section class="bis-band cost-' + price + '" aria-labelledby="bis-cost-' + price + '">' +
      '<header><h3 id="bis-cost-' + price + '">' + price + ' vàng</h3><small>' + ids.length + ' tướng</small></header>' +
      '<div class="bis-roster">' + ids.map(bisUnitTile).join("") + '</div></section>').join("") ||
      '<p class="empty">Không tìm thấy tướng khớp bộ lọc.</p>';
}

function renderEquipmentPicker(pane) {
  const { kind,itemQuery,tier,rarity } = ui.armory;
  const augment = kind === "augment";
  const categoryRoute = "#tra-cuu/mon/" + kind;
  if (location.hash !== categoryRoute) history.replaceState(history.state,"",categoryRoute);
  pane.innerHTML = '<div class="armory-filter gear-filter">' +
    (augment ? '' : '<div class="tier-bar option-tabs" role="group" aria-label="Loại trang bị">' +
      Object.entries(referenceKinds).filter(([key]) => key !== "augment").map(([key,label]) =>
        '<a class="chip" data-gear-tab="' + key + '" href="#tra-cuu/mon/' + key + '"' +
        (key === kind ? ' aria-current="page"' : '') + '>' + esc(label) + '</a>').join("") + '</div>') +
    '<div class="armory-filter-grid ' + (augment ? 'with-rarity' : '') + '">' +
    searchInput("armory-search",itemQuery,augment ? "Tìm lõi nâng cấp…" : "Tìm trang bị…") + '<select class="field" id="armory-tier" aria-label="Tier gợi ý">' + rankOptions(tier) + '</select>' +
    (augment ? '<select class="field" id="armory-rarity" aria-label="Bậc lõi">' + rarityOptions(rarity) + '</select>' : '') + '</div>' +
    referenceTierHelp() + '</div><div id="armory-items"></div>';
  renderArmoryItems();
}

function renderArmoryItems() {
  const { kind,itemQuery,tier,rarity } = ui.armory;
  const choices = findMatchingOptions(kind,itemQuery,tier,kind === "augment" ? rarity : "");
  $("#armory-items").innerHTML = '<p class="list-heading" aria-live="polite">' + choices.length +
    (kind === "augment" ? ' lõi nâng cấp' : ' trang bị') + '</p>' + galleryMarkup(choices);
}

function sampleLinks(comps, limit = 4) {
  return '<div class="compact-links">' + uniqueCompRows(comps).slice(0,limit).map(comp =>
    '<button type="button" class="btn" data-open="' + esc(comp.id) + '">' + esc(comp.title) + '</button>').join("") + '</div>';
}

function itemStrip(entries, size = 28) {
  return '<div class="item-strip">' + entries.map(record => itemLink(record,size)).join("") + '</div>';
}

function picksForUnit(id, kind) {
  return [...referenceByKey.values()].filter(entry => entry.kind === kind && itemTargets.get(entry.key)?.has(id))
    .map(record => itemTargets.get(record.key).get(id))
    .sort((a,b) => grades[a.grade] - grades[b.grade] ||
      Number(b.basis === "combo") - Number(a.basis === "combo") ||
      b.comps.size - a.comps.size || a.record.name.localeCompare(b.record.name));
}

function loadoutList(rows, limit = 5) {
  const result = rows.slice(0,limit);
  if (!result.length) return '<p class="subtle">Chưa có gợi ý cụ thể cho tướng này.</p>';
  return '<ul class="loadout-list">' + result.map(row => '<li><div>' + itemLink(row.record,31) +
    (row.grade ? tierBadge(row.grade) : '') + (row.status ? '<small class="subtle">' + esc(row.status) + '</small>' : '') +
    '</div><p>' + esc(row.note || basisLabel[row.basis]) + '</p>' +
    (row.url ? '<a class="text-link" href="' + esc(row.url) + '" target="_blank" rel="noopener">' +
      esc([row.source,row.patch].filter(Boolean).join(" · ")) + ' ↗</a>' : '') +
    (row.live ? '<p class="subtle"><a class="text-link" href="' + esc(row.liveUrl) +
      '" target="_blank" rel="noopener">Tactics.tools ' + esc(artifactSpotlight.livePatch) + ' ↗</a> · ' +
      viCount.format(row.live[0]) + ' ván · Hạng TB ' + viMetric.format(row.live[1]) + ' · Top 4 ' + viMetric.format(row.live[2]) + '%</p>' : '') +
    '</li>').join("") + '</ul>';
}

function unitArtifactPicks(id) {
  const spotlight = artifactSpotlightRows(id);
  const remaining = picksForUnit(id,"artifact");
  if (!spotlight.length) return loadoutList(remaining);
  const highlighted = new Set(spotlight.map(row => row.record.id));
  const threeStar = units[id].cost <= 3;
  const liveUrl = "https://tactics.tools/units/" + id + (threeStar ? "/3" : "");
  const rows = spotlight.map(row => ({
    ...row,
    status:row.recommended ? "Ưu tiên" : "Tình huống",
    note:row.note + (Number.isFinite(row.sample) ? " Mẫu 19.1b có " + viCount.format(row.sample) + " ván." : ""),
    liveUrl,
  }));
  const source = '<p class="subtle"><a class="text-link" href="' + esc(artifactSpotlight.url) +
    '" target="_blank" rel="noopener">' + esc(artifactSpotlight.source + " · " + artifactSpotlight.date) + ' ↗</a>' +
    (threeStar ? ' · Xét khi tướng lên 3★.' : '') + '</p>';
  const more = remaining.filter(row => !highlighted.has(row.record.id));
  const scope = spotlight.some(row => row.live) ? '<p class="subtle">Mẫu ' + esc(artifactSpotlight.livePatch) +
    ' từ Kim Cương trở lên, ' + (threeStar ? 'chỉ xét 3★.' : 'gộp mọi mốc sao.') + '</p>' : '';
  return source + scope + loadoutList(rows,rows.length) +
    (more.length ? '<details class="alternate-build"><summary>Tạo tác khác</summary>' + loadoutList(more) + '</details>' : '');
}

const championNumber = new Intl.NumberFormat("vi-VN", {maximumFractionDigits:3});
const championStatRows = [
  ["health","Máu"], ["attackDamage","Sức mạnh công kích"], ["armor","Giáp"], ["magicResist","Kháng phép"],
  ["attackSpeed","Tốc độ đánh","đòn/s"], ["range","Tầm đánh","ô"],
  ["startMana","Năng lượng đầu trận"], ["maxMana","Năng lượng tối đa"]
];

function officialPatchChange(id) {
  return livePatch.next.changes?.find(change => change.id === id);
}

function profilePatchChange(change) {
  if (!change) return "";
  const entity = {title:"Thay đổi " + livePatch.next.version,type:"Ghi chú Riot",route:"#ban-va/thay-doi/" + encodeURIComponent(change.id)};
  return '<section class="patch-route profile-patch-change">' + renderPatchCard(change,entity) + "</section>";
}

function championCombat(id, build, baselinePatch = "") {
  const dataset = window.CHAMPION_DETAILS;
  const details = dataset?.byId[id];
  if (!details) return '<div class="champion-combat">' + build + '<p class="module champion-missing">Chưa có dữ liệu kỹ năng và chỉ số cho tướng này.</p></div>';

  const ability = details.ability;
  const paragraphs = (ability?.description || "").split(/\n+/).map(line => line.trim()).filter(Boolean);
  const stats = details.stats;
  const source = dataset.source ? '<a class="text-link champion-source" href="' + esc(dataset.source) +
    '" target="_blank" rel="noopener">' + esc(dataset.sourceLabel || "Nguồn dữ liệu") + ' ↗</a>' : "";
  return '<div class="champion-combat">' + build + '<section class="module skill-panel" aria-labelledby="ability-name">' +
    '<p class="skill-label">Kỹ năng' + (baselinePatch ? ' · Bản ' + esc(baselinePatch) : '') + '</p><h3 id="ability-name">' + esc(ability?.name || unitLabel(id)) + '</h3>' +
    '<div class="skill-description">' + (paragraphs.length ? paragraphs.map(line => '<p>' + esc(line) + '</p>').join("") :
      '<p>Chưa có mô tả kỹ năng ở bản dữ liệu này.</p>') + '</div></section></div>' +
    '<section class="module stat-panel" aria-labelledby="stat-heading"><header><h3 id="stat-heading">Chỉ số cơ bản' + (baselinePatch ? ' · ' + esc(baselinePatch) : '') + '</h3>' +
    '<span class="base-star" aria-label="1 sao">1★</span></header>' +
    (stats ? '<dl class="champion-stats">' + championStatRows.map(([key,label,suffix]) => {
      const value = Number.isFinite(stats[key]) ? championNumber.format(stats[key]) + (suffix ? ' <small>' + suffix + '</small>' : '') :
        '<small class="stat-unknown">Chưa có dữ liệu</small>';
      return '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>';
    }).join("") + '</dl>' :
      '<p class="subtle">Chưa có chỉ số ở bản dữ liệu này.</p>') + source + '</section>';
}

function unitDetail(id) {
  const unit = units[id];
  const profile = unitLoadouts.get(id);
  const patchChange = officialPatchChange(id);
  const spotlight = strategy.combos.filter(combo => unitId(combo.unit) === id);
  const used = catalogue.filter(comp => compMembers(comp).some(member => member.unit === id));
  used.sort((a,b) => Number(b.carries.includes(id)) - Number(a.carries.includes(id)) || sortTier(a,b));
  const recommended = profile.builds.length ? profile.builds[0].comp : null;
  const alternativeBuild = profile.builds.find(sample => sample.records.length >= 2 && sample.records.some(record => !profile.core.includes(record)));
  const build = '<section class="module verdict"><h3>Trang bị trấn phái</h3><p class="subtitle">' +
    (profile.fromRole ? 'Bộ đồ theo vai trò của tướng.' : 'Bộ đồ chính để tham khảo khi vào bài.') + '</p>' +
    itemStrip(profile.core,48) +
    (alternativeBuild ? '<details class="alternate-build"><summary>Bộ đồ khác từ bàn mẫu</summary>' + itemStrip(alternativeBuild.records,29) +
      sampleLinks([alternativeBuild.comp],1) + '</details>' : '') +
    (profile.guide ? '<a class="text-link guide-link" href="' + esc(profile.guide) + '" target="_blank" rel="noopener">Nguồn build ↗</a>' : '') + '</section>';
  return '<div class="reference-toolbar"><div class="champion-crumb" role="navigation" aria-label="Đường dẫn tướng">' +
    '<a class="text-link" href="#tra-cuu/tuong">Tất cả tướng</a><span aria-hidden="true">/</span>' +
    '<span aria-current="page">' + esc(unitLabel(id)) + '</span></div>' +
    '<label><span>Đổi tướng</span><select class="field" id="inspect-unit">' +
    unitList.map(key => option(key,unitLabel(key),id)).join("") + '</select></label></div>' +
    '<header class="unit-feature champion-feature cost-' + unit.cost + '"><div class="champion-intro"><p class="profile-label">Hồ sơ tướng</p><h2>' + esc(unitLabel(id)) + '</h2>' +
    '<p class="profile-role">' + unit.cost + ' vàng · ' + esc(roleLabel(id)) + '</p><ul class="profile-traits">' +
    unit.traits.map(id => '<li>' + traitBadge({id}) + '</li>').join("") + '</ul></div>' +
    '<div class="champion-screen">' + portrait(id,740,splashPath(id)) + '</div>' +
    (unit.unlock ? '<p class="unlock-tip">' + portraitLockIcon() + '<strong>Mở khóa</strong><span>' + esc(unlockText(id)) + '</span></p>' : '') + '</header>' +
    profilePatchChange(patchChange) + championCombat(id,build,patchChange ? livePatch.version : "") + '<div class="unit-detail-grid">' +
    '<section class="module"><h3>Trang bị thay thế</h3>' + loadoutList(profile.alternatives,5) + '</section>' +
    '<section class="module"><h3>Tạo tác hợp</h3>' + unitArtifactPicks(id) + '</section>' +
    '<section class="module"><h3>Ấn hợp</h3>' + loadoutList(picksForUnit(id,"emblem")) + '</section></div>' +
    (spotlight.length ? '<section class="module detail-section"><h3>Combo đột biến</h3><div class="compact-links">' +
      spotlight.map(combo => '<a class="btn" href="' + comboRoute(combo) + '">' + esc(combo.title) + '</a>').join("") + '</div></section>' : '') +
    (used.length ? '<section class="module detail-section"><h3>Bài có ' + esc(unitLabel(id)) + '</h3>' +
      (recommended && !used.slice(0,6).includes(recommended) ? sampleLinks([recommended,...used],6) : sampleLinks(used,6)) + '</section>' : '');
}

function emphasizedGameText(text) {
  const segments = text.split(/((?:\d+[.,])*\d+(?:%|★)?\s*(?:giây|ô|vàng)?|Bắt đầu giao tranh|Hồi chiêu|Không Thể Cản Phá|Lá Chắn|Hút Máu Toàn Phần|Khuếch Đại Sát Thương|Cào Xé|Phân Tách)/gi);
  return segments.map((segment,i) => i % 2 && segment.trim() ? '<strong>' + esc(segment.trimEnd()) + '</strong>' + esc(segment.slice(segment.trimEnd().length)) : esc(segment)).join("");
}

function statChip(label,value,color) {
  return '<div data-stat-tone="' + esc(color || "default") + '"><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
}

function augmentEffectPanel(id,baselinePatch = "") {
  const description = window.AUGMENT_EFFECTS?.byId[id] || "Chưa có mô tả đã xác minh cho lõi này.";
  return '<section class="augment-effect" aria-labelledby="augment-effect-title">' +
    '<h3 id="augment-effect-title">Hiệu ứng' + (baselinePatch ? ' · Bản ' + esc(baselinePatch) : '') + '</h3><div class="augment-effect-text">' +
    description.split(/\n+/).map(line => '<p>' + emphasizedGameText(line) + '</p>').join("") + '</div></section>';
}

function equipmentConstruction(record) {
  const detail = window.ITEM_DETAILS?.byId[record.id];
  const parts = itemRecipeMarkup(record.id,36);
  const variant = referenceById.get(detail?.radiant || detail?.base);
  if (!parts && !variant) return "";
  return '<div class="item-profile-construction">' +
    (parts ? '<section class="item-profile-recipe"><h3>Công thức ghép</h3>' + parts + '</section>' : '') +
    (variant ? '<section class="item-profile-variant"><h3>' +
      (detail.radiant ? 'Bản Ánh Sáng' : 'Bản thường') + '</h3>' + itemLink(variant,25) + '</section>' : '') +
    '</div>';
}

function equipmentInfo(record,users) {
  const detail = window.ITEM_DETAILS?.byId[record.id];
  const stats = equipmentStatsMarkup(record,{compact:false});
  const effect = detail?.effect ? equipmentEffectMarkup(detail.effect) : "";
  const patchNote = record.id === "da_crownguard" ? '<details class="equipment-patch-note"><summary>Đối chiếu ghi chú 19.1</summary>' +
    '<p>Riot công bố 150 Máu và tăng 20% hồi máu, lá chắn. Chỉ số phía trên lấy theo dữ liệu tooltip Set 19.</p>' +
    '<a class="text-link" href="' + livePatch.source + '" target="_blank" rel="noopener">Bản vá Riot ↗</a></details>' : '';
  const faces = itemHolderFaces(record,{limit:6,links:true});
  const attributes = stats || effect || patchNote ? '<div class="item-profile-properties">' +
    (stats ? '<section class="module detail-section item-profile-stats"><h3>Chỉ số</h3>' + stats + '</section>' : '') +
    (effect || patchNote ? '<section class="module detail-section item-profile-effect equipment-effect"><h3>Hiệu ứng</h3>' +
      effect + patchNote + '</section>' : '') + '</div>' : '';
  const candidates = '<section class="module detail-section item-profile-holders"><h3>Tướng dùng tốt</h3>' +
    (faces || '<p class="subtle">Chưa có bàn mẫu hoặc gợi ý cho món này.</p>') +
    (users.length ? '<button type="button" class="text-btn item-profile-more" aria-controls="item-profile-holder-details" data-item-holder-details>' +
      'Mở gợi ý từng tướng <span aria-hidden="true">↓</span></button>' : '') + '</section>';
  return '<div class="item-profile-body">' + attributes + candidates + '</div>';
}

function equipmentHolderDetails(users) {
  if (!users.length) return "";
  return '<details class="module detail-section item-profile-holder-details" id="item-profile-holder-details">' +
    '<summary><span>Gợi ý từng tướng</span><small>' + users.length + ' tướng</small></summary>' +
    '<div class="holder-grid">' + users.map(row => '<article class="holder"><a class="holder-link" href="' + unitRoute(row.unit) + '">' +
      portrait(row.unit,42) + '<span><b>' + esc(unitLabel(row.unit)) + '</b><small>' +
      esc(basisLabel[row.basis]) + '</small></span>' + tierBadge(row.grade) + '</a>' +
      (row.note ? '<p>' + esc(row.note) + '</p>' : '') + '</article>').join("") + '</div></details>';
}

function dataTftItemScope() {
  return 'Bản ' + dataTft.patch + ' · ' + dataTft.rank + ' · ' + viCount.format(dataTft.itemBase) + ' ván · ' + dataTft.date;
}

const dataTftItemColumns = {
  count:["Xuất hiện / 8",row => viMetric.format(8 * row.count / dataTft.itemBase)],
  place:["Hạng TB",row => viMetric.format(row.place)],
  top4:["Top 4",row => viCount.format(row.top4) + '%'],
  won:["Thắng",row => viCount.format(row.won) + '%'],
};

function dataTftItemHolders(row) {
  return row.units.filter(id => Object.hasOwn(units,id)).map(id => '<a href="' + unitRoute(id) + '" aria-label="' +
    esc(unitLabel(id)) + '" title="' + esc(unitLabel(id)) + '">' + portrait(id,38) + '</a>').join("");
}

function dataTftItemPanel(record) {
  const row = dataTft.items[record.id];
  if (!row) return "";
  const holders = dataTftItemHolders(row);
  return '<section class="module detail-section match-stats" aria-label="Thống kê trang bị từ DataTFT">' +
    '<div class="block-head"><h3>Thống kê trận</h3><a class="text-link" href="#tra-cuu/xu-huong">Xem bảng trang bị ↗</a></div>' +
    '<dl class="equipment-stats">' + Object.entries(dataTftItemColumns).map(([key,[label,format]]) => statChip(label,format(row),key)).join("") + '</dl>' +
    (holders ? '<div class="match-holders"><span>Tướng đề xuất</span>' + holders + '</div>' : '') +
    '<p class="source">' + dataTftItemScope() + ' · <a href="' + dataTftSource.items + '" target="_blank" rel="noopener">DataTFT ↗</a></p></section>';
}

function equipmentDetail(record) {
  const label = displayOption(record.kind,record.name);
  const isAugment = record.kind === "augment";
  const source = isAugment ? (dataTft.augmentTiers[record.id] ? dataTftSource.augments : window.AUGMENT_EFFECTS?.source || "https://beta.tft.tools/info/augments") : "https://tft.tools/info/items";
  const related = [...record.matches].map(id => catalogueById[id]).filter(Boolean).sort(sortTier);
  const note = record.explanation || strategy.itemPicks.find(([name]) => nameKey(name) === nameKey(record.name))?.[3] ||
    (record.name === "Radiant Lucky Item Chest" ? "Dùng rương lên tướng để nhận lựa chọn đồ Ánh Sáng theo tướng đó." : "") ||
    (record.kind === "emblem" ? "Xem mốc tộc/hệ sẽ đạt được trước khi gắn ấn." : "");
  const back = referenceKinds[record.kind];
  const toolbar = '<div class="reference-toolbar"><button class="text-btn" type="button" data-armory-return="' +
    esc(record.kind) + '">← Tất cả ' + esc(back.toLowerCase()) + '</button></div>';
  const name = '<h2>' + esc(label) + '</h2>' +
    (label !== record.name ? '<p class="subtitle">' + esc(record.name) + '</p>' : '');
  const links = '<div class="item-detail-actions"><button type="button" class="btn" data-pick-for-flex="' + esc(record.key) +
    '">Dùng để tìm bài</button><a class="text-link" href="' + esc(source) + '" target="_blank" rel="noopener">' +
    (isAugment ? 'Dữ liệu lõi' : 'Dữ liệu trang bị') + ' ↗</a></div>';
  const comps = '<section class="module detail-section"><h3>Đội hình hợp</h3>' +
    (related.length ? sampleLinks(related,8) : '<p class="subtle">Chưa có đội hình được gắn trực tiếp với mục này.</p>') + '</section>';
  if (isAugment) {
    const patchChange = officialPatchChange(record.id);
    const intro = '<p class="profile-label">' + esc(back) +
      (record.rarity ? '<span class="rarity-' + record.rarity + '"> · ' + upgradeRarity[record.rarity] + '</span>' : '') +
      (record.rank ? ' · ' + itemTierLabel(record.rank) : '') + '</p>';
    return toolbar + '<header class="unit-feature equipment-feature"><div class="equipment-emblem">' + optionImage(record,88) +
      '</div><div class="equipment-intro">' + intro + name + augmentEffectPanel(record.id,patchChange ? livePatch.version : "") +
      (note ? '<p class="item-note"><strong>Gợi ý sử dụng</strong> ' + esc(note) + '</p>' : '') + '</div></header>' + profilePatchChange(patchChange) + links + comps;
  }
  const users = rankedHolders(record);
  const rank = record.rank ? '<span class="item-profile-rank">' + tierBadge(record.rank) +
    (record.rank === "X" ? '<span>Tình huống</span>' : '') + '</span>' : '';
  const art = record.image ? '<img class="item-profile-wash" src="' + esc(record.image) + '" alt="" aria-hidden="true">' : '';
  return toolbar + '<header class="item-profile-hero">' + art +
    '<div class="item-profile-icon" aria-hidden="true">' + optionImage(record,96,{hint:false}) + '</div><div class="item-profile-identity">' +
    '<div class="item-profile-meta"><span>' + esc(back) + '</span>' + rank + '</div>' + name +
    (note ? '<p class="item-note">' + esc(note) + '</p>' : '') + '</div>' +
    equipmentConstruction(record) + '</header>' + equipmentInfo(record,users) + links +
    equipmentHolderDetails(users) + dataTftItemPanel(record) + comps;
}

document.addEventListener("click",event => {
  const link = event.target.closest("[data-item-holder-details]");
  if (!link) return;
  const detail = document.getElementById("item-profile-holder-details");
  if (!detail) return;
  event.preventDefault();
  detail.open = true;
  detail.scrollIntoView({block:"start"});
  detail.querySelector("summary")?.focus({preventScroll:true});
});

function renderDataTftItemRows(section) {
  const query = normalize($("#match-item-search",section).value.trim());
  const kind = $("#match-item-kind",section).value;
  const sort = $("#match-item-sort",section).value;
  const direction = sort === "place" ? 1 : -1;
  const records = Object.entries(dataTft.items).map(([id,row]) => ({record:referenceById.get(id),row}));
  const rows = records.filter(({record}) => record && (!kind || record.kind === kind) &&
    normalize(displayOption(record.kind,record.name) + " " + record.name).includes(query))
    .sort((a,b) => direction * (a.row[sort] - b.row[sort]) || b.row.count - a.row.count);
  for (const header of section.querySelectorAll("[data-match-sort]")) {
    if (header.dataset.matchSort === sort) header.setAttribute("aria-sort",direction === 1 ? "ascending" : "descending");
    else header.removeAttribute("aria-sort");
  }
  $("#match-item-count",section).textContent = rows.length + " trang bị";
  $("#match-item-rows",section).innerHTML = rows.map(({record,row}) => '<tr><th scope="row">' +
    itemLink(record,28) + '</th>' + Object.entries(dataTftItemColumns).map(([key,[,format]]) => '<td data-stat-tone="' + key + '">' + format(row) + '</td>').join("") +
    '<td><div class="match-holders">' + (dataTftItemHolders(row) || '—') + '</div></td></tr>').join("") ||
    '<tr><td colspan="6">Không thấy trang bị phù hợp.</td></tr>';
}

function renderTrends(pane) {
  const unitUse = new Map(unitIds.map(id => [id, catalogue.filter(comp => compMembers(comp).some(member => member.unit === id)).length]));
  const mostPlayed = [...unitUse].sort((a,b) => b[1] - a[1]).slice(0,9);
  const table = (title,rows) => '<section class="module snapshot"><h3>' + title + '</h3><div class="chart-list">' +
    rows.map(({link,icon,name,count}) => '<a class="chart-row" href="' + link + '"><span>' + icon + esc(name) +
      '</span><span class="chart-bar" aria-hidden="true"><i style="--coverage:' + (100 * count / catalogue.length).toFixed(1) + '%"></i></span><strong>' +
      count + ' / ' + catalogue.length + '</strong></a>').join("") + '</div></section>';
  const counts = Object.entries({gear:"Đồ ghép thường dùng",artifact:"Tạo tác hay gặp",emblem:"Ấn hay gặp",augment:"Lõi hay gặp"}).map(([kind,label]) => {
    const entries = [...flexOptions.values()].filter(record => record.kind === kind && record.matches.size)
      .sort((a,b) => b.matches.size - a.matches.size).slice(0,7);
    return table(label,entries.map(record => ({link:itemRoute(record),icon:optionImage(record,25),name:displayOption(kind,record.name),count:record.matches.size})));
  });
  const sortOptions = Object.entries(dataTftItemColumns).map(([key,[label]]) => option(key,label,"count")).join("");
  pane.innerHTML = '<section class="module match-stats match-items" id="match-items"><div class="block-head"><div><h3>Trang bị trong đấu xếp hạng</h3>' +
    '<p class="subtle">' + dataTftItemScope() + '</p></div><a class="text-link" href="' + dataTftSource.items + '" target="_blank" rel="noopener">DataTFT ↗</a></div>' +
    '<div class="match-controls">' + searchInput("match-item-search","","Tìm trang bị") +
    '<label><span>Loại trang bị</span><select class="field" id="match-item-kind">' + option("","Tất cả") +
    Object.entries(referenceKinds).filter(([kind]) => kind !== "augment").map(([kind,label]) => option(kind,label)).join("") + '</select></label>' +
    '<label><span>Sắp xếp</span><select class="field" id="match-item-sort">' + sortOptions + '</select></label></div>' +
    '<div class="match-table-scroll" tabindex="0" aria-label="Bảng thống kê trang bị"><table class="match-table" aria-label="Thống kê trang bị từ DataTFT">' +
    '<thead><tr><th scope="col">Trang bị</th>' +
    Object.entries(dataTftItemColumns).map(([key,[label]]) => '<th scope="col" data-match-sort="' + key + '">' + label + '</th>').join("") +
    '<th scope="col">Tướng đề xuất</th></tr></thead><tbody id="match-item-rows"></tbody></table></div>' +
    '<div class="match-table-footer"><span id="match-item-count" aria-live="polite"></span>' +
    '<p class="subtle">Xuất hiện là số lần ghi nhận món đồ, quy về một sảnh 8 người.</p></div></section>' +
    '<details class="module local-trends"><summary>Tần suất trong các bàn của cẩm nang</summary><div class="trend-grid">' +
    table("Tướng xuất hiện nhiều",mostPlayed.map(([id,count]) => ({link:unitRoute(id),icon:portrait(id,25),name:unitLabel(id),count}))) +
    counts.join("") + '</div></details>';
  const section = $("#match-items",pane);
  section.addEventListener("input",() => renderDataTftItemRows(section));
  renderDataTftItemRows(section);
}

function renderCombos(pane, target) {
  pane.innerHTML = '<div class="combo-grid">' + strategy.combos.map(combo => {
    const id = unitId(combo.unit);
    const gear = split(combo.equipment).map(referenceItem).filter(Boolean);
    return '<article class="combo-card module" id="combo-' + combo.id + '"><header>' +
      '<a href="' + unitRoute(id) + '" class="combo-portrait" aria-label="Xem trang bị ' + esc(unitLabel(id)) + '">' + portrait(id,57) + '</a><div><h3>' + esc(combo.title) + '</h3>' +
      '<span class="subtle">' + esc(roleLabel(id)) + '</span></div>' + tierBadge(combo.tier) + '</header>' +
      itemStrip(gear,30) + '<p>' + esc(combo.why) + '</p><p class="combo-when"><strong>Khi nào chơi</strong> ' + esc(combo.condition) + '</p>' +
      '<footer><button type="button" class="btn" data-open="' + esc(combo.comp) + '">Xem đội hình</button><a class="text-link" href="' + esc(combo.source) +
      '" target="_blank" rel="noopener">Nguồn ↗</a></footer></article>';
  }).join("") + '</div>';
  if (target && strategy.combos.some(combo => combo.id === target)) requestAnimationFrame(() => $("#combo-" + target)?.scrollIntoView({block:"start"}));
}
