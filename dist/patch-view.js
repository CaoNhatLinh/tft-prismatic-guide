"use strict";

const patchDirections = {
  all: {title:"Tất cả", symbol:""},
  buff: {title:"Tăng sức mạnh", symbol:"↑"},
  nerf: {title:"Giảm sức mạnh", symbol:"↓"},
  adjust: {title:"Điều chỉnh", symbol:"↕"},
};
const patchTypes = {unit:"Tướng",trait:"Tộc hệ",item:"Trang bị",augment:"Lõi"};
let patchDirection = "all";

function patchEntity(change) {
  if (change.type === "unit") {
    const {id} = change;
    return {title:unitLabel(id),image:portrait(id,88),route:unitRoute(id),type:units[id].cost + " vàng"};
  }
  if (change.type === "trait") {
    const id = traitId(change.name);
    return {title:id ? traitName(id) : change.name,trait:id,image:"",type:patchTypes.trait};
  }
  const record = referenceById.get(change.id);
  return {title:record.vi || record.name,image:optionImage(record,48),route:itemRoute(record),type:patchTypes[change.type],
    item:change.type === "item" ? record : null};
}

function renderPatchCard(change, entity) {
  const kind = patchDirections[change.direction];
  const title = entity.trait ? traitBadge({id:entity.trait}) :
    entity.route ? '<a href="' + esc(entity.route) + '">' + esc(entity.title) + '</a>' : esc(entity.title);
  const hint = entity.item ? ' tabindex="0" role="img" aria-label="' + esc(entity.title) + '"' +
    sheetHintItemAttributes(entity.item) : '';
  const art = entity.image ? '<span class="patch-entity-art"' + hint + '>' + entity.image + '</span>' : "";
  const rows = change.changes.map(([label,before,after,direction = change.direction]) =>
    '<div class="patch-delta" data-tone="' + direction + '"><dt>' + esc(label) + '</dt>' +
    '<dd><span class="patch-value-before">' + esc(before) + '</span><span aria-label="đổi thành">→</span>' +
    '<strong class="patch-value-after">' + esc(after) + '</strong></dd></div>').join("");
  return '<article class="patch-card" data-tone="' + change.direction + '">' +
    '<header class="patch-card-heading' + (art ? '' : ' patch-card-heading--text') + '">' + art + '<div><span>' +
    esc(entity.type) + '</span><h3>' + title + '</h3></div><span class="patch-polarity"><i aria-hidden="true">' +
    kind.symbol + '</i> ' + kind.title + '</span></header><dl>' + rows + '</dl></article>';
}

