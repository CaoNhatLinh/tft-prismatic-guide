"use strict";

const tipFilters = {query:"",category:"",status:""};
const tipCategories = {unit:"Tướng",item:"Trang bị",augment:"Lõi",trait:"Tộc hệ",position:"Vị trí",other:"Khác"};
const tipStatuses = {interaction:"Tương tác",fixed:"Đã sửa lỗi",platform:"Đối chiếu Cờ Vàng",rumor:"Bác bỏ tin đồn",watch:"Lỗi cần theo dõi",historical:"Ghi chú giao diện"};
const tipChapters = [
  {slug:"dau-tran",label:"Đầu trận",ids:[1,4]},
  {slug:"giua-tran",label:"Giữa trận",ids:[2,6,3,7]},
  {slug:"cuoi-tran",label:"Cuối trận",ids:[5,8,9]},
];
const tipLegacyIds = {10:2457,11:2480,12:2481,13:2473};

function tipDate(value) {
  const [year,month,day] = value.slice(0,10).split("-");
  return [day,month,year].join("/");
}

function tipEntity(entity) {
  const id = entity.key;
  if (units[id]) return {kind:"unit",id,name:unitLabel(id),english:units[id].name};
  if (traits[id]) return {kind:"trait",id,name:traitName(id),english:traits[id].name};
  const record = referenceById.get(id) || [1,2,3].map(rarity => referenceById.get(id + rarity)).find(Boolean) || buildRecord(id);
  return record ? {kind:"item",id:record.id,name:record.vi || record.name,english:record.name,record} :
    {kind:"text",id,name:{da_bard19_uniqueitem:"Tù Và Lữ Khách",da_component_spatula:"Xẻng Vàng",da_component_fryingpan:"Chảo Vàng",
      da_tacticianscrown:"Vương Miện Chiến Thuật",da_tacticiansshield:"Lá Chắn Chiến Thuật",da_tacticianscape:"Áo Choàng Chiến Thuật"}[id] || "",english:id};
}

function tipEntityMarkup(entity) {
  const item = tipEntity(entity);
  if (!item.name) return "";
  if (item.kind === "trait") return traitBadge({id:item.id},{className:"tip-trait"});
  if (item.kind === "unit") return '<a class="tip-entity" href="' + unitRoute(item.id) + '"' + unitHintAttributes(item.id) + '>' +
    portrait(item.id,24) + '<span>' + esc(item.name) + '</span></a>';
  if (item.kind === "item") return '<a class="tip-entity" href="' + itemRoute(item.record) + '"' + sheetHintItemAttributes(item.record) + '>' +
    (item.record.image ? '<img src="' + esc(item.record.image) + '" alt="" width="24" height="24" loading="lazy">' : '') +
    '<span>' + esc(item.name) + '</span></a>';
  return '<span class="tip-entity tip-entity-text">' + esc(item.name) + '</span>';
}

function tipHighlighted(text) {
  return esc(text).replace(/(?:\d+(?:[.,]\d+)?(?:–\d+)?\s?(?:%|vàng|giây|ô|tầm đánh|★)|\b[2-6]-[1-7]\b)/gu,'<strong>$&</strong>');
}

function dataTipCard(tip) {
  const source = window.TFT_DATATFT_TIPS.source + "#" + tip.id;
  const entities = [...new Map(tip.entities.map(entity => [entity.key,entity])).values()];
  return '<article class="guide-tip datatft-tip" id="tip-datatft-' + tip.id + '"><div class="tip-card-meta">' +
    '<span class="tip-state" data-tip-status="' + tip.status + '">' + tipStatuses[tip.status] + '</span>' +
    (tip.important ? '<span class="tip-important">Đáng chú ý</span>' : '') + '</div><h4 tabindex="-1">' + esc(tip.title) + '</h4>' +
    (entities.length ? '<div class="tip-entities" aria-label="Tướng, hệ và trang bị liên quan">' + entities.map(tipEntityMarkup).join("") + '</div>' : '') +
    tip.body.map(text => '<p>' + tipHighlighted(text) + '</p>').join("") +
    (tip.note ? '<p class="tip-scope-note">' + tipHighlighted(tip.note) + '</p>' : '') +
    '<footer class="tip-card-source"><a href="' + source + '" target="_blank" rel="noopener">DataTFT ↗</a><span>Nguồn sửa <time datetime="' +
    esc(tip.sourceUpdated.slice(0,10)) + '">' + tipDate(tip.sourceUpdated) + '</time></span><a class="tip-permalink" href="#meo/datatft-' +
    tip.id + '" aria-label="Liên kết mẹo: ' + esc(tip.title) + '">#</a></footer></article>';
}

