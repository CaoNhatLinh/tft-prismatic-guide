"use strict";

const loadoutParts = {
  bfsword:"Kiếm B.F.", recurvebow:"Cung Gỗ", needlesslylargerod:"Gậy Quá Khổ", tearofthegoddess:"Nước Mắt Nữ Thần",
  chainvest:"Giáp Lưới", negatroncloak:"Áo Choàng Bạc", giantsbelt:"Đai Khổng Lồ", sparringgloves:"Găng Đấu Tập",
  spatula:"Xẻng Vàng", fryingpan:"Chảo Vàng"
};

function loadoutIcon(record) {
  const label = displayOption(record.kind,record.name);
  return '<a class="kit-icon" href="' + itemRoute(record) + '" aria-label="' + esc(label) + '"' + sheetHintItemAttributes(record) + '>' +
    optionImage(record,34) + '</a>';
}

function buildRecord(id) {
  const record = referenceById.get(id);
  if (record) return record;
  if (id === "da_heavenscale19_dangerousitem") {
    return {id,kind:"board",name:"Scroll of The Beast",image:"assets/items/da_heavenscale19_dangerousitem.webp",
      source:"https://tftflow.com/items/set19/scroll-of-the-beast"};
  }
  if (id === "da_heavenscale19_heavenlyprayer") {
    return {id,kind:"board",...items.DA_Heavenscale19_HeavenlyPrayer,source:"https://tftflow.com/items/set19/scroll-of-heavenly-prayer"};
  }
  const original = Object.keys(items).find(key => key.toLowerCase() === id);
  return original ? { kind:"board", name:items[original].name, original } : null;
}

function buildSlotIcon(record) {
  if (record.source) return '<a class="kit-icon" href="' + record.source + '" target="_blank" rel="noopener noreferrer" ' +
    'title="' + esc(record.name) + '" aria-label="' + esc(record.name) + '">' + optionImage(record,34) + '</a>';
  return record.original ? '<span class="kit-icon kit-static">' + itemIcon(record.original) + '</span>' : loadoutIcon(record);
}

function loadoutRows(comp, member) {
  const id = member.unit;
  const source = compLoadoutSources[comp.id]?.units[id];
  const rows = [];
  const emblemTrait = exampleEmblem(comp.id)[id];
  const emblem = emblemTrait && referenceItem(traits[emblemTrait].name + " Emblem");
  const board = member.items.map(key => referenceForBoardItem(key) || buildRecord(key.toLowerCase())).filter(Boolean);
  if (emblem && !board.includes(emblem)) board.push(emblem);
  if (source) {
    const priority = mode => mode === "board" ? 0 : mode === "bis" ? 1 : 2;
    for (const [mode,slotIds] of Object.entries(source).sort(([a],[b]) => priority(a) - priority(b))) {
      const slots = slotIds.map(ids => ids.map(buildRecord).filter(Boolean));
      if (slots.some(slot => !slot.length)) continue;
      const label = mode === "board" ? "Bộ chuẩn" : mode === "bis" ? "Trấn phái" : "Bộ thay thế " + mode.slice(3);
      rows.push({label,slots});
    }
  }
  const matchesSet = (records,slots) => records.length === slots.length &&
    records.map(r => r.id || r.original).sort().join("|") === slots.map(slot => slot[0].id || slot[0].original).sort().join("|");
  if (board.length && !rows.some(row => matchesSet(board,row.slots))) {
    rows.unshift({label:"Trên bàn mẫu",slots:board.map(record => [record])});
  }
  const profile = unitLoadouts.get(id);
  if (!source && profile?.core?.length && !rows.some(row => matchesSet(profile.core,row.slots))) {
    rows.push({label:profile.fromRole ? "Theo vai trò" : "Gợi ý theo tướng",slots:profile.core.map(record => [record])});
  }
  return rows;
}

function loadoutBuild(row) {
  const flex = row.slots.filter(slot => slot.length > 1);
  return '<div class="kit-build"><div class="kit-build-row"><h5>' + esc(row.label) + '</h5><div class="kit-icons">' +
    row.slots.map(slot => buildSlotIcon(slot[0])).join("") + '</div></div>' +
    (flex.length ? '<details class="kit-flex"><summary>Món thay thế</summary>' + flex.map(slot =>
      '<div class="kit-flex-row">' + buildSlotIcon(slot[0]) + '<span aria-hidden="true">→</span><div class="kit-icons">' +
      slot.slice(1).map(buildSlotIcon).join("") + '</div></div>').join("") + '</details>' : '') + '</div>';
}

