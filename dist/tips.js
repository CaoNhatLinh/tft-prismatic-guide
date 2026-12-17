"use strict";

const tipFilters = {query:"",category:"",status:""};
const tipCategories = {unit:"Tướng",item:"Trang bị",augment:"Lõi",trait:"Tộc hệ",position:"Vị trí",other:"Khác"};
const tipStatuses = {interaction:"Tương tác trong trận",fixed:"Lỗi đã sửa",platform:"So sánh với Cờ Vàng",rumor:"Đính chính",watch:"Cần kiểm tra lại",historical:"Cách dùng giao diện"};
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

function tipEntityMarkup(entity,compact = false) {
  const item = tipEntity(entity);
  if (!item.name) return "";
  if (item.kind === "trait") return traitBadge({id:item.id},{className:"tip-trait",compact});
  if (item.kind === "unit") return '<a class="tip-entity" aria-label="' + esc(item.name) + '" href="' + unitRoute(item.id) + '"' + unitHintAttributes(item.id) + '>' +
    portrait(item.id,24) + '<span>' + esc(item.name) + '</span></a>';
  if (item.kind === "item") return '<a class="tip-entity" aria-label="' + esc(item.name) + '" href="' + itemRoute(item.record) + '"' + sheetHintItemAttributes(item.record) + '>' +
    (item.record.image ? '<img src="' + esc(item.record.image) + '" alt="" width="24" height="24" loading="lazy">' : '') +
    '<span>' + esc(item.name) + '</span></a>';
  return '<span class="tip-entity tip-entity-text" tabindex="0" aria-label="' + esc(item.name) + '"' + sheetHintAttributes(item.name) + '>' +
    (compact ? '<span aria-hidden="true">◇</span>' : esc(item.name)) + '</span>';
}

function tipHighlighted(text) {
  return esc(text).replace(/(?:\d+(?:[.,]\d+)?(?:–\d+)?\s?(?:%|vàng|giây|ô|tầm đánh|★)|\b[2-6]-[1-7]\b)/gu,'<strong>$&</strong>');
}

function tipRelativeDate(value) {
  const calendar = Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()).map(part => [part.type,part.value]));
  const {day,month,year} = calendar;
  const age = Math.max(0,Math.round((Date.UTC(year,month-1,day) - Date.parse(value.slice(0,10))) / 86400000));
  return age === 0 ? "Hôm nay" : age === 1 ? "Hôm qua" : age < 7 ? age + " ngày trước" : age < 14 ? "1 tuần trước" : tipDate(value);
}

function dataTipCard(tip,expanded = false,context = "") {
  const source = window.TFT_DATATFT_TIPS.source + "#" + tip.id;
  const route = "#meo/datatft-" + tip.id;
  const entities = [...new Map(tip.entities.map(entity => [entity.key,entity])).values()];
  const header = '<div class="tip-card-header"><div class="tip-entities" aria-label="Tướng, hệ và trang bị liên quan">' +
    entities.map(entity => tipEntityMarkup(entity,!expanded)).join("") + '</div><time class="tip-relative" datetime="' +
    esc(tip.sourceUpdated.slice(0,10)) + '" title="Nguồn sửa ' + tipDate(tip.sourceUpdated) + '"><span aria-hidden="true">◷</span> ' + tipRelativeDate(tip.sourceUpdated) + '</time></div>';
  const contents = '<h4 tabindex="-1">' + esc(tip.title) + '</h4><div class="tip-body">' +
    tip.body.map(text => '<p>' + tipHighlighted(text) + '</p>').join("") + '</div>';
  return '<article class="guide-tip datatft-tip' + (expanded ? ' tip-expanded' : ' tip-compact') + '" id="tip-datatft-' + tip.id + '">' + header + context +
    (expanded ? contents : '<a class="tip-card-open" href="' + route + '" aria-label="Đọc mẹo: ' + esc(tip.title) + '">' + contents + '</a>') +
    (expanded && tip.note ? '<p class="tip-scope-note">' + tipHighlighted(tip.note) + '</p>' : '') +
    '<footer class="tip-card-source"><span class="tip-state" data-tip-status="' + tip.status + '">' + tipStatuses[tip.status] + '</span>' +
    (tip.important ? '<span class="tip-important">Đáng chú ý</span>' : '') +
    (expanded ? '<a href="' + source + '" target="_blank" rel="noopener">DataTFT · ' + tipDate(tip.sourceUpdated) + ' ↗</a>' :
      '<span class="tip-read-hint" aria-hidden="true">Đọc mẹo ↗</span>') + '</footer></article>';
}

