"use strict";

const flowConditionRanks = ["OP","S+","S","A","B","C","D"];
const flowConditionsSource = "https://tftflow.com/conditions/set19";
const flowFinderGroups = {item:"Trang bị",augment:"Lõi",opener:"Đội mở đầu",custom:"Thế trận"};
const flowOpenerLabels = {
  "Amumu Slayers":"Amumu Đồ Tể", "Annie Hero":"Annie lõi anh hùng", "Beach Pop Zoe":"Zoe Beach Pop",
  "Bodyguard Encore":"Vệ Sĩ Encore", "Bodyguard Renata":"Renata Vệ Sĩ", "Bodyguard Seraphine":"Seraphine Vệ Sĩ",
  "Classical K/DA":"Cổ Điển K/DA", "Frontman Beach Pop":"Hát Chính Beach Pop", "Heartsteel":"Heartsteel",
  "Hyperpop Seraphine":"Seraphine Hyperpop", "Illbeats Draven":"Draven Illbeats", "Ionic Heartsteel":"Ionic Spark Heartsteel",
  "Ionic Hyperpop":"Ionic Spark Hyperpop", "Ionic Spark":"Ionic Spark", "Ionic Swain":"Swain Ionic Spark",
  "Juggernauts":"Dũng Sĩ", "K/DA Ekko":"Ekko K/DA", "Pentakill K/DA":"Pentakill K/DA", "Pentakill Viego":"Viego Pentakill",
  "Prodigies":"Phi Thường", "Rock":"Rock", "True Damage":"True Damage", "Xayah":"Xayah"
};
const flowFinderState = {group:"item",query:"",minimum:"",kind:"",rarity:"",stage:""};

function flowConditionLabel(row, unit) {
  const ref = referenceById.get(row.id);
  if (ref) return displayOption(ref.kind,ref.name);
  if (row.category === "opener") return flowOpenerLabels[row.id] || row.id;
  if (row.id === "gold") return "Có nhiều vàng sớm";
  return unit ? "Có " + unitLabel(unit) + " từ sớm" : "Có tướng từ quả cầu hoặc cửa hàng đầu trận";
}

function flowRankBadge(rank) {
  return '<span class="flow-rank" data-rank="' + esc(rank) + '">' + esc(rank) + '</span>';
}

function flowPick(row,comp) {
  const [,holder] = row.teams[comp.id];
  const ref = referenceById.get(row.id);
  const label = flowConditionLabel(row,holder);
  const href = ref ? itemRoute(ref) : holder ? unitRoute(holder) : "";
  const holderName = ref && holder ? unitLabel(holder) : "";
  let icon = ref ? optionImage(ref,32) : holder ? '<img src="' + esc(unitAvatar(holder)) + '" alt="">' : "";
  if (holderName) icon += '<img class="flow-holder" src="' + esc(unitAvatar(holder)) + '" alt="">';
  const inside = (icon ? '<span class="flow-pick-icon">' + icon + '</span>' : '') +
    '<span>' + esc(label) + (holderName ? '<small>' + esc(holderName) + '</small>' : '') + '</span>';
  return href ? '<a class="flow-pick" href="' + esc(href) + '" title="' + esc([...new Set([label,ref?.name,holderName].filter(Boolean))].join(" · ")) + '">' + inside + '</a>' :
    '<span class="flow-pick">' + inside + '</span>';
}

function detailConditionMarkup(comp) {
  const {base,rows} = window.TFT_FLOW_CONDITIONS;
  const start = base[comp.id];
  if (!start) return "";
  const applicable = rows.filter(row => row.category !== "opener" && row.teams[comp.id]);
  if (!applicable.length) return "";
  const groups = flowConditionRanks.map((rank,index) => {
    const choices = applicable.filter(row => row.teams[comp.id][0] === rank);
    if (!choices.length) return "";
    const delta = flowConditionRanks.indexOf(start) - index;
    const heading = delta > 0 ? '+' + delta + ' bậc' : 'Mốc cơ bản';
    const movement = delta ? flowRankBadge(start) + ' <span aria-label="lên">→</span> ' : '';
    return '<section class="flow-level"><h4>' + heading + ' <span class="flow-move">' + movement + flowRankBadge(rank) +
      '</span></h4><div class="flow-choices">' + choices.map(row => flowPick(row,comp)).join("") + '</div></section>';
  }).join("");
  return '<section class="flow-strength" aria-label="Điều kiện nâng tier"><h3>Điều kiện nâng tier</h3>' + groups +
    '<footer>' + (comp.tier !== start ? '<span>TFTFlow xếp bài gốc tier ' + esc(start) + '. Cẩm nang xếp tier ' + esc(comp.tier) + '.</span>' : '') +
    '<a href="' + flowConditionsSource + '" target="_blank" rel="noopener noreferrer">Thang tier TFTFlow · ' +
    esc(window.TFT_FLOW_CONDITIONS.patch) + ' ↗</a></footer></section>';
}

