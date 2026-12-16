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
    kind.symbol + '</i> ' + kind.title + '</span></header><dl>' + rows + '</dl>' +
    (change.note ? '<p class="patch-card-note">' + esc(change.note) + '</p>' : '') + '</article>';
}

function renderPatchChanges() {
  const filters = document.getElementById("patch-type");
  if (!filters) return;
  const changes = filters.closest("[data-patch-changes]").dataset.patchChanges === "next" ? livePatch.next.changes : livePatch.changes;
  const type = filters.value;
  const query = normalize(document.getElementById("patch-search").value.trim()).replace(/[’']/g,"");
  const visible = changes.map(change => ({change,entity:patchEntity(change)}))
    .filter(({change,entity}) => (patchDirection === "all" || change.direction === patchDirection) &&
      (type === "all" || type === change.type) &&
      normalize([entity.title,change.name,change.id,...change.changes.map(row => row[0])].join(" ")).replace(/[’']/g,"").includes(query));
  for (const button of document.querySelectorAll("button[data-patch-direction]")) {
    button.setAttribute("aria-pressed",String(button.dataset.patchDirection === patchDirection));
  }
  document.getElementById("patch-change-count").textContent = visible.length + " / " + changes.length + " mục";
  document.getElementById("patch-changes").innerHTML = visible.length ?
    visible.map(({change,entity}) => renderPatchCard(change,entity)).join("") :
    '<p class="patch-empty">Không có thay đổi khớp bộ lọc. Thử tên tướng hoặc chọn Tất cả.</p>';
}

function patchFilterControls(next = false) {
  const changes = next ? livePatch.next.changes : livePatch.changes;
  const directions = Object.entries(patchDirections).map(([key,{title,symbol}]) => {
    const count = key === "all" ? changes.length : changes.filter(row => row.direction === key).length;
    return '<button type="button" data-patch-direction="' + key + '" data-tone="' + key +
      '" aria-pressed="' + (patchDirection === key) + '">' + (symbol ? '<i aria-hidden="true">' + symbol + '</i> ' : '') +
      title + ' <span>' + count + '</span></button>';
  }).join("");
  return '<div data-patch-changes="' + (next ? "next" : "live") + '"><div class="patch-filters"><div class="patch-directions" role="group" aria-label="Lọc theo thay đổi">' + directions + '</div>' +
    '<div class="patch-lookups"><label><span class="patch-field-label">Nhóm</span><select id="patch-type">' +
    '<option value="all">Tất cả nhóm</option>' + Object.entries(patchTypes).map(([key,label]) =>
      '<option value="' + key + '">' + label + '</option>').join("") + '</select></label>' +
    searchInput("patch-search","","Tìm tên tướng, tộc hệ, trang bị…") + '</div></div>' +
    '<p class="patch-match-count" id="patch-change-count" role="status"></p><div class="patch-changes" id="patch-changes"></div></div>';
}

function patchList(rows) {
  return '<ul class="patch-note-list">' + rows.map(row => '<li>' + esc(row) + '</li>').join("") + '</ul>';
}

function patchReleaseStatus(showLink = true) {
  return '<section class="patch-release-status" aria-labelledby="patch-release-title"><div><p class="eyebrow">19.2 · Ghi chú chính thức</p>' +
    '<h3 id="patch-release-title">Riot đã công bố thay đổi 19.2</h3>' +
    '<p>' + esc(livePatch.next.note) + ' Xem phiên bản đang chạy ở Việt Nam trong client.</p>' +
    '<p>Dữ liệu xếp hạng đội hình hiện đối chiếu bản <strong>' + esc(livePatch.metaVersion) + '</strong>.</p></div>' +
    (showLink ? '<a class="btn" href="#ban-va/sap-toi">Xem chỉ số 19.2 ↗</a>' : '') + '</section>';
}

function patchNewsMarkup() {
  return '<section class="patch-news" aria-labelledby="patch-news-title"><h3 id="patch-news-title">Tin mới và meta</h3>' +
    '<div class="patch-news-grid">' + patchNews.map(news => '<article class="patch-news-card"><header><span>' + esc(news.tag) +
      '</span><time>' + esc(news.date) + '</time></header><h4>' + esc(news.title) + '</h4><p>' + esc(news.text) + '</p>' +
      (news.comps?.length ? '<div class="patch-comp-links">' + news.comps.map(id => '<a href="#doi-hinh/' + esc(id) + '">' +
        esc(catalogueById[id].title) + ' ↗</a>').join('') + '</div>' : '') +
      (news.route ? '<p><a href="' + esc(news.route) + '">Xem bảng chỉ số 19.2 ↗</a></p>' : '') +
      '<a href="' + esc(news.url) + '" target="_blank" rel="noopener">' + esc(news.source) + ' ↗</a></article>').join('') + '</div></section>';
}

function upcomingPatchOverview() {
  return patchReleaseStatus(false) + '<section class="patch-overview-notes" aria-labelledby="patch-next-changes-title">' +
    '<h3 id="patch-next-changes-title">Thay đổi chỉ số 19.2</h3>' + patchFilterControls(true) + '</section>' +
    '<section class="patch-overview-notes"><h3>Thông tin 19.2</h3><div class="patch-news-grid patch-upcoming-details">' +
    '<article class="patch-news-card"><header><span>Đã xác nhận</span></header><h3>Lịch phát hành</h3>' +
    '<dl class="patch-schedule"><div><dt>Ngày Riot công bố</dt><dd>' + esc(livePatch.next.scheduledDate) + '</dd></div>' +
    '<div><dt>Múi giờ của lịch</dt><dd>' + esc(livePatch.next.scheduledTimezone) + '</dd></div>' +
    '<div><dt>Khoảng ngày ở Việt Nam</dt><dd>' + esc(livePatch.next.date) + '</dd></div></dl>' +
    '<p>Lịch ngày không phải thông báo máy chủ đã cập nhật. Chưa chốt một giờ phát hành cụ thể cho Việt Nam.</p>' +
    '<a href="' + esc(livePatch.next.source) + '" target="_blank" rel="noopener">Lịch chính thức Riot ↗</a></article>' +
    '<article class="patch-news-card"><header><span>Riot · 16/12</span></header><h3>Thay đổi cân bằng chính thức</h3>' +
    '<p>True Damage tích Bling nhanh hơn ở Mặt B. Jazz 4 tăng thêm hiệu quả lên tướng Jazz. Mũ Thích Nghi tăng phần giáp và kháng phép cộng thêm từ 30 lên 35.</p>' +
    '<p>Ghi chú Riot ghi Aurora giảm tầm nhảy và Kayle đổi thời lượng kỹ năng. Mục Alistar trong ảnh chia sẻ chưa có trong bảng chính thức này.</p>' +
    '<a href="' + esc(livePatch.next.notes) + '" target="_blank" rel="noopener">Đọc ghi chú bản 19.2 của Riot ↗</a></article>' +
    '<article class="patch-news-card"><header><span>Thông báo từ TFT APAC</span></header><h3>Chibi DJ Yasuo trong 19.2</h3>' +
    '<p>Kênh Teamfight Tactics APAC đã giới thiệu Chibi DJ Yasuo, chưởng lực riêng và một sân đấu cao cấp cùng bản 19.2.</p>' +
    '<a href="' + esc(livePatch.next.cosmetics) + '" target="_blank" rel="noopener">Video chính thức TFT APAC ↗</a></article>' +
    '<article class="patch-news-card"><header><span>Đang chơi Live</span></header><h3>Tra đội hình hiện tại</h3>' +
    '<p>Tier có tên nguồn và thời điểm nguồn chỉnh sửa. Neeko K/DA, Evelynn–Kai’Sa và Lillia lõi anh hùng là các bài riêng.</p>' +
    '<div class="patch-comp-links">' + ['k-da-reroll','not-solo-evelynn','edm-jax','academy-ashe-lulu'].map(id =>
      '<a href="#doi-hinh/' + id + '">' + esc(catalogueById[id].title) + ' ↗</a>').join('') + '</div></article></div></section>';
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
  const upcoming = section === "sap-toi";
  const tab = (href,label,active) => '<a href="' + href + '"' + (active ? ' aria-current="page"' : '') + '>' + label + '</a>';
  getView().innerHTML = '<section class="subview utility-route patch-route">' +
    seasonHeading(upcoming ? "Bản cập nhật " + livePatch.next.version : changes ? "Bản cập nhật " + livePatch.version : "Tin cập nhật ĐTCL",
      upcoming ? "Thay đổi chính thức do Riot công bố" : "Nhạc Hội Muôn Màu · Dữ liệu " + livePatch.version,unitId("Gwen")) +
    '<nav class="patch-tabs" aria-label="Nội dung bản vá">' + tab("#ban-va","Tin mới",!changes && !upcoming) +
    tab("#ban-va/sap-toi","Thay đổi " + livePatch.next.version,upcoming) + tab("#ban-va/thay-doi","Thay đổi " + livePatch.version,changes) + '</nav>' +
    '<div class="patch-data-strip"><p><strong>Đã đối chiếu ' + esc(upcoming ? livePatch.next.checked : livePatch.date) + '</strong>' +
    '<a href="' + esc(upcoming ? livePatch.next.source : livePatch.source) + '" target="_blank" rel="noopener">' +
    (upcoming ? "Lịch Riot" : "Thông báo Riot") + " ↗</a></p>" +
    '<p><strong>Mẫu DataTFT ' + esc(dataTft.patch) + '</strong><span>' + esc(dataTft.date) + ' · ' + esc(dataTft.rank) + '</span>' +
    '<a href="' + esc(dataTftSource.explorer) + '" target="_blank" rel="noopener">Thống kê DataTFT ↗</a></p>' +
    '<p><strong>Ghi chú ' + esc(livePatch.next.version) + '</strong><a href="' + esc(livePatch.next.notes) +
    '" target="_blank" rel="noopener">Ghi chú chính thức Riot ↗</a></p></div>' +
    (upcoming ? upcomingPatchOverview() : changes ? patchFilterControls() : patchReleaseStatus() + patchNewsMarkup() + patchOverview()) + '</section>';
  if (changes || upcoming) renderPatchChanges();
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