function compTipContext(comp) {
  const context = new Map();
  const add = (id,kind,basis,weight) => {
    if (id && (!context.has(id) || context.get(id).weight < weight)) context.set(id,{kind,basis,weight});
  };
  const addRecord = (record,basis,weight) => {
    if (record) add(record.id,record.kind === "augment" ? "augment" : "item",basis,weight);
  };
  for (const member of comp.roster) {
    add(member.unit,"unit","Trên bàn",comp.carries.includes(member.unit) ? 120 : 100);
    for (const id of member.items) addRecord(referenceForBoardItem(id) || buildRecord(id.toLowerCase()),"Trên bàn",40);
    // Only item holders use build suggestions; unitemized supports must not pull in every role template.
    if (member.items.length || comp.carries.includes(member.unit) || compLoadoutSources[comp.id]?.units[member.unit]) {
      for (const row of loadoutRows(comp,member)) for (const slot of row.slots) {
        for (const record of slot) addRecord(record,"Đồ gợi ý",15);
      }
    }
  }
  for (const name of comp.core) addRecord(referenceItem(name),"Đồ ưu tiên",30);
  for (const build of compAlternateLoadouts(comp,exampleEmblem(comp.id))) {
    for (const record of build.items) addRecord(record,"Bộ đồ thay thế",15);
  }
  for (const record of compAugmentRecords(comp)) addRecord(record,"Lõi gợi ý",20);
  for (const record of flexOptions.values()) {
    if (record.kind === "augment" && record.matches.has(comp.id)) addRecord(record,"Lõi gợi ý",20);
  }
  return context;
}

function relatedCompTips(comp) {
  const context = compTipContext(comp);
  return (window.TFT_DATATFT_TIPS?.entries || []).flatMap(tip => {
    const entities = [...new Map(tip.entities.map(entity => [entity.key,tipEntity(entity)])).values()];
    const namedUnits = entities.filter(entity => entity.kind === "unit");
    // A named champion interaction is not relevant just because another holder uses the same item.
    if (namedUnits.length && !namedUnits.some(entity => context.has(entity.id))) return [];
    const matches = entities.filter(entity => context.has(entity.id)).map(entity => ({...entity,...context.get(entity.id)}));
    if (!matches.length) return [];
    const kinds = [...new Set(matches.map(entity => entity.kind))];
    const score = matches.reduce((sum,entity) => sum + entity.weight,0) + Number(tip.important) * 5;
    return [{tip,matches,kinds,score}];
  }).sort((a,b) => b.score - a.score || b.tip.sourceUpdated.localeCompare(a.tip.sourceUpdated));
}

function compRelatedTipsMarkup(comp,category = "") {
  const related = relatedCompTips(comp);
  const selected = category ? related.filter(row => row.kinds.includes(category)) : related;
  const labels = {unit:"Tướng",item:"Trang bị",augment:"Lõi"};
  const filters = [["","Tất cả"],...Object.entries(labels)].map(([key,label]) => {
    const count = key ? related.filter(row => row.kinds.includes(key)).length : related.length;
    return '<button type="button" data-comp-tip-filter="' + key + '" aria-pressed="' + (key === category) +
      '"' + (count ? '' : ' disabled') + '>' + label + '<span>' + count + '</span></button>';
  }).join("");
  const card = ({tip,matches}) => {
    const reasons = [...new Set(matches.map(entity => entity.name + ' (' + entity.basis.toLowerCase() + ')'))];
    const context = '<p class="tip-match-reason">' + reasons.map(esc).join(' · ') + '</p>';
    return dataTipCard(tip,false,context);
  };
  const grid = rows => '<div class="guide-tips datatft-tip-grid">' + rows.map(card).join("") + '</div>';
  return '<section id="sheet-related-tips" class="comp-related-tips" tabindex="-1" aria-labelledby="comp-tips-title" data-comp="' +
    esc(comp.id) + '" data-board="' + esc(comp.selectedBoard || '') + '" data-stage="' + esc(comp.selectedStage || '') +
    '"><div class="tip-section-heading"><h3 id="comp-tips-title">Mẹo liên quan</h3><a href="#meo/datatft">Tất cả mẹo ↗</a></div>' +
    '<p class="tip-library-note">Mẹo được chọn theo tướng trên bàn, trang bị và lõi của nhánh này. Đọc điều kiện để biết khi nào mẹo có tác dụng.</p>' +
    '<div class="comp-tip-filters" role="group" aria-label="Lọc mẹo liên quan">' + filters + '</div>' +
    (selected.length ? grid(selected.slice(0,4)) + (selected.length > 4 ? '<details class="comp-tips-more"><summary>Thêm ' +
      (selected.length - 4) + ' mẹo liên quan</summary>' + grid(selected.slice(4)) + '</details>' : '') :
      '<p class="comp-tips-empty">Chưa có mẹo cho nhánh này.</p>') + '</section>';
}

