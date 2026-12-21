"use strict";

const patchDirections = {
  all: {title:"Tất cả", symbol:""},
  buff: {title:"Tăng sức mạnh", symbol:"↑"},
  nerf: {title:"Giảm sức mạnh", symbol:"↓"},
  adjust: {title:"Điều chỉnh", symbol:"↕"},
};
const patchTypes = {unit:"Tướng",trait:"Tộc hệ",item:"Trang bị và Tạo tác",augment:"Lõi",system:"Kỳ ngộ",mode:"Cặp Đôi Hoàn Hảo",fix:"Sửa lỗi"};
const patchCategoryPaths = {unit:"tuong",trait:"toc-he",item:"trang-bi",augment:"loi",system:"ky-ngo",mode:"cap-doi",fix:"sua-loi"};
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
  if (!record) return {title:change.name || change.id,image:"",type:patchTypes[change.type]};
  return {title:record.vi || record.name,image:optionImage(record,48),route:itemRoute(record),type:patchTypes[change.type],
    item:change.type === "item" ? record : null};
}

function renderPatchCard(change, entity, heading = "h3") {
  const kind = patchDirections[change.direction];
  const title = entity.trait ? traitBadge({id:entity.trait}) :
    entity.route ? '<a href="' + esc(entity.route) + '">' + esc(entity.title) + '</a>' : esc(entity.title);
  const hint = entity.item ? ' tabindex="0" role="img" aria-label="' + esc(entity.title) + '"' +
    sheetHintItemAttributes(entity.item) : '';
  const art = entity.image ? '<span class="patch-entity-art"' + hint + '>' + entity.image + '</span>' : "";
  const rows = change.changes.map(([label,before,after,direction = change.direction]) =>
    '<div class="patch-delta" data-tone="' + direction + '"><dt>' + esc(label) + '</dt>' +
    '<dd>' + (before == null ? "" : '<span class="patch-value-before">' + esc(before) + '</span><span aria-label="đổi thành">→</span>') +
    '<strong class="patch-value-after">' + esc(after) + '</strong></dd></div>').join("");
  return '<article class="patch-card" data-tone="' + change.direction + '">' +
    '<header class="patch-card-heading' + (art ? '' : ' patch-card-heading--text') + '">' + art + '<div><span>' +
    esc(entity.type) + '</span><' + heading + '>' + title + '</' + heading + '></div><span class="patch-polarity"><i aria-hidden="true">' +
    kind.symbol + '</i> ' + kind.title + '</span></header><dl>' + rows + '</dl>' +
    (change.note ? '<p class="patch-card-note">' + esc(change.note) + '</p>' : '') + '</article>';
}

function patchMatchesDirection(change,direction) {
  return direction === "all" || change.direction === direction || change.changes.some(row => row[3] === direction);
}