function flowOpenerSlots(slots) {
  return '<div class="flow-slots">' + slots.map(id => {
    if (units[id]) {
      const name = unitLabel(id);
      return '<a class="flow-slot cost-' + units[id].cost + '" href="' + unitRoute(id) + '"' + unitHintAttributes(id) + '>' +
        '<img src="' + esc(unitAvatar(id)) + '" width="32" height="32" alt="" loading="lazy"><span>' + esc(name) + '</span></a>';
    }
    const name = traitName(id);
    return '<span class="flow-slot flow-slot-trait" data-trait-rank="neutral" tabindex="0" role="img" aria-label="Một tướng ' +
      esc(name) + '"' + traitHintAttributes(id) + '>' + compTraitIcon(id) + '<span>' + esc(name) + '</span></span>';
  }).join("") + '</div>';
}

function compOpener(comp) {
  const {rows,primaryOpeners} = window.TFT_FLOW_CONDITIONS;
  const openers = rows.filter(row => row.category === "opener" && row.teams[comp.id]);
  return openers.find(row => row.id === primaryOpeners[comp.id]) || openers[0];
}

function conditionOpenerMarkup(comp) {
  const opener = compOpener(comp);
  if (!opener) return "";
  const sample = opener.examples?.[comp.id];
  return '<section class="flow-opener" aria-label="Đội mở đầu"><h3>Mở đầu · ' + esc(flowConditionLabel(opener)) + '</h3>' +
    flowOpenerSlots(opener.slots) + (sample ? '<details><summary>Xem đội mẫu</summary>' + flowOpenerSlots(sample) + '</details>' : '') + '</section>';
}

function flowFinderControls() {
  const s = flowFinderState;
  const groups = Object.entries(flowFinderGroups).map(([value,label]) => '<button type="button" data-flow-group="' + value +
    '" aria-pressed="' + (value === s.group) + '">' + label + '</button>').join("");
  const options = (id,label,choices,current) => '<label class="flow-filter">' + label + '<select class="field" id="flow-' + id +
    '" data-flow-filter="' + id + '">' + choices.map(([value,name]) => option(value,name,current)).join("") + '</select></label>';
  let fields = options("minimum","Tier khi có điều kiện", [["","Tất cả"], ...flowConditionRanks.map(rank=>[rank, rank === "OP" ? "OP" : "Từ " + rank])],s.minimum);
  if (s.group === "item") fields += options("kind","Loại trang bị",[["","Tất cả"],["gear","Đồ ghép"],["artifact","Tạo tác"],["radiant","Ánh Sáng"],["emblem","Ấn"]],s.kind);
  if (s.group === "augment") fields += options("rarity","Bậc lõi",[["","Tất cả"],...Object.entries(upgradeRarity)],s.rarity) +
    options("stage","Vòng chọn",[["","Tất cả"],...["2-1","3-2","4-2"].map(v=>[v,v])],s.stage);
  return '<div class="flow-group-switch" role="group" aria-label="Nhóm điều kiện">' + groups + '</div>' +
    '<div class="flow-filter-line">' + searchInput("flow-query",s.query,"Tìm điều kiện, tướng hoặc đội hình") + fields + '</div>';
}