document.addEventListener("click",event => {
  const button = event.target.closest('[data-comp-tip-filter]');
  if (!button) return;
  const section = button.closest('#sheet-related-tips');
  const substitutions = section.closest("#comp-detail")?.dataset.selectedSubstitutions?.split("+");
  const comp = compWithBoard(catalogueById[section.dataset.comp],section.dataset.board,section.dataset.stage,substitutions);
  const category = button.dataset.compTipFilter;
  hideSheetHint();
  section.outerHTML = compRelatedTipsMarkup(comp,category);
  document.querySelector('[data-comp-tip-filter="' + category + '"]').focus({preventScroll:true});
});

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
  const selectedId = tipLegacyIds[segment] || Number(segment.replace(/^datatft-/,""));
  const selectedTip = window.TFT_DATATFT_TIPS.entries.find(tip => tip.id === selectedId);
  if (selectedTip) {
    document.getElementById("tips-result-count").textContent = "Chi tiết mẹo · DataTFT";
    container.innerHTML = '<section class="tip-reader"><a class="tip-back" href="#meo/datatft">← Danh sách mẹo</a>' +
      dataTipCard(selectedTip,true) + '</section>';
    return;
  }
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
      '<p class="tip-library-note">Mẹo được tóm tắt từ DataTFT. Với thẻ so sánh Cờ Vàng, đọc phần dành cho ĐTCL PC để áp dụng trong trận.</p>' +
      '<div class="guide-tips datatft-tip-grid">' + tips.map(tip => dataTipCard(tip)).join("") + '</div></section>' : '') +
    (!basicCount && !tips.length ? '<p class="empty tips-empty">Không có mẹo khớp bộ lọc. Thử tên tướng, trang bị hoặc lõi khác.</p>' : '');
}

function renderTipLibrary() {
  const data = window.TFT_DATATFT_TIPS;
  const segment = location.hash.split("/")[1] || "";
  if (/^[1-9]$/.test(segment)) Object.assign(tipFilters,{query:"",category:"",status:""});
  const isDetail = data.entries.some(tip => tip.id === (tipLegacyIds[segment] || Number(segment.replace(/^datatft-/,""))));
  const selected = segment === "tuong-tac" || segment.startsWith("datatft-") || tipLegacyIds[segment] ? "datatft" :
    ["datatft",...tipChapters.map(chapter => chapter.slug)].includes(segment) ? segment : "";
  const tab = (slug,label) => '<a href="#meo' + (slug ? '/' + slug : '') + '"' + (selected === slug ? ' aria-current="page"' : '') + '>' + label + '</a>';
  getView().innerHTML = '<section class="subview utility-route tips-route" id="tip-library">' +
    seasonHeading("Mẹo chơi","Mẹo theo từng giai đoạn và cách dùng tướng, trang bị, lõi trong trận.",unitId("Gwen")) +
    '<div class="tip-library-meta"><span>Mùa ' + data.season + ' · ' + data.platform + '</span><span>Đã kiểm tra ' + data.sourceCount +
    ' mục DataTFT</span><span>Ngày kiểm tra ' + data.checked + '</span></div>' +
    '<nav class="route-tabs chapter-tabs" aria-label="Nhóm mẹo">' + tab("","Tất cả") + tipChapters.map(chapter => tab(chapter.slug,chapter.label)).join("") +
    tab("datatft","DataTFT · " + data.sourceCount) + '</nav><div class="tip-library-tools"' + (isDetail ? ' hidden' : '') + '>' +
    '<label class="tip-search"><span>Tìm mẹo</span><input class="field" type="search" id="tips-search" value="' + esc(tipFilters.query) +
    '" placeholder="Tên tướng, món đồ, lõi hoặc từ khóa…"></label>' +
    '<label><span>Chủ đề</span><select class="field" id="tips-category" aria-label="Chủ đề">' + option("","Mọi chủ đề",tipFilters.category) +
    option("important","Đáng chú ý",tipFilters.category) + Object.entries(tipCategories).map(([key,label]) => option(key,label,tipFilters.category)).join("") + '</select></label>' +
    '<label><span>Loại mẹo</span><select class="field" id="tips-status" aria-label="Loại mẹo">' + option("","Mọi loại",tipFilters.status) +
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
