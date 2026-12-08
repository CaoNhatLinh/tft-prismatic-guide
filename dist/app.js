"use strict";

const { units, traits, entries, items } = window.TFT_DATA;
const playbook = window.PLAYBOOK;
const $ = (selector, parent = document) => parent.querySelector(selector);
const normalize = (value = "") => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/[’']/g, "'");
const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
const split = (value = "") => value ? value.split("|") : [];
const sourceFilters = { datatft:"DataTFT", academy:"TFT Academy", cn:"Nguồn Trung Quốc", pro:"Tuyển thủ / MXH", casita:"La Casita", flow:"TFT Flow", raptor:"Demacian Raptor" };
const dataTft = window.DATATFT_STATS;
const viCount = new Intl.NumberFormat("vi-VN");
const viMetric = new Intl.NumberFormat("vi-VN",{minimumFractionDigits:2,maximumFractionDigits:2});
const viReviewTime = new Intl.DateTimeFormat("vi-VN",{timeZone:"Asia/Ho_Chi_Minh",dateStyle:"short",timeStyle:"short"});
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
const itemName = name => referenceItem(name)?.vi || name;
const displayOption = (category, name) => {
  const localized = referenceEntry(category,name)?.vi;
  if (localized) return localized;
  if (category === "emblem") {
    const trait = name.replace(/ Emblem$/i, "");
    return "Ấn " + (playbook.traitVi[trait] || (trait.toLowerCase() === "illbeats" ? "Illbeats" : trait));
  }
  return category === "augment" ? name : itemName(name);
};

initializeReference();

function parseBoard(board) {
  return split(board).map(position => {
    const [name, placement] = position.split("@");
    const [hex, itemNames = ""] = placement.split(":");
    return { unit:unitId(name), position:Number(hex), items:itemNames.split(",").filter(Boolean).map(name => boardItem("DA_" + name)) };
  });
}

function parseCompBoard(plan) {
  const seen = new Set();
  const roster = parseBoard(plan.board).map(member => {
    const copy = seen.has(member.unit);
    seen.add(member.unit);
    return {...member, star:2, copy};
  });
  const levelNine = plan.levelNine && {
    ...plan.levelNine, roster:[...roster,...parseBoard(plan.levelNine.add).map(member => ({...member,star:plan.levelNine.star ?? 2}))]
  };
  let smeechPlan;
  if (plan.smeechPlan) {
    const {bench,add,twoStar = []} = plan.smeechPlan;
    const removed = levelNine.roster.filter(member => bench.includes(member.position));
    const added = parseBoard(add).map(member => {
      const requiredStar = twoStar.includes(unitLabel(member.unit));
      return {...member,star:requiredStar ? 2 : 1,requiredStar};
    });
    smeechPlan = {...plan.smeechPlan,removed,added,
      roster:[...levelNine.roster.filter(member => !bench.includes(member.position)),...added]};
  }
  return {...plan,roster,levelNine,smeechPlan,carries:split(plan.carries).map(unitId)};
}

const guideDetails = Object.fromEntries(playbook.guides.map(row => {
  const [id, title, damage, carries, signal, early, mid, late, caution, pivot, requirement] = row.split("~");
  return [id, { title, damage, carries:split(carries).map(unitId), signal, early, mid, late, caution, pivot:split(pivot), requirement }];
}));

function latestCompTierReview(reviews) {
  return reviews.filter(review => review.patch === livePatch.version && !review.variant &&
    Object.hasOwn(grades,review.tier) && Number.isFinite(Date.parse(review.updated)))
    .sort((a,b) => Date.parse(b.updated) - Date.parse(a.updated) || Number(b.kind === "datatft") - Number(a.kind === "datatft"))[0];
}

const catalogue = [...entries.map(entry => ({...entry,family:"flow"})), ...playbook.extra.map(entry => {
  const boards = entry.boards?.map(parseCompBoard);
  const roster = entry.roster?.map(member => ({...member,items:member.items.map(boardItem)}));
  return {
    ...entry, boards, roster:roster || boards?.[0]?.roster || parseBoard(entry.board),
    conditions:entry.conditions || [], core:entry.core || [], curated:!entry.family
  };
})].map(entry => {
  const tierReviews = playbook.tierReviews?.[entry.id] || [];
  const tierReview = latestCompTierReview(tierReviews);
  const recentStats = dataTft.comps[entry.id];
  return {
    ...entry, ...guideDetails[entry.id], tierReviews, tierReview, recentStats,
    sources:[...new Set([...(entry.sourceKeys || []),...(playbook.sourceRefs[entry.id] || [])])].map(key => playbook.socialSources[key]),
    sourceRank:playbook.sourceRanks[entry.id],
    baseTier:entry.tier, tier:tierReview?.tier || recentStats?.tier || playbook.tierAdjustments[entry.id] || entry.tier
  };
});
const catalogueById = Object.fromEntries(catalogue.map(entry => [entry.id, entry]));
const sortTier = (a,b) => grades[a.tier] - grades[b.tier] || (a.curated ? 1 : 0) - (b.curated ? 1 : 0) || a.title.localeCompare(b.title,"vi");
catalogue.sort(sortTier);
const primaryCatalogue = catalogue.filter(comp => compPrimary(comp.id) === comp.id);
const conditionalCount = uniqueCompRows(catalogue.filter(entry => entry.requirement)).length;
const allPresets = Object.fromEntries(playbook.smeech.map(preset => [preset.id, preset]));
const unitList = [...unitIds].sort((a,b) => unitLabel(a).localeCompare(unitLabel(b),"vi"));
const keyTraits = ["Jazz","Hyperpop","Ionic Spark","Classical","K/DA","Beach Pop","Rock","True Damage","Pentakill","Heartsteel","Gu Feng","EDM"].map(traitId);
const emblemTraits = Object.keys(traits).filter(id => !traits[id].tags.includes("unique") && !["Mystical Instrument","Collab","EDM","Gu Feng","R&B","Encore","Trickshot"].includes(traits[id].name)).sort((a,b) => traitName(a).localeCompare(traitName(b),"vi"));
const kda = traitId("K/DA");
const requiredTraits = 9;

function compWithBoard(comp, key, stage) {
  const plan = comp.boards?.find(board => board.key === key) || comp.boards?.[0];
  if (!plan) return comp;
  const selectedStage = stage === "smeech" && plan.smeechPlan ? "smeech" :
    (stage === "9" || stage === "smeech") && plan.levelNine ? "9" : "8";
  const roster = selectedStage === "smeech" ? plan.smeechPlan.roster : selectedStage === "9" ? plan.levelNine.roster : plan.roster;
  return {...comp,...plan,roster,selectedBoard:plan.key,selectedStage};
}

function compDetailHash(comp) {
  const branch = comp.selectedBoard ? "/" + comp.selectedBoard : "";
  const stage = comp.selectedStage && comp.selectedStage !== "8" ? "/" + comp.selectedStage : "";
  return "#doi-hinh/" + comp.id + branch + stage;
}

function compMembers(comp) {
  if (!comp.boards) return comp.roster;
  const distinct = new Map();
  for (const plan of comp.boards) {
    for (const member of plan.levelNine?.roster || plan.roster) distinct.set(member.unit + ":" + member.items.join(","),member);
  }
  return [...distinct.values()];
}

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
  const counted = new Set();
  const collabId = traitId("Collab");
  const variable = new Set(collab);
  for (const member of [...board].sort((a,b) => b.star - a.star)) {
    const native = units[member.id].traits;
    const counts = new Set([...native, member.emblem, ...(member.extraEmblems || [])]);
    if (variable.has(member.id)) counts.add(collabId);
    for (const id of counts) {
      if (!traits[id] || !traits[id].levels[0]) continue;
      const key = member.id + ":" + id;
      if (counted.has(key)) continue;
      counted.add(key);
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
function teamBoard(comp, goals = compStars(comp), emblems = exampleEmblem(comp.id)) {
  const levels = new Map(goals.filter(goal => goal.priority === "main" || goal.priority === "upgrade")
    .map(goal => [goal.id,goal.star]));
  return comp.roster.map(row => makeState(row.unit,row.copy ? row.star : levels.get(row.unit) || row.star,emblems[row.unit]));
}
const teamTraits = comp => evaluate(teamBoard(comp));

function selectedTraitLabels(comp) {
  return teamTraits(comp).filter(t => t.active && !t.unique)
    .sort((a,b) => (keyTraits.includes(b.id) ? 1 : 0) - (keyTraits.includes(a.id) ? 1 : 0) || b.active - a.active)
    .map(t => t.active + " " + traitName(t.id));
}
function activeUnlocks(comp) {
  return [...new Set(comp.roster.filter(row => units[row.unit].unlock).map(row => row.unit))];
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
const favorite = new Set([...readStars()].map(compPrimary));
const ui = {
  page:"", detail:null, smeechChoice:0, catalogueView:"tiers", filter:{ text:"",tier:"",pace:"",damage:"",source:"",favorite:false,smeech:false },
  flexKind:"gear", flexQuery:"", flexTier:"", flexRarity:"", flexChosen:new Set(), flexAll:false, builder:{ preset:playbook.smeech[0].id, board:presetBoard(playbook.smeech[0]), level:9, collab:new Set(), locked:"", status:"" },
  unlockSearch:"", unlockCost:"", armory:{unitQuery:"",cost:"",kind:"gear",itemQuery:"",tier:"",rarity:""}
};
const getView = () => $("#view");
const dialog = $("#comp-detail");

function favoriteToggle(id) {
  if (favorite.has(id)) favorite.delete(id); else favorite.add(id);
  try { localStorage.setItem("prismatic-favorites",JSON.stringify([...favorite])); } catch { /* use in-memory state */ }
  const saved = favorite.has(id);
  for (const button of document.querySelectorAll('[data-mark="' + id + '"]')) {
    button.setAttribute("aria-pressed",String(saved));
    button.setAttribute("aria-label",(saved ? "Bỏ lưu " : "Lưu ") + catalogueById[id].title);
    button.textContent = saved ? "★" : "☆";
  }
  if (ui.page === "doi-hinh" && ui.filter.favorite && dialog.open === false) renderCatalogueResults();
}
function option(value, label, current = "") {
  return '<option value="' + esc(value) + '"' + (String(current) === String(value) ? ' selected' : '') + '>' + esc(label) + '</option>';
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
function tierBadge(tier) { return '<span class="tier ' + tier + '" data-rank="' + tier + '" aria-label="Tier ' + tier + '">' + tier + '</span>'; }
function markButton(comp) {
  const id = compPrimary(comp.id);
  const saved = favorite.has(id);
  return '<button class="mark" type="button" data-mark="' + id + '" aria-label="' + (saved ? 'Bỏ lưu ' : 'Lưu ') + esc(catalogueById[id].title) + '" aria-pressed="' + saved + '">' + (saved ? '★' : '☆') + '</button>';
}
function splashPath(id) {
  return "assets/splashes/" + id + ".webp";
}
function compCard(comp, matchText = "") {
  const roster = [...new Set([...comp.carries, ...comp.roster.map(row => row.unit)])].filter(id => units[id]);
  const tags = selectedTraitLabels(comp).slice(0,2);
  const goals = compStars(comp).filter(row => row.priority === "main").slice(0,2);
  const hasSmeech = usesSmeech(comp);
  const art = roster[0] ? splashPath(roster[0]) : "assets/venue.webp";
  return '<article class="comp album-card"><button class="card-main" type="button" data-open="' + comp.id + '" aria-label="Xem đội hình ' + esc(comp.title) + '">' +
    '<span class="album-art"><img src="' + esc(art) + '" alt="" loading="lazy" decoding="async" width="900" height="400">' + tierBadge(comp.tier) + '</span>' +
    '<span class="album-label"><span class="card-title">' + esc(comp.title) + '</span><span class="card-meta"><span>' + esc(playbook.paces[comp.pace]) + '</span><span>' + esc(comp.damage) + '</span>' +
    (comp.ceiling && comp.ceiling !== comp.tier ? '<span title="Tiềm năng khi có điều kiện phù hợp">Trần ' + esc(comp.ceiling) + '</span>' : '') + '</span>' +
    '<span class="card-desc">' + esc(matchText || comp.signal) + '</span><span class="comp-cover">' + roster.slice(0,5).map(cover).join("") + '</span></span></button>' +
    '<div class="card-foot"><div class="card-tags">' + tags.map(tag => '<span class="tag">' + esc(tag) + '</span>').join("") +
    goals.map(({id,star}) => '<span class="tag star-tag">' + esc(unitLabel(id)) + ' ' + star + '★</span>').join("") +
    (hasSmeech ? '<button class="tag lime tag-button" type="button" data-open-smeech="' + comp.id + '">Smeech ↗</button>' : '') + (comp.requirement ? '<span class="tag warn">Có điều kiện</span>' : '') + '</div>' + markButton(comp) + '</div></article>';
}
function isReroll(comp) { return comp.pace.startsWith("reroll"); }
function catalogueRank(comp) { return comp.requirement ? "X" : comp.tier; }

function compTierTile(comp) {
  const lead = comp.carries.find(id => units[id]) || comp.roster[0].unit;
  const [name, ...variants] = comp.title.split(" · ");
  const description = [comp.title, "Tier " + comp.tier, comp.requirement].filter(Boolean).join(" · ");
  return '<li class="comp-tier-tile"><button class="comp-tier-open" type="button" data-open="' + esc(comp.id) + '" title="' + esc(description) +
    '" aria-label="Xem đội hình ' + esc(description) + '"><span class="comp-tier-icon cost-' + units[lead].cost + '">' +
    '<img src="' + esc(units[lead].image) + '" loading="lazy" decoding="async" width="64" height="72" alt=""></span>' +
    (comp.requirement ? '<span class="comp-base-rank" data-rank="' + esc(comp.tier) + '">' + esc(comp.tier) + '</span>' : '') +
    '<span class="comp-tier-name">' + esc(name) + '</span>' +
    (variants.length ? '<span class="comp-tier-variant">' + esc(variants.join(" · ")) + '</span>' : '') + '</button>' + markButton(comp) + '</li>';
}
function compTierRows(comps) {
  const groups = new Map([...Object.keys(grades), "X"].map(rank => [rank, []]));
  for (const comp of comps) groups.get(catalogueRank(comp)).push(comp);
  return [...groups].filter(([, teams]) => teams.length).map(([rank, teams]) => {
    const title = rank === "X" ? "Tình huống" : "Tier " + rank;
    return '<section class="comp-tier-row" data-rank="' + rank + '" aria-label="' + title + '">' +
      '<h3 class="comp-tier-heading"><strong>' + rank + '</strong><small>' + (rank === "X" ? title : teams.length + ' đội hình') + '</small></h3>' +
      '<div class="comp-tier-panel"><ul class="comp-tier-track" id="comp-tier-' + rank + '" tabindex="0" aria-label="' +
      title + '">' + teams.map(compTierTile).join("") + '</ul></div></section>';
  }).join("");
}

let tierDrag = null;
let draggedTierTrack = null;

document.addEventListener("pointerdown", event => {
  draggedTierTrack = null;
  const track = event.target.closest?.(".comp-tier-track");
  if (event.pointerType !== "mouse" || event.button !== 0 || !track || track.scrollWidth <= track.clientWidth ||
      event.clientY >= track.getBoundingClientRect().top + track.clientHeight) return;
  tierDrag = {track, pointer:event.pointerId, start:event.clientX, scroll:track.scrollLeft, moved:false};
});
document.addEventListener("pointermove", event => {
  const drag = tierDrag;
  if (!drag || event.pointerId !== drag.pointer || !drag.track.isConnected) return;
  const delta = event.clientX - drag.start;
  if (!drag.moved) {
    if (Math.abs(delta) < 5 || !(event.buttons & 1)) return;
    drag.track.setPointerCapture(event.pointerId);
    drag.track.classList.add("is-dragging");
    drag.moved = true;
  }
  event.preventDefault();
  drag.track.scrollLeft = drag.scroll - delta;
});
function finishTierDrag(event) {
  const drag = tierDrag;
  if (!drag || event.pointerId !== drag.pointer) return;
  tierDrag = null;
  drag.track.classList.remove("is-dragging");
  if (drag.moved) draggedTierTrack = drag.track;
}
document.addEventListener("pointerup",finishTierDrag);
document.addEventListener("pointercancel",finishTierDrag);
document.addEventListener("lostpointercapture",finishTierDrag);
document.addEventListener("dragstart",event => {
  if (event.target.closest?.(".comp-tier-track")) event.preventDefault();
});
document.addEventListener("click",event => {
  const track = draggedTierTrack;
  draggedTierTrack = null;
  if (event.detail && track?.contains(event.target)) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
},true);

function renderCatalogue() {
  const f = ui.filter;
  const tierFilters = [["", "Tất cả"], ...Object.keys(grades).map(tier => [tier,tier])];
  if (conditionalCount) tierFilters.push(["X", "X · Tình huống"]);
  getView().innerHTML = '<section class="view-section venue-catalogue">' +
    seasonHeading("Đội hình mùa 19","Nhạc Hội Muôn Màu · Live " + livePatch.version,unitId("Smeech")) +
    '<div class="control-panel"><div class="filter-line">' + searchInput("comp-search",f.text,"Tìm tướng, tộc/hệ hoặc đội hình") +
    '<select class="field" id="pace" aria-label="Nhịp lên cấp">' + option("","Mọi nhịp lên cấp",f.pace) + option("reroll","Reroll",f.pace) + ["fast8","fast9","fast10"].map(pace => option(pace,playbook.paces[pace],f.pace)).join("") + '</select>' +
    '<select class="field" id="damage" aria-label="Loại sát thương">' + option("","Mọi loại sát thương",f.damage) + ["AD","AP","Hỗn hợp"].map(t => option(t,t,f.damage)).join("") + '</select>' +
    '</div>' +
    '<div class="tier-bar"><span class="filter-label">Tier</span>' + tierFilters.map(([tier,label]) =>
      '<button type="button" class="chip" data-tier="' + tier + '"' + (tier ? ' data-rank="' + tier + '"' : '') +
      ' aria-pressed="' + (f.tier === tier) + '">' + label + '</button>').join("") +
    chip("Smeech","data-catalogue-toggle","smeech",f.smeech,"action") + chip("★ Đã lưu","data-catalogue-toggle","favorite",f.favorite,"action") +
    '<select class="field source-filter" id="source" aria-label="Nguồn đội hình">' + option("","Tất cả nguồn",f.source) +
    Object.entries(sourceFilters).map(([key,label]) => option(key,label,f.source)).join("") + '</select>' +
    '<button class="chip" type="button" data-clear-catalogue>Đặt lại</button></div></div>' +
    '<div class="list-heading"><span id="catalogue-count" aria-live="polite"></span>' +
    '<div class="catalogue-view-switch" role="group" aria-label="Cách hiển thị đội hình">' +
    [["tiers","Theo tier"],["cards","Thẻ đội hình"]].map(([view,label]) => '<button type="button" data-catalogue-view="' + view +
      '" aria-controls="catalogue-grid" aria-pressed="' + (ui.catalogueView === view) + '">' + label + '</button>').join("") + '</div>' +
    '<a href="' + dataTftSource.explorer + '" target="_blank" rel="noopener">Thống kê DataTFT ↗</a></div><div id="catalogue-grid"></div></section>';
  renderCatalogueResults();
}
function renderCatalogueResults() {
  const { text,tier,pace,damage,source,smeech,favorite:onlySaved } = ui.filter;
  const terms = normalize(text.trim()).split(/\s+/).filter(Boolean);
  const candidates = catalogue.filter(comp => {
    if (damage && comp.damage !== damage || pace && (pace === "reroll" ? !isReroll(comp) : comp.pace !== pace)) return false;
    if ((onlySaved && !favorite.has(compPrimary(comp.id))) || (smeech && !usesSmeech(comp))) return false;
    const matchesSource = comp.family === source || comp.tierReviews.some(review => review.kind === source) ||
      (source === "datatft" ? comp.recentStats : comp.sources.some(entry => entry.kind === source));
    if (source && !matchesSource) return false;
    const searchable = normalize([comp.title,comp.signal,comp.recentStats ? "DataTFT" : "",...comp.tierReviews.flatMap(review => [review.name,review.title]),...comp.conditions.map(tag => tag.name),...comp.sources.map(source => source.name),
      ...compMembers(comp).flatMap(row => [unitLabel(row.unit),units[row.unit].name,row.unit === "da_baronnashor19" ? "3ron" : "",
        ...units[row.unit].traits.map(id => traitName(id)),...units[row.unit].traits.map(id => traits[id]?.name)])].join(" "));
    return terms.every(term => searchable.includes(term));
  });
  // Pick one qualifying board per group before applying the tier filter.
  candidates.sort((a,b) => Number(Boolean(a.requirement)) - Number(Boolean(b.requirement)) ||
    grades[a.tier] - grades[b.tier] ||
    Number(compPrimary(a.id) !== a.id) - Number(compPrimary(b.id) !== b.id));
  const comps = uniqueCompRows(candidates).filter(comp => !tier || catalogueRank(comp) === tier);
  $("#catalogue-count").innerHTML = '<strong>' + comps.length + '</strong> / ' + primaryCatalogue.length + ' đội hình';
  const grid = $("#catalogue-grid");
  const tiers = ui.catalogueView === "tiers";
  grid.className = tiers ? "comp-tier-list" : "card-grid";
  grid.innerHTML = !comps.length ? '<p class="empty">Không có đội hình khớp bộ lọc.</p>' :
    tiers ? compTierRows(comps) : comps.map(comp => compCard(comp)).join("");
}


function portrait(id, width = 38, imagePath) {
  const unit = units[id];
  const height = Math.round(width * unitArtHeight / unitArtWidth);
  const frame = "portrait cost-" + unit.cost;
  const image = '<img class="' + (unit.unlock ? "portrait-art" : frame) + '" src="' + esc(imagePath || unit.image) + '" alt="" width="' + width + '" height="' + height + '" loading="lazy">';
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

function arenaPortrait(id) {
  const name = unitLabel(id);
  const initials = name.split(/\s+/).slice(0,2).map(word => word[0]).join("");
  const photo = units[id].image;
  return '<span class="stage-initials" aria-hidden="true">' + esc(initials) + '</span>' +
    (photo ? '<span class="stage-photo" aria-hidden="true" style="background-image:url(' + esc(JSON.stringify(splashPath(id))) + '),url(' + esc(JSON.stringify(photo)) + ')"></span>' : '');
}

function boardMarkup(roster,goals,emblems,unitBadges = null) {
  const positions = new Map(roster.map(member => [member.position,member]));
  const stars = new Map(goals.map(row => [row.id,row]));
  return '<div class="tactical-stage"><div class="arena-scroll" role="group" aria-label="Sơ đồ xếp đội, từ hàng trước đến hàng sau">' +
    '<div class="arena-floor"><div class="stage-edge"><span>Tuyến trước</span></div><div class="arena-rink">' +
    Array.from({length:4}, (_, row) => '<div class="arena-row">' + Array.from({length:7},(_,col) => {
      const member = positions.get(row * 7 + col);
      if (!member) return '<span class="hex empty-hex" aria-hidden="true"><span class="stage-core"></span></span>';
      const id = member.unit;
      const name = unitLabel(id);
      const badge = member.copy || member.requiredStar ? {star:member.star} : stars.get(id);
      const emblem = emblems[id] && referenceItem(traits[emblems[id]].name + " Emblem");
      const gear = (emblem ? optionImage(emblem,15) : "") + member.items.map(itemIcon).join("");
      const label = [name, "Hàng " + (row + 1) + ", cột " + (col + 1), units[id].cost + " vàng",
        units[id].unlock && "Cần mở khóa", badge && (member.copy ? "Bản sao " : badge.priority === "optional" ? "Tùy chọn " : "") + badge.star + " sao",
        emblem && displayOption(emblem.kind,emblem.name), ...member.items.filter(key => items[key]).map(key => itemName(items[key].name))
      ].filter(Boolean).join(" · ");
      return '<a class="hex filled cost-' + units[id].cost + '" href="' + unitRoute(id) + '" title="' + esc(label) + '" aria-label="' + esc(label) + '">' +
        '<span class="stage-core">' + arenaPortrait(id) + '</span>' + (unitBadges ? unitBadges(id) : '') +
        (badge ? '<span class="hex-stars' + (badge.priority === "optional" ? ' optional' : '') + '" aria-hidden="true">' + '★'.repeat(badge.star) + '</span>' : '') +
        (units[id].unlock ? portraitLockIcon() : '') +
        '<small class="hex-name' + (name.length > 11 ? ' long-name' : '') + '">' + esc(name) + '</small>' +
        (gear ? '<span class="hex-items" aria-hidden="true">' + gear + '</span>' : '') + '</a>';
    }).join("") + '</div>').join("") + '</div><div class="stage-edge"><span>Tuyến sau</span></div></div></div></div>';
}

function unlockRow(id) {
  const unit = units[id];
  const level = unit.unlock.level || (unit.name === "Rakan" ? 8 : 0);
  return '<article class="unlock-row">' + portrait(id,56) + '<div><div class="unlock-name"><a class="unlock-unit-link" href="' + unitRoute(id) + '">' + esc(unitLabel(id)) + '</a>' +
    '<span class="tag">' + unit.cost + ' vàng</span>' + (level ? '<span class="tag">Cấp ' + level + '+</span>' : '') +
    (unit.name === "Seraphine" ? '<span class="tag warn">Trước chợ 2-4</span>' : '') + '</div>' +
    '<p>' + esc(unlockText(id)) + '</p></div></article>';
}

function openDetail(id, jumpToSmeech = false, boardKey, boardStage) {
  const base = catalogueById[id];
  if (!base) return;
  const unlockBranch = jumpToSmeech && base.boards?.filter(plan => plan.smeechPlan)
    .sort((a,b) => a.smeechPlan.removed.length - b.smeechPlan.removed.length)[0];
  const comp = compWithBoard(base,unlockBranch?.key || boardKey,unlockBranch ? "smeech" : boardStage);
  ui.detail = id;
  ui.smeechChoice = 0;
  const goals = compStars(comp);
  const showSmeech = !comp.boards && usesSmeech(comp);
  const unlocks = activeUnlocks(comp);
  const roster = comp.roster.map(row => unitLabel(row.unit)).join(", ");
  const boardAttribute = comp.selectedBoard ? ' data-board-key="' + esc(comp.selectedBoard) +
    '" data-board-stage="' + esc(comp.selectedStage) + '"' : '';
  const smeech = showSmeech ? '<section class="detail-section smeech-inline" id="detail-smeech" aria-labelledby="smeech-title"></section>' : '';
  const unlockPanel = unlocks.length ? '<section class="sheet-panel sheet-unlocks"><h3>Tướng cần mở khóa</h3><div class="unlock-list">' +
    unlocks.map(unlockRow).join("") + '</div></section>' : '';
  const nav = '<nav class="sheet-index" aria-label="Trong đội hình này">' +
    [["sheet-formation","Bàn đấu"],["sheet-build","Trang bị"],["sheet-advice","Cách chơi"]].map(([target,label]) =>
      '<button type="button" data-sheet-jump="' + target + '">' + label + '</button>').join("") +
    (showSmeech ? '<button type="button" data-jump-smeech>Bàn mở Smeech</button>' : '') + '</nav>';
  $("#detail-body").innerHTML = sheetHeader(comp) + '<div class="detail-scroll">' + nav +
    '<div class="sheet-layout"><div class="sheet-main"><div id="sheet-formation" tabindex="-1">' +
    compBoardPicker(comp) + tacticalCompBoard(comp,goals,exampleEmblem(id)) +
    '</div><div class="sheet-board-foot">' + teamPlannerButton(comp.roster.map(row => row.unit)) +
    '<details class="team-copy-names"><summary>Danh sách tướng</summary><p>' + esc(roster) +
    '</p></details><button type="button" data-copy="' + id + '"' + boardAttribute + '>Sao chép tên</button>' +
    '<button type="button" data-copy-link="' + id + '"' + boardAttribute + '>Sao chép liên kết</button><span id="copy-status" role="status"></span></div>' +
    compVariations(comp) + positioningPanel(comp) + '<div id="sheet-advice" tabindex="-1">' + notesPanels(comp) + '</div>' +
    smeech + unlockPanel + '</div><aside class="sheet-sidebar" aria-label="Trang bị và cách chọn bài">' +
    '<div id="sheet-build" tabindex="-1">' + detailLoadout(comp) + '</div>' +
    '<section class="sheet-panel sheet-signal"><h3>Khi nào nên chơi?</h3><p>' + esc(comp.signal) + '</p></section>' +
    '<div class="loadout-desk">' + loadoutPriority(comp) + '</div>' +
    goalMarkup(goals) + encounterPanel(comp) +
    '<details class="sheet-more-items"><summary>Lõi, ấn và tạo tác gợi ý</summary>' + conditionPanel(comp) +
    '</details></aside></div>' + referenceMarkup(comp) + '</div>';
  if (showSmeech) renderInlineSmeech(comp);
  if (!dialog.open) dialog.showModal();
  $(".detail-scroll").scrollTop = 0;
  $(".close",dialog).focus({preventScroll:true});
  if (unlockBranch) $('[data-comp-stage="smeech"]',dialog)?.focus({preventScroll:true});
  else if (jumpToSmeech) focusSmeech();
  return comp;
}

async function copyTeam(id, button, link = false) {
  const comp = compWithBoard(catalogueById[id],button.dataset.boardKey,button.dataset.boardStage);
  const text = link ? new URL(compDetailHash(comp),location.href).href : comp.roster.map(row => unitLabel(row.unit)).join(", ");
  try {
    await writeClipboard(text,button);
    if (ui.detail === id) $("#copy-status").textContent = link ? "Đã sao chép liên kết." : "Đã sao chép tên tướng.";
  } catch {
    if (ui.detail === id) $("#copy-status").textContent = link ? text : "Mở danh sách tướng bên cạnh để sao chép.";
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
  for (const member of compMembers(comp)) {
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
applyDataTftItemRanks(flexOptions.values());
for (const record of flexOptions.values()) record.rank = sourceRanking(record);

function routeTeamRow(comp, matchText = "") {
  const roster = [...new Set([...comp.carries,...comp.roster.map(member => member.unit)])];
  const stars = compStars(comp).filter(member => member.priority === "main").slice(0,2);
  const source = comp.sources[0];
  return '<article class="route-team">' +
    '<div class="route-team-top">' + tierBadge(comp.tier) + '<div><h4><button type="button" data-open="' + comp.id + '">' + esc(comp.title) + '</button></h4>' +
    '<p>' + [playbook.paces[comp.pace],comp.damage,...selectedTraitLabels(comp).slice(0,2)].filter(Boolean).map(esc).join(" · ") + '</p></div>' + markButton(comp) + '</div>' +
    '<div class="route-team-roster">' + roster.map(id => '<a href="' + unitRoute(id) + '" title="Tra ' + esc(unitLabel(id)) + '">' + portrait(id,88) + '<span>' + esc(unitLabel(id)) + '</span></a>').join("") + '</div>' +
    '<p class="route-team-signal">' + esc(matchText || comp.signal) + '</p><div class="route-team-foot">' +
    stars.map(({id,star}) => '<span>' + esc(unitLabel(id)) + ' ' + star + '★</span>').join("") +
    (comp.ceiling && comp.ceiling !== comp.tier ? '<span>Trần ' + esc(comp.ceiling) + '</span>' : '') +
    (comp.requirement ? '<span>Có điều kiện</span>' : '') +
    (source ? '<span>' + esc(source.kind === "cn" ? source.platform + " · Trung Quốc" : source.name.split(" · ")[0]) + '</span>' : '') +
    (usesSmeech(comp) ? '<button class="text-btn" type="button" data-open-smeech="' + comp.id + '">Mở Smeech</button>' : '') +
    '<button class="text-btn route-team-open" type="button" data-open="' + comp.id + '">Xem đội hình <span aria-hidden="true">↗</span></button></div></article>';
}

function renderFlex() {
  getView().innerHTML = '<section class="subview utility-route flex-route">' +
    seasonHeading("Tìm hướng xoay","Chọn đồ, ấn hoặc lõi đang có để tìm đội hình phù hợp.",unitId("Twisted Fate")) +
    '<div class="inventory-layout"><section class="inventory-tray"><h3>Đồ và lõi đang có</h3>' +
    '<div class="option-tabs route-tabs" role="group" aria-label="Loại đồ và lõi">' + Object.entries(referenceKinds).map(([kind,title]) => chip(title,"data-flex-tab",kind,ui.flexKind === kind)).join("") + '</div>' +
    '<div class="armory-filter-grid ' + (ui.flexKind === "augment" ? 'with-rarity' : '') + '">' +
    searchInput("flex-search",ui.flexQuery,"Tìm theo tên tiếng Việt hoặc tiếng Anh") +
    '<select class="field" id="flex-tier" aria-label="Tier đồ và lõi">' + rankOptions(ui.flexTier) + '</select>' +
    (ui.flexKind === "augment" ? '<select class="field" id="flex-rarity" aria-label="Bậc lõi">' + rarityOptions(ui.flexRarity) + '</select>' : '') +
    '</div>' + referenceTierHelp() + '<div class="option-grid ranked-flex" id="options-list" role="region" aria-label="Khay đồ và lõi"></div></section>' +
    '<aside class="inventory-selection"><div class="block-head"><h3>Đã chọn</h3><button class="text-btn" type="button" data-clear-flex>Xóa lựa chọn</button></div><div id="selected-options" aria-live="polite"></div></aside></div>' +
    '<section class="route-shortlist"><div class="block-head flex-result-title"><div><h3>Hướng chơi gợi ý</h3><p class="subtitle" id="flex-count" aria-live="polite"></p></div><label class="label-toggle"><input type="checkbox" id="flex-all"' + (ui.flexAll ? ' checked' : '') + '> Khớp toàn bộ</label></div><div class="route-team-list" id="flex-results"></div></section></section>';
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
  const scored = selected.length ? catalogue.map(comp => ({ comp,hits:selected.filter(cond => cond.matches.has(comp.id)) })).filter(rec => ui.flexAll ? rec.hits.length === selected.length : rec.hits.length) :
    ["ionic-jazz","classical-jhin","kda-flex-duo"].map(id => ({ comp:catalogueById[id],hits:[] }));
  scored.sort((a,b) => b.hits.length - a.hits.length || sortTier(a.comp,b.comp));
  const matches = uniqueCompRows(scored,row => row.comp);
  $("#flex-count").textContent = selected.length ? matches.length + (ui.flexAll ? " bài khớp toàn bộ lựa chọn" : " bài có ít nhất một lựa chọn phù hợp") : "Ba hướng dễ giữ đồ khi chưa chốt";
  $("#flex-results").innerHTML = matches.length ? matches.map(({comp,hits}) => routeTeamRow(comp,hits.length ?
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
function smeechBoardMarkup(board,presetId) {
  const presetPositions = new Map(catalogueById[presetId]?.roster.map(member => [member.unit,member.position]));
  const occupied = new Set(board.filter(member => presetPositions.has(member.id)).map(member => presetPositions.get(member.id)));
  const rangeStats = window.CHAMPION_DETAILS.byId;
  const frontCells = [3,2,4,1,5,0,6,10,9,11,8,12,7,13];
  const backCells = [21,27,22,26,23,25,24,14,20,15,19,16,18,17];
  const roster = board.map(member => {
    let position = presetPositions.get(member.id);
    if (position === undefined) {
      const ranged = (rangeStats[member.id]?.stats?.range || 1) >= 3;
      position = (ranged ? [...backCells,...frontCells] : [...frontCells,...backCells]).find(cell => !occupied.has(cell));
      occupied.add(position);
    }
    return {unit:member.id,position,items:member.items || []};
  });
  const stars = board.filter(member => member.star > 1);
  const emblems = Object.fromEntries(board.filter(member => member.emblem).map(member => [member.id,member.emblem]));
  return '<h4>Vị trí gợi ý</h4>' + boardMarkup(roster,stars,emblems);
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
  $("#builder-board").innerHTML = smeechBoardMarkup(board,ui.builder.preset);
  $("#builder-copy").innerHTML = teamPlannerButton(board.map(member => member.id));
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
  const tabs = '<nav class="route-tabs" aria-label="Mở khóa">' +
    '<a href="#mo-khoa"' + (showBuilder ? '' : ' aria-current="page"') + '>Nhiệm vụ mở khóa</a>' +
    '<a href="#mo-khoa/smeech"' + (showBuilder ? ' aria-current="page"' : '') + '>Bàn mở Smeech</a></nav>';
  const heading = seasonHeading(showBuilder ? "Bàn mở Smeech" : "Mở khóa tướng",
    showBuilder ? "Cấp 9 · Kích hoạt 9 tộc hệ thường" : "Hoàn thành nhiệm vụ để gặp tướng ở lần làm mới cửa hàng kế tiếp.",
    showBuilder ? unitId("Smeech") : unitId("Aurora"));
  getView().innerHTML = '<section class="subview utility-route unlock-route">' + heading + tabs +
    (showBuilder ? builderPanel() : unlockPanel()) + '</section>';
  if (showBuilder) renderBuilderResults();
  else renderUnlockList();
}
function builderPanel() {
  return '<div class="tactics-planner" id="smeech-builder"><div class="block-head"><h3>Xếp đội mở Smeech</h3><button type="button" class="btn" data-reset-board>Bàn trống</button></div>' +
  '<div class="preset-list">' + playbook.smeech.map(preset => chip(preset.label,"data-preset",preset.id,ui.builder.preset === preset.id)).join("") + '</div>' +
  '<p id="builder-note" class="subtitle"></p><div class="builder-layout"><div><div class="builder-controls">' +
  '<label>Cấp<select class="field" id="board-level">' + [7,8,9,10,11].map(n => option(n,"Cấp " + n,ui.builder.level)).join("") + '</select></label>' +
  '<form id="add-form"><label>Thêm tướng<select class="field" id="add-unit"></select></label><button type="submit" id="add-unit-button" class="btn primary">Thêm</button></form></div>' +
  '<p id="builder-status" class="subtitle" role="status"></p><section id="builder-board"></section><div id="builder-copy"></div><div id="builder-roster" class="builder-roster"></div></div>' +
  '<aside id="builder-progress" class="builder-progress" aria-live="polite"></aside></div></div>';
}
function unlockPanel() {
  return '<section id="unit-unlocks" class="mission-desk" aria-label="Điều kiện mở tướng"><div class="mission-tools">' +
    searchInput("unlock-search",ui.unlockSearch,"Tìm tên tướng hoặc điều kiện mở khóa") +
    '<select class="field" id="unlock-cost" aria-label="Giá tướng">' + option("","Mọi giá tướng",ui.unlockCost) +
    [...new Set(lockedIds.map(id => units[id].cost))].map(cost => option(cost,cost + " vàng",ui.unlockCost)).join("") + '</select>' +
    '<span id="unlock-count" role="status"></span></div><div id="unlock-results"></div></section>';
}

function missionRow(id) {
  const unit = units[id];
  const level = unit.unlock.level || (unit.name === "Rakan" ? 8 : 0);
  const related = catalogue.filter(comp => compMembers(comp).some(member => member.unit === id));
  const comps = related.length ? '<details><summary>' + related.length + ' đội hình</summary><div class="mission-links">' +
    related.map(comp => '<button type="button" data-open="' + comp.id + '">' + esc(comp.title) + '</button>').join("") +
    '</div></details>' : '<span class="no-matches">—</span>';
  return '<tr class="unlock-row"><th scope="row"><a class="mission-unit" href="' + unitRoute(id) + '">' + portrait(id,74) +
    '<span><strong>' + esc(unitLabel(id)) + '</strong><small>' + unit.cost + ' vàng</small></span></a></th><td class="mission-condition">' +
    esc(unlockText(id)) + '</td><td class="mission-level">' + (level ? 'Cấp ' + level + '+' : '<span aria-label="Không ghi mốc cấp">—</span>') +
    '</td><td class="mission-related">' + comps + '</td></tr>';
}

function renderUnlockList() {
  const query = normalize(ui.unlockSearch.trim());
  const matches = lockedIds.filter(id => (!ui.unlockCost || Number(ui.unlockCost) === units[id].cost) &&
    normalize([unitLabel(id),units[id].name,unlockText(id),...units[id].unlock.parts].join(" ")).includes(query));
  $("#unlock-count").textContent = matches.length === lockedIds.length ? lockedIds.length + " tướng" : matches.length + " / " + lockedIds.length + " tướng";
  $("#unlock-results").innerHTML = matches.length ? '<table class="mission-table" aria-label="Nhiệm vụ mở khóa tướng"><thead><tr>' +
    '<th scope="col">Tướng</th><th scope="col">Điều kiện trong trận</th><th scope="col">Cấp tối thiểu</th><th scope="col">Bài liên quan</th>' +
    '</tr></thead><tbody>' + matches.map(missionRow).join("") + '</tbody></table>' : '<p class="empty">Không tìm thấy tướng khớp bộ lọc.</p>';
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

function seasonHeading(title,subtitle,id) {
  return '<header class="season-heading"><div><h2>' + esc(title) + '</h2><p>' + esc(subtitle) + '</p></div>' +
    '<img src="' + esc(splashPath(id)) + '" width="900" height="400" alt="" class="season-art"></header>';
}

function patchChangeCards(changes) {
  return changes.map(([title,description,comp]) => '<article class="guide-tip"><h4>' + esc(title) + '</h4><p>' +
    esc(description) + '</p><a class="tip-related" href="#doi-hinh/' + esc(comp) + '">Xem đội hình liên quan ↗</a></article>').join("");
}

function renderPatchOverview() {
  getView().innerHTML = '<section class="subview utility-route tips-route">' +
    seasonHeading("Bản cập nhật " + livePatch.version,"Nhạc Hội Muôn Màu · Máy chủ chính thức · Đối chiếu " + livePatch.date,unitId("Gwen")) +
    '<div class="guide-chapters"><section class="guide-chapter" id="ban-va-sap-toi"><h3>' +
    esc(announcedPatch.version) + ' · Đã công bố ngày ' + esc(announcedPatch.date) + '</h3><div class="guide-tips">' +
    '<article class="guide-tip"><p>Riot đã công bố các thay đổi bên dưới. Cẩm nang dùng dữ liệu ' + esc(livePatch.version) +
    ' trong lúc chờ xác nhận bản cân bằng mới trên máy chủ.</p><a class="tip-related" href="' + esc(livePatch.source) +
    '" target="_blank" rel="noopener">Xem thông báo Riot ↗</a></article>' +
    patchChangeCards(announcedPatch.balance) + '<article class="guide-tip"><h4>Sửa lỗi dự kiến</h4><ul class="patch-fixes">' +
    announcedPatch.fixes.map(note => '<li>' + esc(note) + '</li>').join("") + '</ul></article></div></section>' +
    '<section class="guide-chapter"><h3>Cân bằng ' + esc(livePatch.version) + '</h3><div class="guide-tips">' +
    patchChangeCards(livePatch.balance) +
    '</div></section><section class="guide-chapter"><h3>Sửa lỗi trong trận</h3><div class="guide-tips"><article class="guide-tip">' +
    '<ul class="patch-fixes">' + livePatch.fixes.map(note => '<li>' + esc(note) + '</li>').join("") + '</ul>' +
    '<a class="tip-related" href="' + esc(livePatch.source) + '" target="_blank" rel="noopener">Ghi chú chính thức của Riot ↗</a>' +
    '</article></div></section><section class="guide-chapter"><h3>Điểm mới khi ra mắt mùa 19</h3><div class="guide-tips">' +
    '<article class="guide-tip"><h4>Mở khóa tướng</h4>' +
    '<p>Trong số 94 tướng, 32 tướng có điều kiện mở khóa. Hoàn thành nhiệm vụ trong trận để gặp tướng đó ở lượt làm mới cửa hàng kế tiếp.</p>' +
    '<a class="tip-related" href="#mo-khoa">Xem điều kiện mở tướng ↗</a></article>' +
    '<article class="guide-tip"><h4>Nhiệm Vụ Kim Cương</h4>' +
    '<p>Một số Lõi Nâng Cấp giao nhiệm vụ riêng cho tộc/hệ. Hoàn thành nhiệm vụ để mở mốc Kim Cương tương ứng.</p>' +
    '<a class="tip-related" href="#tra-cuu/mon/augment">Tra lõi nâng cấp ↗</a></article>' +
    '<article class="guide-tip"><h4>Đội hình phối nhạc</h4>' +
    '<p>Nhạc nền thay đổi theo đội hình trên sân. K/DA, Pentakill, Heartsteel và True Damage trở lại cùng dàn tướng và cơ chế của mùa mới.</p>' +
    '<a class="tip-related" href="#doi-hinh">Xem đội hình mùa 19 ↗</a></article>' +
    '<article class="guide-tip"><h4>Dữ liệu trong cẩm nang</h4>' +
    '<p>Cặp Đôi Hoàn Cảnh tăng chỉ số từ 25 lên 30 ở bản ra mắt. Từ cấp 7 lên cấp 8 cần 60 XP. Các bài đã kiểm tra lại có ghi nguồn và phạm vi thống kê trong mục Nguồn &amp; tier.</p>' +
    '<a class="tip-related" href="#doi-hinh/double-trouble-flex">Xem bài Cặp Đôi Hoàn Cảnh ↗</a> · ' +
    '<a class="tip-related" href="https://www.datatft.com/explorer" target="_blank" rel="noopener">Đối chiếu trên DataTFT Explorer ↗</a>' +
    '</article></div></section></div></section>';
}

function renderTips() {
  const chapters = [
    {slug:"dau-tran",label:"Đầu trận",ids:[1,4]},
    {slug:"giua-tran",label:"Giữa trận",ids:[2,6,3,7]},
    {slug:"cuoi-tran",label:"Cuối trận",ids:[5,8,9]},
    {slug:"tuong-tac",label:"Tương tác",ids:[10,11,12,13]}
  ];
  const topics = {
    1:["Xem bài theo đồ","#xoay-bai"], 4:["Hồ sơ Seraphine",unitRoute(unitId("Seraphine"))],
    5:["Điều kiện mở tướng","#mo-khoa"], 7:["Tra trang bị","#tra-cuu/mon/gear"], 8:["Xếp bàn mở Smeech","#mo-khoa/smeech"]
  };
  const segment = location.hash.split("/")[1] || "";
  const current = Number(segment);
  const selected = chapters.find(ch => ch.slug === segment);
  const visible = selected ? [selected] : chapters;
  function tab(slug,label,active) {
    return '<a href="#meo' + (slug ? '/' + slug : '') + '"' + (active ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }
  function tipCard(id) {
    const fromDataTft = id > playbook.tips.length;
    const [title,note] = fromDataTft ? dataTftTips[id-playbook.tips.length-1] : playbook.tips[id-1];
    const link = topics[id];
    return '<article class="guide-tip" id="tip-' + id + '"><h4 tabindex="-1">' + esc(title) + '</h4><p>' +
      esc(note).replace(/(2-4|3-2|4-1|4-2|2★|3★|3\.300 Phấn Khích)/gu,'<strong>$1</strong>') + '</p>' +
      (link ? '<a class="tip-related" href="' + link[1] + '">' + link[0] + ' ↗</a>' : '') + '</article>';
  }
  getView().innerHTML = '<section class="subview utility-route tips-route">' +
    seasonHeading("Mẹo chơi","Ghép đồ, chọn nhịp lên cấp và xoay đội hình theo giai đoạn.",unitId("Gwen")) +
    '<nav class="route-tabs chapter-tabs" aria-label="Giai đoạn trong trận">' + tab("","Tất cả",!selected) +
    chapters.map(ch => tab(ch.slug,ch.label,ch === selected)).join("") + '</nav><div class="guide-chapters">' +
    visible.map(ch => '<section class="guide-chapter" data-phase="' + ch.slug + '"><h3>' + ch.label +
      (ch.slug === "tuong-tac" ? ' <a class="text-link chapter-source" href="' + dataTftSource.tips + '" target="_blank" rel="noopener">DataTFT ↗</a>' : '') +
      '</h3><div class="guide-tips">' + ch.ids.map(tipCard).join("") + '</div></section>').join("") + '</div>' +
    '<section class="route-shortlist roadbook-practice"><div class="block-head"><h3>Ba bài để tập xoay</h3><a class="btn" href="#xoay-bai">Chọn từ đồ của bạn</a></div>' +
    '<div class="route-team-list">' + ["classical-jhin","jazz-kayle","choreographer-ahri"].map(id => routeTeamRow(catalogueById[id])).join("") + '</div></section></section>';
  const entry = current ? document.getElementById("tip-" + current) : null;
  if (entry) requestAnimationFrame(() => {
    entry.scrollIntoView({block:"start"});
    entry.querySelector("h4").focus({preventScroll:true});
  });
}

const siteNav = $("#site-nav");
const navToggle = $("#nav-toggle");
const lookupNav = $("#lookup-nav");

function closeNavigation() {
  if (siteNav.contains(document.activeElement) && navToggle.getAttribute("aria-expanded") === "true") navToggle.focus({preventScroll:true});
  else if (lookupNav.contains(document.activeElement) && lookupNav.open) $("summary",lookupNav).focus({preventScroll:true});
  lookupNav.open = false;
  navToggle.setAttribute("aria-expanded","false");
}

function syncSiteNav(segments) {
  let active = ui.page;
  if (ui.page === "tra-cuu") {
    active = Object.hasOwn(referenceTabs,segments[1]) ? segments[1] : "tuong";
    if (active === "mon") {
      const record = referenceById.get(decodeURIComponentSafe(segments[2]));
      active = (record?.kind || ui.armory.kind) === "augment" ? "augments" : "items";
    }
  }
  document.body.dataset.rankingView = ui.page === "doi-hinh" ? "teams" :
    $("#armory-items") ? active : $("#unit-results") ? "bis" : "";
  for (const link of siteNav.querySelectorAll("[data-nav]")) {
    if (link.dataset.nav === active) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  }
}

navToggle.addEventListener("click",() => {
  if (navToggle.getAttribute("aria-expanded") === "true") closeNavigation();
  else navToggle.setAttribute("aria-expanded","true");
});
window.matchMedia?.("(max-width: 880px)")?.addEventListener("change",closeNavigation);
document.addEventListener("click",event => {
  if (event.target.closest("#site-nav a") || !event.target.closest("#site-nav,#nav-toggle")) closeNavigation();
  else if (!lookupNav.contains(event.target)) lookupNav.open = false;
});
document.addEventListener("focusin",event => {
  if (!event.target.closest("#site-nav,#nav-toggle")) closeNavigation();
  else if (!lookupNav.contains(event.target)) lookupNav.open = false;
});
document.addEventListener("keydown",event => {
  if (event.key !== "Escape") return;
  if (lookupNav.open) {
    lookupNav.open = false;
    $("summary",lookupNav).focus();
  } else if (navToggle.getAttribute("aria-expanded") === "true") {
    closeNavigation();
    navToggle.focus();
  }
});

function route() {
  const categoryFocused = document.activeElement?.hasAttribute("data-gear-tab");
  closeNavigation();
  const segments = location.hash.replace(/^#/, "").split("/");
  const page = ["doi-hinh","xoay-bai","tra-cuu","ghep-doi","mo-khoa","meo","ban-va"].includes(segments[0]) ? segments[0] : "doi-hinh";
  ui.page = page;
  if (dialog.open) dialog.close();
  $("#home-hero").hidden = page !== "doi-hinh";
  if (page === "doi-hinh") renderCatalogue();
  if (page === "xoay-bai") renderFlex();
  if (page === "tra-cuu") renderArmory(segments);
  if (page === "ghep-doi") renderTeamBuilder(segments[1]);
  if (page === "mo-khoa") {
    if (segments[1] === "smeech" && segments[2]) changePreset(segments[2],Number(segments[3]) || 0);
    renderUnlock(segments[1] === "smeech");
  }
  if (page === "meo") renderTips();
  if (page === "ban-va") renderPatchOverview();
  syncSiteNav(segments);
  if (categoryFocused) $("[data-gear-tab][aria-current]")?.focus({preventScroll:true});
  const heading = getView().querySelector("h2");
  if (heading) document.title = heading.textContent + " · Prismatic Playbook";
  window.scrollTo(0,0);
  if (page === "doi-hinh" && Object.hasOwn(catalogueById,segments[1])) {
    openDetail(segments[1],false,segments[2],segments[3]);
    document.title = catalogueById[segments[1]].title + " · Prismatic Playbook";
  }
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
  if (d.open) {
    if (dialog.open && location.hash.startsWith("#doi-hinh/")) {
      history.replaceState(null,"","#doi-hinh/" + d.open);
      document.title = catalogueById[d.open].title + " · Prismatic Playbook";
    }
    openDetail(d.open); return;
  }
  if (d.openSmeech) { openDetail(d.openSmeech,true); return; }
  if (d.openFlex) {
    const comp = openDetail(d.openFlex);
    if (comp && location.hash.startsWith("#doi-hinh/")) history.replaceState(null,"",compDetailHash(comp));
    return;
  }
  if (d.compBoard || d.compStage) {
    const board = d.compBoard || $('[data-comp-board][aria-pressed="true"]',dialog)?.dataset.compBoard;
    const stage = d.compStage || $('[data-comp-stage][aria-pressed="true"]',dialog)?.dataset.compStage;
    const comp = openDetail(ui.detail,false,board,stage);
    if (comp && location.hash.split("/")[1] === comp.id) history.replaceState(null,"",compDetailHash(comp));
    const selector = d.compStage ? '[data-comp-stage][aria-pressed="true"]' : '[data-comp-board][aria-pressed="true"]';
    $(selector,dialog)?.focus({preventScroll:true});
    return;
  }
  if (d.useSmeech) {
    const next = "#mo-khoa/smeech/" + d.useSmeech + "/" + ui.smeechChoice;
    if (location.hash === next) route(); else location.hash = next;
    return;
  }
  if (d.jumpSmeech !== undefined) { focusSmeech(); return; }
  if (d.sheetJump) {
    const target = document.getElementById(d.sheetJump);
    target.scrollIntoView({block:"start"});
    target.focus({preventScroll:true});
    return;
  }
  if (d.smeechVariant !== undefined) {
    ui.smeechChoice = Number(d.smeechVariant);
    renderInlineSmeech(catalogueById[ui.detail]);
    $("[data-smeech-variant='" + ui.smeechChoice + "']",dialog)?.focus();
    return;
  }
  if (d.mark) { favoriteToggle(d.mark); return; }
  if (d.catalogueView) {
    ui.catalogueView = d.catalogueView;
    document.querySelectorAll("[data-catalogue-view]").forEach(button => button.setAttribute("aria-pressed",String(button === b)));
    renderCatalogueResults();
    return;
  }
  if (d.close !== undefined) { dialog.close(); return; }
  if (d.copy) { void copyTeam(d.copy,b); return; }
  if (d.copyLink) { void copyTeam(d.copyLink,b,true); return; }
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
  if (d.armoryReturn) {
    ui.armory.kind = d.armoryReturn;
    ui.armory.itemQuery = "";
    ui.armory.tier = "";
    location.hash = "#tra-cuu/mon/" + d.armoryReturn;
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
dialog.addEventListener("close",() => {
  if (dialog.open) return;
  if (ui.detail && location.hash === "#doi-hinh/" + ui.detail) {
    history.replaceState(null,"","#doi-hinh");
    document.title = "Đội hình mùa 19 · Prismatic Playbook";
    const origin = Array.from(getView().querySelectorAll("[data-open]")).find(button => button.dataset.open === ui.detail);
    origin?.focus({preventScroll:true});
  }
  ui.detail = null;
  if (ui.page === "doi-hinh" && ui.filter.favorite) renderCatalogueResults();
});
dialog.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (event.target === dialog || (link && link.hash === location.hash)) dialog.close();
});
window.addEventListener("hashchange",route);
route();


function dataTftCompReference(comp) {
  const stats = comp.recentStats;
  if (!stats) return "";
  const original = new Set(catalogueById[comp.id].roster.map(member => member.unit));
  const sameBoard = stats.units.length === original.size && stats.units.every(id => original.has(id));
  const label = sameBoard ? "Khớp bàn mẫu" : "Nhánh tương ứng";
  return '<div class="reference-row datatft-comp-row"><a href="' + dataTftSource.comps +
    '" target="_blank" rel="noopener">DataTFT · Tier ' + stats.tier + '</a>' +
    '<span>Hạng TB <strong>' + viMetric.format(stats.place) + '</strong></span><span>Top 4 <strong>' + viCount.format(stats.top4) + '%</strong></span>' +
    '<span>Thắng <strong>' + viCount.format(stats.won) + '%</strong></span></div>' +
    '<p class="source">' + label + ' · ' + esc(dataTft.patch) + ' · ' + esc(dataTft.rank) + ' · 5 ngày · Nền ' +
    viCount.format(dataTft.compBase) + ' người chơi · Ghi nhận ' + dataTft.date + '</p>';
}

function referenceMarkup(comp) {
  const baseUrl = comp.url;
  const baseName = sourceFilters[comp.family] || "Nguồn đối chiếu";
  const rankText = comp.family ? baseName + " · Tier " + comp.baseTier : "Tier tham khảo do trang xếp";
  const sourceReviews = comp.tierReviews.map(review => {
    const time = Number.isFinite(Date.parse(review.updated)) ? viReviewTime.format(new Date(review.updated)) : "";
    const suffix = [review.variant,review.patch,time].filter(Boolean).join(" · ");
    return '<div class="reference-row"><a href="' + esc(review.url) + '" target="_blank" rel="noopener">' +
      esc(review.name + " · " + review.title) + '</a><span>' + esc(review.tier === "X" ? "Tình huống" : "Tier " + review.tier) +
      '</span>' + (comp.tierReview === review ? '<span class="tag">Đang dùng tier này</span>' : '') +
      '<small>' + esc(suffix) + '</small></div>';
  }).join("");
  const showBase = !(comp.family === "datatft" && comp.recentStats) && !comp.tierReviews.some(review => review.kind === comp.family);
  return '<section class="references" aria-label="Nguồn đội hình"><h3>Nguồn & tier tham khảo</h3>' +
    sourceReviews + dataTftCompReference(comp) + (showBase ? '<div class="reference-row"><span>' + esc(rankText) + '</span>' +
    (baseUrl ? '<a href="' + esc(baseUrl) + '" target="_blank" rel="noopener">Xem khung tham chiếu</a>' : '') +
    (!comp.tierReview && comp.tier !== comp.baseTier ? '<span>Tier tổng hợp · ' + esc(comp.tier) + '</span>' : '') +
    (comp.sourceRank ? '<a href="https://tftanalytics.com/zh-tw/set-19/tier-list" target="_blank" rel="noopener">TFT Analytics 中文 · Nhánh tương ứng ' + esc(comp.sourceRank) + '</a>' : '') + '</div>' : '') +
    comp.sources.map(source => '<div class="reference-row"><span class="tag origin">' + esc(source.platform) + '</span><a href="' + esc(source.url) +
    '" target="_blank" rel="noopener">' + esc(source.name) + '</a>' +
    (source.notes ? '<a href="' + esc(source.notes) + '" target="_blank" rel="noopener">Bản ghi đối chiếu</a>' : '') + '</div>').join("") +
    (comp.credit ? '<p class="source">' + esc(comp.credit) + '</p>' :
      comp.sources.length || comp.family === "casita" ? '<p class="source">Khung đấu tham chiếu PBE. Trang bị và cách xoay có điều chỉnh cho dễ áp dụng.</p>' : '') + '</section>';
}