function basicTipCard(id) {
  const [title,note] = playbook.tips[id-1];
  const topics = {1:["Xem bài theo đồ","#xoay-bai"],4:["Hồ sơ Seraphine",unitRoute(unitId("Seraphine"))],
    5:["Điều kiện mở tướng","#mo-khoa"],7:["Tra trang bị","#tra-cuu/mon/gear"],8:["Xếp bàn mở Smeech","#mo-khoa/smeech"]};
  const link = topics[id];
  return '<article class="guide-tip" id="tip-' + id + '"><h4 tabindex="-1">' + esc(title) + '</h4><p>' + tipHighlighted(note) + '</p>' +
    (link ? '<a class="tip-related" href="' + link[1] + '">' + link[0] + ' ↗</a>' : '') + '</article>';
}

function tipMatches(text) {
  const corpus = normalize(text);
  return normalize(tipFilters.query).trim().split(/\s+/).filter(Boolean).every(word => corpus.includes(word));
}

function renderTipResults() {
  const container = document.getElementById("tips-results");
  if (!container) return;
  const segment = location.hash.split("/")[1] || "";
  const dataOnly = ["datatft","tuong-tac"].includes(segment) || segment.startsWith("datatft-") || Boolean(tipLegacyIds[segment]);
  const phaseOnly = tipChapters.some(chapter => chapter.slug === segment);
  const basic = dataOnly || tipFilters.category || tipFilters.status ? [] : tipChapters
    .filter(chapter => !phaseOnly || chapter.slug === segment)
    .map(chapter => ({...chapter,ids:chapter.ids.filter(id => tipMatches(playbook.tips[id-1].join(" ")))}))
    .filter(chapter => chapter.ids.length);
  const tips = phaseOnly ? [] : window.TFT_DATATFT_TIPS.entries.filter(tip =>
    (!tipFilters.category || (tipFilters.category === "important" ? tip.important : tip.categories.includes(tipFilters.category))) &&
    (!tipFilters.status || tip.status === tipFilters.status) &&
    tipMatches([tip.title,...tip.body,tip.note || "",tipStatuses[tip.status],...tip.categories.map(category => tipCategories[category]),
      ...tip.entities.flatMap(entity => { const item = tipEntity(entity); return [item.name,item.english]; })].join(" ")));
  const basicCount = basic.reduce((sum,chapter) => sum + chapter.ids.length,0);
  document.getElementById("tips-result-count").textContent = (basicCount + tips.length) + " mẹo" + (tips.length ? " · " + tips.length + " từ DataTFT" : "");
  container.innerHTML = basic.map(chapter => '<section class="guide-chapter" data-phase="' + chapter.slug + '"><h3>' + chapter.label +
    '</h3><div class="guide-tips">' + chapter.ids.map(basicTipCard).join("") + '</div></section>').join("") +
    (tips.length ? '<section class="guide-chapter" data-phase="tuong-tac"><div class="tip-section-heading"><h3>Mẹo DataTFT <span>' +
      tips.length + '</span></h3><a class="text-link" href="' + window.TFT_DATATFT_TIPS.source + '" target="_blank" rel="noopener">Mở nguồn ↗</a></div>' +
      '<p class="tip-library-note">Tóm tắt các ghi nhận của nguồn. Cờ Vàng là trò chơi riêng, không phải TFT Mobile; các mục so sánh không được coi là thay đổi của TFT.</p>' +
      '<div class="guide-tips datatft-tip-grid">' + tips.map(dataTipCard).join("") + '</div></section>' : '') +
    (!basicCount && !tips.length ? '<p class="empty tips-empty">Không có mẹo khớp bộ lọc. Thử tên tướng, trang bị hoặc lõi khác.</p>' : '');
}