function loadoutChampion(comp,id) {
  const unit = units[id];
  const name = unitLabel(id);
  const member = comp.roster.find(row => row.unit === id);
  const rows = loadoutRows(comp,member);
  const swaps = !compLoadoutSources[comp.id]?.units[id] && (member.items.length ? compItemSwaps(id,member.items) : unitLoadouts.get(id)?.alternatives);
  const tags = unit.traits.map(traitName).join(" · ");
  return '<div class="kit-champion cost-' + unit.cost + '"><a class="kit-hero" href="' + unitRoute(id) +
    '" aria-label="Xem hồ sơ ' + esc(name) + '">' +
    '<img src="' + esc(splashPath(id)) + '" alt="" width="900" height="400"><span class="kit-caption"><small>' + esc(tags) +
    '</small><strong>' + esc(name) + '</strong><span class="kit-cost">' + unit.cost + ' vàng</span></span></a>' +
    (rows.length ? '<div class="kit-builds">' + rows.slice(0,2).map(loadoutBuild).join("") + '</div>' : '') +
    (rows.length > 2 ? '<details class="kit-variants"><summary>Bộ đồ khác (' + (rows.length - 2) + ')</summary><div class="kit-builds">' +
      rows.slice(2).map(loadoutBuild).join("") + '</div></details>' : '') +
    (swaps?.length ? '<details class="kit-variants"><summary>Nếu thiếu đồ</summary><ul class="kit-swap-list">' +
      swaps.map(({record,note}) => '<li>' + loadoutIcon(record) + '<span><b>' + esc(displayOption(record.kind,record.name)) + '</b>' +
      (note ? '<small>' + esc(note) + '</small>' : '') + '</span></li>').join("") + '</ul></details>' : '') + '</div>';
}

function loadoutPriority(comp) {
  const core = comp.core.map(referenceItem).filter(Boolean);
  const good = (compLoadoutSources[comp.id]?.good || []).map(id => referenceById.get(id)).filter(record => record && !core.includes(record));
  const equipped = [...new Set(comp.roster.flatMap(row => row.items.map(referenceForBoardItem)).filter(record => record?.kind === "gear" && !core.includes(record)))];
  const other = compLoadoutSources[comp.id] ? good : equipped;
  const craftable = [...core,...other].filter(record => compLoadoutRecipes[record.id]);
  if (!core.length && !other.length) return "";
  const group = (label,records) => records.length ? '<div class="kit-priority-group"><h5>' + label + '</h5><div class="kit-icons">' +
    records.map(loadoutIcon).join("") + '</div></div>' : "";
  const recipes = craftable.map(record => {
    const ingredients = compLoadoutRecipes[record.id];
    return '<li><span class="kit-recipe-parts">' + ingredients.map(id =>
      '<img src="assets/components/' + id + '.webp" width="24" height="24" alt="' + esc(loadoutParts[id]) + '" title="' + esc(loadoutParts[id]) + '">').join('<span aria-hidden="true">+</span>') +
      '</span><span aria-hidden="true">→</span>' + itemLink(record,26) + '</li>';
  });
  return '<section class="kit-priority"><h4>' + (core.length || good.length ? 'Ưu tiên trang bị' : 'Trang bị trên bàn mẫu') + '</h4>' +
    group("Đồ chủ chốt",core) + group(good.length ? "Đồ nên ghép" : "Có trên bàn",other) +
    (recipes.length ? '<details class="kit-recipes"><summary>Công thức ghép (' + recipes.length + ')</summary><ul>' + recipes.join("") +
      '</ul><a class="kit-source" href="https://beta.tft.tools/info/items" target="_blank" rel="noopener noreferrer">Công thức mùa 19 ↗</a></details>' : '') +
    '</section>';
}

function detailLoadout(comp) {
  const roster = [...new Set([
    ...comp.carries, ...Object.keys(compLoadoutSources[comp.id]?.units || {}),
    ...comp.roster.filter(row => row.items.length).map(row => row.unit), ...comp.roster.map(row => row.unit)
  ])].filter(id => comp.roster.some(row => row.unit === id));
  if (!roster.length) return "";
  const selected = roster[0];
  return '<section class="loadout-desk kit-desk" data-loadout-comp="' + esc(comp.id) + '" data-board-key="' + esc(comp.selectedBoard || "") +
    '" data-board-stage="' + esc(comp.selectedStage || "") + '" aria-label="Trang bị đội hình"><h3>Trang bị theo tướng</h3>' +
    '<div class="kit-picker" role="group" aria-label="Chọn tướng xem đồ">' + roster.map(id =>
      '<button type="button" class="kit-pick cost-' + units[id].cost + '" data-loadout-pick="' + esc(id) +
      '" aria-pressed="' + (id === selected) + '" aria-label="Xem đồ ' + esc(unitLabel(id)) + '"' +
      sheetHintAttributes(unitLabel(id),units[id].traits.map(traitName).join(" · ")) + '>' + portrait(id,33) + '</button>').join("") +
    '</div><div class="kit-current">' + loadoutChampion(comp,selected) + '</div></section>';
}

function chooseLoadout(control,id) {
  const panel = control.closest(".loadout-desk");
  const base = catalogueById[panel?.dataset.loadoutComp];
  if (!base) return;
  const comp = compWithBoard(base,panel.dataset.boardKey,panel.dataset.boardStage);
  if (!comp.roster.some(row => row.unit === id)) return;
  for (const button of panel.querySelectorAll("[data-loadout-pick]")) {
    button.setAttribute("aria-pressed",String(button.dataset.loadoutPick === id));
  }
  panel.querySelector(".kit-current").innerHTML = loadoutChampion(comp,id);
}

document.addEventListener("click",event => {
  const pick = event.target.closest("button[data-loadout-pick]");
  if (pick) chooseLoadout(pick,pick.dataset.loadoutPick);
});