function flowMatches(row) {
  const s = flowFinderState;
  const ref = referenceById.get(row.id);
  const group = Object.hasOwn(flowFinderGroups,row.category) ? row.category : "item";
  if (group !== s.group || (group === "item" && s.kind && row.category !== s.kind) ||
      (group === "augment" && s.rarity && ref.rarity !== Number(s.rarity)) ||
      (group === "augment" && s.stage && !row.stages?.includes(s.stage))) return [];
  const words = normalize(s.query.trim()).split(/\s+/).filter(Boolean);
  const shared = [row.id,flowConditionLabel(row),ref?.name,ref?.vi,...(row.slots || []).map(id => units[id] ? unitLabel(id) : traitName(id))].filter(Boolean).join(" ");
  return Object.entries(row.teams).filter(([id,[rank,holder]]) => {
    if (s.minimum && flowConditionRanks.indexOf(rank) > flowConditionRanks.indexOf(s.minimum)) return false;
    const comp = catalogueById[id];
    const searchable = normalize([shared,comp.title,holder && unitLabel(holder),...comp.carries.map(unitLabel)].filter(Boolean).join(" "));
    return words.every(word => searchable.includes(word));
  }).sort(([a,[rankA]],[b,[rankB]])=>flowConditionRanks.indexOf(rankA) - flowConditionRanks.indexOf(rankB) || catalogueById[a].title.localeCompare(catalogueById[b].title,"vi"));
}

function flowFinderEntry(row,matches) {
  const ref = referenceById.get(row.id);
  const label = flowConditionLabel(row);
  const title = ref ? '<a class="flow-item-title" href="' + itemRoute(ref) + '">' + optionImage(ref,40) + '<span>' + esc(label) + '</span></a>' : esc(label);
  const meta = ref ? (ref.kind === "augment" ? upgradeRarity[ref.rarity] + (row.stages?.length ? ' · ' + row.stages.join(" / ") : '') : categories[ref.kind]) : "";
  const cards = matches.map(([id,[rank,holder]]) => {
    const comp = catalogueById[id];
    return '<button type="button" class="flow-comp" data-open="' + esc(id) + '" title="' + esc(comp.title) + '">' +
      flowRankBadge(rank) + '<span>' + esc(comp.title) +
      (holder ? '<small>' + esc(row.id === "orb" ? "Gặp sớm · " + unitLabel(holder) : unitLabel(holder) + " cầm món") + '</small>' : '') + '</span></button>';
  }).join("");
  return '<article class="flow-entry"><div class="flow-entry-head"><h3>' + title + '</h3>' + (meta ? '<small>' + esc(meta) + '</small>' : '') +
    (row.slots ? flowOpenerSlots(row.slots) : '') + '</div><div class="flow-outcomes">' + cards + '</div></article>';
}

function renderConditionFinder(pane) {
  const s = flowFinderState;
  pane.innerHTML = '<section class="flow-finder" aria-label="Điều kiện và đội hình"><div class="flow-controls">' + flowFinderControls() +
    '</div><div class="flow-finder-meta"><span role="status"></span><a href="' + flowConditionsSource +
    '" target="_blank" rel="noopener noreferrer">TFTFlow · ' + esc(window.TFT_FLOW_CONDITIONS.patch) + ' ↗</a></div><div class="flow-results"></div></section>';
  const finder = pane.querySelector(".flow-finder");
  const controls = finder.querySelector(".flow-controls");
  function update() {
    const rendered = window.TFT_FLOW_CONDITIONS.rows.map(row=>[row,flowMatches(row)]).filter(([,matches])=>matches.length);
    const matchingTeams = new Set(rendered.flatMap(([,matches]) => matches.map(([id]) => id)));
    finder.querySelector('[role="status"]').textContent = rendered.length + " điều kiện · " + matchingTeams.size + " đội hình";
    finder.querySelector(".flow-results").innerHTML = rendered.map(([row,matches])=>flowFinderEntry(row,matches)).join("") ||
      '<p class="empty">Không có điều kiện khớp bộ lọc.</p>';
  }
  controls.addEventListener("click",event => {
    const button = event.target.closest("[data-flow-group]");
    if (!button || button.dataset.flowGroup === s.group) return;
    s.group = button.dataset.flowGroup;
    controls.innerHTML = flowFinderControls();
    controls.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    update();
  });
  controls.addEventListener("input",event => {
    if (event.target.id === "flow-query") { s.query = event.target.value; update(); }
  });
  controls.addEventListener("change",event => {
    const key = event.target.dataset.flowFilter;
    if (key) { s[key] = event.target.value; update(); }
  });
  update();
}