function renderTipLibrary() {
  const data = window.TFT_DATATFT_TIPS;
  const segment = location.hash.split("/")[1] || "";
  if (/^(?:datatft-)?\d+$/.test(segment)) Object.assign(tipFilters,{query:"",category:"",status:""});
  const selected = segment === "tuong-tac" || segment.startsWith("datatft-") || tipLegacyIds[segment] ? "datatft" :
    ["datatft",...tipChapters.map(chapter => chapter.slug)].includes(segment) ? segment : "";
  const tab = (slug,label) => '<a href="#meo' + (slug ? '/' + slug : '') + '"' + (selected === slug ? ' aria-current="page"' : '') + '>' + label + '</a>';
  getView().innerHTML = '<section class="subview utility-route tips-route" id="tip-library">' +
    seasonHeading("Mẹo chơi","Mẹo theo giai đoạn, tương tác trang bị và các ghi nhận từ DataTFT.",unitId("Gwen")) +
    '<div class="tip-library-meta"><span>Mùa ' + data.season + ' · ' + data.platform + '</span><span>Đã đối chiếu ' + data.sourceCount +
    ' mục DataTFT</span><span>Kiểm tra ' + data.checked + '</span></div>' +
    '<nav class="route-tabs chapter-tabs" aria-label="Nhóm mẹo">' + tab("","Tất cả") + tipChapters.map(chapter => tab(chapter.slug,chapter.label)).join("") +
    tab("datatft","DataTFT · " + data.sourceCount) + '</nav><div class="tip-library-tools">' +
    '<label class="tip-search"><span>Tìm mẹo</span><input class="field" type="search" id="tips-search" value="' + esc(tipFilters.query) +
    '" placeholder="Tên tướng, món đồ, lõi hoặc từ khóa…"></label>' +
    '<label><span>Chủ đề</span><select class="field" id="tips-category" aria-label="Chủ đề">' + option("","Mọi chủ đề",tipFilters.category) +
    option("important","Đáng chú ý",tipFilters.category) + Object.entries(tipCategories).map(([key,label]) => option(key,label,tipFilters.category)).join("") + '</select></label>' +
    '<label><span>Loại ghi chú</span><select class="field" id="tips-status" aria-label="Loại ghi chú">' + option("","Mọi loại",tipFilters.status) +
    Object.entries(tipStatuses).map(([key,label]) => option(key,label,tipFilters.status)).join("") + '</select></label>' +
    '<button type="button" data-reset-tips>Đặt lại</button></div><p id="tips-result-count" class="tip-result-count" role="status"></p>' +
    '<div class="guide-chapters" id="tips-results"></div></section>';
  renderTipResults();
  const sourceId = tipLegacyIds[segment];
  const entry = document.getElementById("tip-" + (sourceId ? "datatft-" + sourceId : segment));
  if (entry) requestAnimationFrame(() => { entry.scrollIntoView({block:"start"}); entry.querySelector("h4").focus({preventScroll:true}); });
}

document.addEventListener("input",event => {
  if (event.target.id !== "tips-search") return;
  tipFilters.query = event.target.value;
  renderTipResults();
});
document.addEventListener("change",event => {
  const key = {"tips-category":"category","tips-status":"status"}[event.target.id];
  if (!key) return;
  tipFilters[key] = event.target.value;
  renderTipResults();
});
document.addEventListener("click",event => {
  if (!event.target.closest("[data-reset-tips]")) return;
  Object.assign(tipFilters,{query:"",category:"",status:""});
  renderTipLibrary();
  document.getElementById("tips-search").focus();
});