function renderPatchChanges() {
  const filters = document.getElementById("patch-type");
  if (!filters) return;
  const type = filters.value;
  const query = normalize(document.getElementById("patch-search").value.trim()).replace(/[’']/g,"");
  const visible = livePatch.changes.map(change => ({change,entity:patchEntity(change)}))
    .filter(({change,entity}) => (patchDirection === "all" || change.direction === patchDirection) &&
      (type === "all" || type === change.type) &&
      normalize([entity.title,change.name,change.id,...change.changes.map(row => row[0])].join(" ")).replace(/[’']/g,"").includes(query));
  for (const button of document.querySelectorAll("button[data-patch-direction]")) {
    button.setAttribute("aria-pressed",String(button.dataset.patchDirection === patchDirection));
  }
  document.getElementById("patch-change-count").textContent = visible.length + " / " + livePatch.changes.length + " mục";
  document.getElementById("patch-changes").innerHTML = visible.length ?
    visible.map(({change,entity}) => renderPatchCard(change,entity)).join("") :
    '<p class="patch-empty">Không có thay đổi khớp bộ lọc. Thử tên tướng hoặc chọn Tất cả.</p>';
}

function patchFilterControls() {
  const directions = Object.entries(patchDirections).map(([key,{title,symbol}]) => {
    const count = key === "all" ? livePatch.changes.length : livePatch.changes.filter(row => row.direction === key).length;
    return '<button type="button" data-patch-direction="' + key + '" data-tone="' + key +
      '" aria-pressed="' + (patchDirection === key) + '">' + (symbol ? '<i aria-hidden="true">' + symbol + '</i> ' : '') +
      title + ' <span>' + count + '</span></button>';
  }).join("");
  return '<div class="patch-filters"><div class="patch-directions" role="group" aria-label="Lọc theo thay đổi">' + directions + '</div>' +
    '<div class="patch-lookups"><label><span class="patch-field-label">Nhóm</span><select id="patch-type">' +
    '<option value="all">Tất cả nhóm</option>' + Object.entries(patchTypes).map(([key,label]) =>
      '<option value="' + key + '">' + label + '</option>').join("") + '</select></label>' +
    searchInput("patch-search","","Tìm tên tướng, tộc hệ, trang bị…") + '</div></div>' +
    '<p class="patch-match-count" id="patch-change-count" role="status"></p><div class="patch-changes" id="patch-changes"></div>';
}

function patchList(rows) {
  return '<ul class="patch-note-list">' + rows.map(row => '<li>' + esc(row) + '</li>').join("") + '</ul>';
}

function patchOverview() {
  const featured = ["da_smeech19","da_vayne19","da_yone19","da_gwen19"];
  const keyChanges = featured.map(id => livePatch.changes.find(change => change.id === id));
  return '<section class="patch-overview-notes"><div><h3>Thay đổi đáng chú ý</h3>' +
    '<a href="#ban-va/thay-doi" data-patch-direction="all">Xem mọi thay đổi ↗</a></div><div class="patch-changes">' +
    keyChanges.map(change => renderPatchCard(change,patchEntity(change))).join("") + '</div></section>' +
    '<section class="patch-overview-notes"><h3>Sửa lỗi ngày ' + esc(livePatch.released) + '</h3>' +
    patchList(livePatch.fixes) + '</section>' +
    '<details class="patch-overview-notes"><summary>Cân bằng và sửa lỗi ' + esc(livePatch.previous.version) + '</summary>' +
    patchList([...livePatch.previous.changes.map(([title,note]) => title + ' · ' + note),...livePatch.previous.fixes]) + '</details>';
}

function renderPatchView(section = "") {
  const changes = section === "thay-doi";
  const tab = (href,label,active) => '<a href="' + href + '"' + (active ? ' aria-current="page"' : '') + '>' + label + '</a>';
  getView().innerHTML = '<section class="subview utility-route patch-route">' +
    seasonHeading("Bản cập nhật " + livePatch.version,"Nhạc Hội Muôn Màu · Live từ " + livePatch.released,unitId("Gwen")) +
    '<nav class="patch-tabs" aria-label="Nội dung bản vá">' + tab("#ban-va","Tổng quan",!changes) +
    tab("#ban-va/thay-doi","Tăng / Giảm sức mạnh",changes) + '</nav>' +
    '<div class="patch-data-strip"><p><strong>Đã đối chiếu ' + esc(livePatch.date) + '</strong>' +
    '<a href="' + esc(livePatch.source) + '" target="_blank" rel="noopener">Thông báo Riot ↗</a></p>' +
    '<p><strong>Mẫu DataTFT ' + esc(livePatch.metaVersion) + '</strong>' +
    '<a href="https://lacasitadeltft.com/en/tierlist/comps?set=19" target="_blank" rel="noopener">Tier hướng dẫn La Casita ' + esc(livePatch.version) + ' ↗</a></p>' +
    '<p><strong>Kế tiếp dự kiến ' + esc(livePatch.next.version) + '</strong><a href="' + esc(livePatch.next.source) +
    '" target="_blank" rel="noopener">' + esc(livePatch.next.date) + ' (giờ Việt Nam) · Lịch Riot ↗</a></p></div>' +
    (changes ? patchFilterControls() : patchOverview()) + '</section>';
  if (changes) renderPatchChanges();
}

document.addEventListener("click",event => {
  const direction = event.target.closest("[data-patch-direction]");
  if (!direction) return;
  patchDirection = direction.dataset.patchDirection;
  renderPatchChanges();
});
document.addEventListener("input",event => {
  if (event.target.id === "patch-search") renderPatchChanges();
});
document.addEventListener("change",event => {
  if (event.target.id === "patch-type") renderPatchChanges();
});