function renderPatchChanges() {
  const results = document.getElementById("patch-changes");
  if (!results) return;
  const {patchArchive,patchGroup} = results.closest("[data-patch-group]").dataset;
  const changes = patchArchive === "true" ? livePatch.changes : livePatch.next.changes;
  const groupChanges = changes.filter(change => !patchGroup || change.type === patchGroup);
  const searchable = value => normalize(value).replace(/[’']/g,"");
  const search = document.getElementById("patch-search");
  const query = searchable(search.value.trim());
  const matches = groupChanges.map(change => ({change,entity:patchEntity(change)}))
    .filter(({change,entity}) => searchable([entity.title,change.name,change.aliases,change.id,...change.changes.flatMap(row => row.slice(0,3))]
      .join(" ")).includes(query));
  const visible = matches.filter(({change}) => patchMatchesDirection(change,patchDirection));
  for (const button of document.querySelectorAll("button[data-patch-direction]")) {
    const direction = button.dataset.patchDirection;
    button.setAttribute("aria-pressed",String(direction === patchDirection));
    button.querySelector("span").textContent = matches.filter(({change}) => patchMatchesDirection(change,direction)).length;
  }
  const count = document.getElementById("patch-change-count");
  count.textContent = visible.length + " / " + groupChanges.length + " mục";
  document.getElementById("patch-reset").hidden = !query && patchDirection === "all";
  results.innerHTML = visible.length ? Object.entries(patchTypes).map(([type,title]) => {
    const group = visible.filter(({change}) => change.type === type);
    if (!group.length) return "";
    return '<section class="patch-change-group"><h3>' + title + ' <small>' + group.length + '</small></h3><div class="patch-changes">' +
      group.map(({change,entity}) => renderPatchCard(change,entity,"h4")).join("") + '</div></section>';
  }).join("") : '<p class="patch-empty">Không có mục khớp bộ lọc.</p>';
}

function patchCategories(archive,group,changes) {
  const base = archive ? "#ban-va/19-1c" : "#ban-va/thay-doi";
  const link = (type,title,count) => {
    const href = type ? base + "/" + patchCategoryPaths[type] : base;
    return '<a href="' + href + '"' + (type === group ? ' aria-current="page"' : '') + '>' + title +
      ' <span>' + count + '</span></a>';
  };
  return '<nav class="patch-categories" aria-label="Nhóm thay đổi">' + link("","Tất cả",changes.length) +
    Object.entries(patchTypes).map(([type,title]) => {
      const count = changes.filter(change => change.type === type).length;
      return count ? link(type,title,count) : "";
    }).join("") + '</nav>';
}

function patchFilterControls(archive,group,initial) {
  const changes = archive ? livePatch.changes : livePatch.next.changes;
  const directions = Object.entries(patchDirections).map(([key,{title,symbol}]) =>
    '<button type="button" data-patch-direction="' + key + '" data-tone="' + key +
    '" aria-pressed="false">' + (symbol ? '<i aria-hidden="true">' + symbol + '</i> ' : '') +
    title + ' <span></span></button>').join("");
  const searchLabel = group ? "Tìm trong mục " + patchTypes[group] : "Tìm tướng, tộc hệ, trang bị, lõi…";
  return '<div data-patch-archive="' + archive + '" data-patch-group="' + group + '">' +
    patchCategories(archive,group,changes) +
    '<div class="patch-filters"><div class="patch-directions" role="group" aria-label="Lọc theo thay đổi">' +
    directions + '</div><div class="patch-lookups">' + searchInput("patch-search",initial,searchLabel) + '</div></div>' +
    '<div class="patch-result-bar"><p class="patch-match-count" id="patch-change-count" role="status"></p>' +
    '<button type="button" class="btn" id="patch-reset" hidden>Xóa bộ lọc</button></div>' +
    '<div id="patch-changes"></div></div>';
}

function patchList(rows) {
  return '<ul class="patch-note-list">' + rows.map(row => '<li>' + esc(row) + '</li>').join("") + '</ul>';
}

function patchReleaseStatus(showLink = true) {
  return '<section class="patch-release-status" aria-labelledby="patch-release-title"><div><p class="eyebrow">19.2 · Ghi chú chính thức</p>' +
    '<h3 id="patch-release-title">Bản cân bằng giữa kỳ ' + esc(livePatch.tierVersion) + '</h3>' +
    '<p>' + esc(livePatch.next.note) + '</p>' +
    '<p>Tier ưu tiên nguồn <strong>' + esc(livePatch.tierVersion) + '</strong> đã đối chiếu. Bản của nguồn hiện trong chi tiết từng bài.</p></div>' +
    (showLink ? '<a class="btn" href="#ban-va/thay-doi">Xem chỉ số 19.2 ↗</a>' : '') + '</section>';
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

function patchOverview() {
  return '<section class="patch-overview-notes"><h3>Sửa lỗi ngày ' + esc(livePatch.released) + '</h3>' +
    patchList(livePatch.fixes) + '</section>' +
    '<details class="patch-overview-notes"><summary>Cân bằng và sửa lỗi ' + esc(livePatch.previous.version) + '</summary>' +
    patchList([...livePatch.previous.changes.map(([title,note]) => title + ' · ' + note),...livePatch.previous.fixes]) + '</details>';
}

function patchSourceLinks() {
  return '<details class="patch-source-links"><summary>Nguồn đối chiếu</summary>' +
    '<p>Dùng ghi chú Riot cho bản Live. Trên OP.GG, chọn Mùa 19 và kiểm tra nhãn Live hoặc PBE trước khi đối chiếu.</p>' +
    '<div class="patch-comp-links"><a href="' + esc(livePatch.next.notes) + '" target="_blank" rel="noopener">Riot 19.2 ↗</a>' +
    '<a href="' + esc(livePatch.next.source) + '" target="_blank" rel="noopener">Lịch Riot ↗</a>' +
    Object.entries({champion:"Tướng",synergy:"Tộc hệ",item:"Trang bị",augments:"Lõi"}).map(([path,label]) =>
      '<a href="https://op.gg/vi/tft/buff-and-nerf/' + path + '" target="_blank" rel="noopener">OP.GG · ' + label + ' ↗</a>').join("") +
    '</div></details>';
}

function renderPatchView(section = "",search = "") {
  const archive = section === "19-1c";
  const news = section === "tin-moi";
  const impact = section === "doi-hinh";
  const history = section === "lich-su-dau";
  const current = !archive && !news && !impact && !history;
  const group = Object.entries(patchCategoryPaths).find(([,slug]) => slug === search)?.[0] || "";
  const matched = search && !group && livePatch.next.changes.find(change => change.id === search);
  const initial = group ? "" : matched ? patchEntity(matched).title : decodeURIComponentSafe(search);
  const patch = livePatch.next;
  patchDirection = "all";
  const tab = (href,label,active) => '<a href="' + href + '"' + (active ? ' aria-current="page"' : '') + '>' + label + '</a>';
  getView().innerHTML = '<section class="subview utility-route patch-route">' +
    seasonHeading(news ? "Tin cập nhật ĐTCL" : impact ? "Đội hình bản " + patch.version : history ? "Lịch sử đấu" :
      "Bản cập nhật " + (archive ? livePatch.version : patch.version),
      archive ? "Nhạc Hội Muôn Màu · Ghi chú bản trước" : "Nhạc Hội Muôn Màu · Ghi chú Riot",unitId("Gwen")) +
    '<nav class="patch-tabs" aria-label="Nội dung bản vá">' + tab("#ban-va/thay-doi","Thay đổi " + patch.version,current) +
    tab("#ban-va/doi-hinh","Ảnh hưởng đội hình",impact) + tab("#ban-va/lich-su-dau","Lịch sử đấu",history) +
    tab("#ban-va/tin-moi","Tin mới",news) + tab("#ban-va/19-1c","Thay đổi " + livePatch.version,archive) + '</nav>' +
    '<div class="patch-data-strip"><p><strong>' + (archive ? "Riot " + livePatch.version : "Riot " + patch.version) + '</strong>' +
    '<span>Đối chiếu ' + esc(archive ? livePatch.date : patch.checked) + '</span><a href="' +
    esc(archive ? livePatch.source : patch.notes) + '" target="_blank" rel="noopener">Ghi chú chính thức ↗</a></p>' +
    '<p><strong>Dữ liệu chỉ số và điểm sức mạnh</strong><span>Bản ' + esc(livePatch.metaVersion) + '</span></p>' +
    '<p><strong>Đội hình DataTFT ' + esc(dataTft.compPatch || dataTft.patch) + '</strong><span>' +
    esc(dataTft.compDate || dataTft.date) + ' · ' + esc(dataTft.compRank || dataTft.rank) + '</span>' +
    '<a href="' + esc(dataTftSource.explorer) + '" target="_blank" rel="noopener">Thống kê DataTFT ↗</a></p></div>' +
    (archive || impact || history ? "" : patchSourceLinks()) + (news ? patchReleaseStatus() + patchNewsMarkup() :
      impact ? metaImpactReport(search) : history ? metaMatchReport(search === "kim-cuong" ? search : "") : patchFilterControls(archive,group,initial)) +
    (archive && !group ? patchOverview() : "") + '</section>';
  if (current || archive) renderPatchChanges();
  if (history && search === "kim-cuong" && document.getElementById("meta-history-rank")) filterMetaHistory();
}

document.addEventListener("click",event => {
  if (event.target.closest("#patch-reset")) {
    document.getElementById("patch-search").value = "";
    patchDirection = "all";
    renderPatchChanges();
    document.getElementById("patch-search").focus();
    return;
  }
  const direction = event.target.closest("[data-patch-direction]");
  if (!direction) return;
  patchDirection = direction.dataset.patchDirection;
  renderPatchChanges();
});
document.addEventListener("input",event => {
  if (event.target.id === "patch-search") renderPatchChanges();
});
