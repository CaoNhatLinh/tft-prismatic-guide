"use strict";

const metaImpactDirections = {
  buff:{title:"Dự kiến mạnh hơn",symbol:"↑",slug:"tang"},
  nerf:{title:"Dự kiến yếu đi",symbol:"↓",slug:"giam"},
  mixed:{title:"Tùy nhánh và trang bị",symbol:"↕",slug:"hon-hop"},
};

function metaImpactFor(comp) {
  const rows = patchMetaImpact.filter(row => row.id === comp.id &&
    (!row.board || row.board === (comp.selectedBoard || comp.boards?.[0]?.key)) &&
    (!row.stage || row.stage === comp.selectedStage));
  return rows.find(row => row.board || row.stage) || rows[0];
}

function metaImpactBadge(comp,short = false) {
  const row = metaImpactFor(comp);
  if (!row) return "";
  const {title,symbol} = metaImpactDirections[row.direction];
  const label = livePatch.next.version + " · " + title;
  return '<span class="meta-impact-badge" data-impact="' + row.direction + '" title="' + esc(label) +
    '" aria-label="' + esc(label) + '">' + symbol + ' ' + esc(short ? livePatch.next.version : title) + '</span>';
}

function metaImpactEvidence(row) {
  return '<div class="meta-evidence" aria-label="Thay đổi liên quan">' + row.changes.map(key => {
    const change = livePatch.next.changes.find(entry => entry.id === key || entry.name === key);
    if (!change) return "";
    return '<a href="#ban-va/thay-doi/' + encodeURIComponent(change.id || change.name) + '">' +
      esc(patchEntity(change).title) + ' ↗</a>';
  }).join("") + '</div>';
}

function metaImpactPanel(comp) {
  const impact = metaImpactFor(comp);
  if (!impact) return "";
  return '<section class="comp-meta-impact" aria-label="Ảnh hưởng bản vá ' + esc(livePatch.next.version) + '">' +
    '<header><strong>Ảnh hưởng ' + esc(livePatch.next.version) + '</strong>' + metaImpactBadge(comp) + '</header>' +
    '<p>' + esc(impact.reason) + '</p>' + metaImpactEvidence(impact) + '</section>';
}

function metaImpactReport(filter) {
  const directions = Object.entries(metaImpactDirections);
  const selected = directions.find(([,rule]) => rule.slug === filter)?.[0] || "";
  const rows = patchMetaImpact.filter(row => !selected || selected === row.direction);
  const navLink = (label,rule,key) => '<a href="#ban-va/doi-hinh' + (rule ? "/" + rule.slug : "") + '"' +
    (key === selected ? ' aria-current="page"' : '') + '>' + label + ' <span>' +
    (key ? patchMetaImpact.filter(row => row.direction === key).length : patchMetaImpact.length) + '</span></a>';
  return '<section aria-labelledby="meta-impact-heading"><div class="meta-intro"><h3 id="meta-impact-heading">Ảnh hưởng lên đội hình</h3>' +
    '<p>Nhận định từ thay đổi ' + esc(livePatch.next.version) + ' trên từng khung bài. Tier theo nguồn ' +
    esc(livePatch.tierVersion) + ' khi có đối chiếu. Các đánh giá bản trước giữ nhãn phiên bản nguồn.</p><a href="' + esc(livePatch.next.notes) +
    '" target="_blank" rel="noopener">Ghi chú Riot ↗</a></div><nav class="patch-categories" aria-label="Lọc ảnh hưởng đội hình">' +
    navLink("Tất cả",null,"") + directions.map(([key,rule]) => navLink(rule.title,rule,key)).join("") + '</nav>' +
    '<div class="meta-search-row">' + searchInput("meta-impact-search","","Tìm đội hình hoặc thay đổi") +
    '<p id="meta-impact-count" role="status">' + rows.length + ' nhận định</p></div>' +
    '<p class="patch-empty" id="meta-impact-empty" hidden>Không có đội hình khớp tìm kiếm.</p>' +
    '<div class="meta-grid">' + rows.map(row => {
      const comp = compViewBoard(catalogueById[row.id],row.board,row.stage);
      const carry = comp.carries[0];
      return '<article class="meta-board-card" data-meta-impact-row><header>' + portrait(carry,42) + '<h4><a href="' + esc(compDetailHash(comp)) +
        '">' + esc(comp.title) + '</a></h4>' + metaImpactBadge(comp) + '</header><p>' + esc(row.reason) + '</p>' +
        metaImpactEvidence(row) + '</article>';
    }).join("") + '</div></section>';
}

function metaHistoryRows(snapshot) {
  const seen = new Set();
  const recent = snapshot.matches.filter(match => {
    if (seen.has(match.id)) return false;
    seen.add(match.id);
    return true;
  });
  const forms = [...new Set(recent.map(match => match.comp).filter(Boolean))];
  return forms.flatMap(comp => {
    const matching = recent.filter(match => match.comp === comp);
    if (matching.length < 2) return [];
    let best = 0;
    let run = 0;
    for (const match of snapshot.consecutive === false ? [] : recent) {
      run = match.comp === comp && match.place <= 4 ? run+1 : 0;
      best = Math.max(best,run);
    }
    let current = 0;
    if (snapshot.consecutive !== false) {
      for (const match of recent) {
        if (match.comp !== comp || match.place > 4) break;
        current++;
      }
    }
    const top = matching.filter(match => match.place <= 4).length;
    if (top < 2) return [];
    const average = matching.reduce((sum,match) => sum+match.place,0)/matching.length;
    const consistent = matching.length >= 5 && matching.length / recent.length >= .5 && top / matching.length >= .7 && best >= 3;
    return [{snapshot,comp,recent,matching,top,best,current,average,consistent}];
  });
}

const metaHistoryDate = new Intl.DateTimeFormat("vi-VN",{
  day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Ho_Chi_Minh"
});
const metaHistoryAverage = new Intl.NumberFormat("vi-VN",{maximumFractionDigits:2});

const metaHistoryRankLabels = {DIAMOND:"Kim Cương", MASTER:"Cao Thủ", GRANDMASTER:"Đại Cao Thủ", CHALLENGER:"Thách Đấu"};

function metaHistoryRegionLabel(region) {
  return region === "SG" ? "Đông Nam Á (SEA)" : region;
}

function metaHistoryCard(row) {
  const {snapshot,comp,recent,matching,top,best,current,average,consistent} = row;
  const rank = snapshot.rank;
  const rankName = rank && Object.hasOwn(metaHistoryRankLabels,rank.tier) ? metaHistoryRankLabels[rank.tier] : "";
  const rankText = rankName ? [rankName,rank.tier === "DIAMOND" ? rank.division : "",Number.isInteger(rank.points) ? rank.points + " LP" : ""].filter(Boolean).join(" ") : "";
  const rankDate = rank?.observed && Number.isFinite(Date.parse(rank.observed)) ? metaHistoryDate.format(new Date(rank.observed)) : "";
  const rankMarkup = rankText ? '<span title="' + esc(["Bậc hồ sơ",rank.source,rankDate].filter(Boolean).join(" · ")) + '">' + esc(rankText) + '</span>' +
    (rank.url && rank.url !== snapshot.url ? ' <a href="' + esc(rank.url) + '" target="_blank" rel="noopener">↗</a>' : '') + ' · ' : "";
  const heading = snapshot.player + " · " + metaHistoryRegionLabel(snapshot.region);
  const compId = matching.find(match => match.compId && catalogueById[match.compId])?.compId;
  const form = compId ? '<a href="#doi-hinh/' + esc(compId) + '">' + esc(comp) + ' ↗</a>' : esc(comp);
  const hostname = new URL(snapshot.url).hostname;
  const profileSource = hostname.endsWith("tactics.tools") ? "Tactics.tools" :
    hostname.endsWith("op.gg") ? "OP.GG" : snapshot.source;
  const sourceUrl = snapshot.evidence || (snapshot.consecutive === false ? "https://www.metatft.com/explorer" : "");
  const evidence = sourceUrl ? ' · <a href="' + esc(sourceUrl) + '" target="_blank" rel="noopener">Mẫu ' +
    esc(snapshot.source) + ' ↗</a>' : "";
  const placements = recent.map(match => {
    const stamp = match.time ? metaHistoryDate.format(new Date(match.time)) : "";
    const names = (match.units || []).map(name => units[name] ? unitLabel(name) : name).join(", ");
    return '<li><strong data-top="' + (match.place <= 4) + '">#' + match.place + '</strong><span>' +
      esc(match.comp || "Chưa xác định khung") + (stamp ? ' <time datetime="' + esc(match.time) + '">' + esc(stamp) + '</time>' : '') +
      (names ? '<small>' + esc(names) + '</small>' : '') + '</span></li>';
  }).join("");
  return '<article class="meta-history-card" data-history-card data-history-region="' + esc(snapshot.region) +
    '" data-history-scope="' + (snapshot.consecutive === false ? "sample" : "profile") +
    '" data-history-rank="' + esc(rankName ? rank.tier : "") + '" data-history-qualified="' + consistent +
    '"><header><div><h4>' + esc(heading) + '</h4><p>' + form + '</p></div>' +
    '<span class="meta-impact-badge" data-impact="' + (consistent ? "buff" : "mixed") + '">' +
    (consistent ? "Đạt ngưỡng" : snapshot.consecutive === false ? "Ván rời" : current >= 3 ? "Đang có chuỗi Top 4" : best >= 3 ? "Từng có chuỗi Top 4" : "Theo dõi") + '</span></header>' +
    '<dl class="meta-history-stats"><div><dt>Ván chơi bài</dt><dd>' + matching.length + '/' + recent.length + '</dd></div>' +
    '<div><dt>Top 4</dt><dd>' + top + '/' + matching.length + '</dd></div><div><dt>Hạng TB</dt><dd>' +
    esc(metaHistoryAverage.format(average)) + '</dd></div><div><dt>Chuỗi hiện tại</dt><dd>' + (snapshot.consecutive === false ? '—' : current) +
    (best > current ? '<small>Dài nhất ' + best + '</small>' : "") + '</dd></div></dl>' +
    '<p class="meta-history-scope">' + rankMarkup + esc(snapshot.verifiedPatch || snapshot.patch) + (snapshot.consecutive === false ? " · Mẫu ván rời" : "") +
    ' · <a href="' + esc(snapshot.url) + '" target="_blank" rel="noopener">Hồ sơ ' + esc(profileSource) + ' ↗</a>' + evidence + '</p>' +
    '<details><summary>' + recent.length + ' ván đã đối chiếu</summary><ol class="meta-match-list">' +
    placements + '</ol></details></article>';
}

function metaMatchReport(initialRank = "") {
  const patch = livePatch.next.version;
  const sample = patchMatchHistories.filter(snapshot => (snapshot.verifiedPatch || snapshot.patch) === patch);
  const rows = sample.flatMap(metaHistoryRows).sort((a,b) =>
    Number(b.consistent) - Number(a.consistent) || Number(a.snapshot.consecutive === false) - Number(b.snapshot.consecutive === false) ||
    b.current-a.current || b.best-a.best || b.top-a.top || (b.top/b.matching.length)-(a.top/a.matching.length));
  const confirmed = rows.filter(row => row.consistent).length;
  const regions = [...new Set(sample.map(snapshot => snapshot.region))].sort();
  const loose = sample.filter(snapshot => snapshot.consecutive === false);
  const ranked = sample.filter(snapshot => Object.hasOwn(metaHistoryRankLabels,snapshot.rank?.tier));
  const countMatches = snapshots => snapshots.reduce((sum,row) => sum+new Set(row.matches.map(match=>match.id)).size,0);
  const controls = rows.length ? '<div class="meta-history-filters">' +
    searchInput("meta-history-search","","Tìm người chơi hoặc đội hình") +
    '<select class="field" id="meta-history-region" aria-label="Máy chủ"><option value="">Mọi máy chủ</option>' +
    regions.map(region => '<option value="' + esc(region) + '">' + esc(metaHistoryRegionLabel(region)) + '</option>').join("") +
    '</select><select class="field" id="meta-history-rank" aria-label="Bậc xếp hạng">' +
    option("","Mọi bậc",initialRank) + option("kim-cuong","Kim Cương trở lên",initialRank) +
    Object.entries(metaHistoryRankLabels).map(([tier,label]) => option(tier,label,initialRank)).join("") +
    '</select><select class="field" id="meta-history-scope" aria-label="Loại mẫu"><option value="">Mọi loại mẫu</option>' +
    '<option value="profile">Lịch sử từng hồ sơ</option><option value="sample">Ván rời Explorer</option>' +
    '<option value="qualified">Đạt ngưỡng</option></select></div>' : "";
  return '<section aria-labelledby="meta-history-heading"><div class="meta-intro"><h3 id="meta-history-heading">Người chơi lặp bài · ' + esc(patch) + '</h3>' +
    '<p>Chỉ tính các ván xếp hạng đã xác nhận phiên bản ' + esc(patch) + '. Đạt ngưỡng khi có ít nhất 5 ván cùng bài, ' +
    'chiếm ít nhất 50% mẫu, đạt 70% Top 4 trở lên và có chuỗi Top 4 cùng bài từ 3 ván.</p>' +
    '<p>Bậc xếp hạng lấy từ hồ sơ lúc đối chiếu. Chuỗi tính theo thứ tự ván, với các ván ngoài Top 4 và đổi bài vẫn nằm trong mẫu.</p>' +
    '<a href="https://tactics.tools/leaderboards" target="_blank" rel="noopener">Bảng xếp hạng Tactics.tools ↗</a> · ' +
    '<a href="https://op.gg/tft/leaderboards/ranked" target="_blank" rel="noopener">Bảng xếp hạng OP.GG ↗</a> · ' +
    '<a href="https://www.metatft.com/explorer" target="_blank" rel="noopener">MetaTFT Explorer ↗</a></div>' +
    '<p class="patch-match-count">' + sample.length + ' hồ sơ ở ' + regions.length + ' máy chủ · ' +
    countMatches(sample) + ' kết quả, gồm ' + countMatches(loose) + ' ván rời · ' + confirmed + ' trường hợp đạt ngưỡng</p>' +
    (ranked.length ? '<p class="patch-match-count">' + ranked.length + ' hồ sơ Kim Cương trở lên đã xác minh · ' + countMatches(ranked) + ' kết quả rank</p>' : "") +
    controls + (rows.length ? '<p class="patch-match-count" id="meta-history-count" role="status">' + rows.length +
      ' kết quả theo bài</p><div class="meta-grid">' + rows.map(metaHistoryCard).join("") + '</div>' : '') +
    '<p class="patch-empty" id="meta-history-empty"' + (rows.length ? ' hidden' : '') + '>Không có hồ sơ cùng bài khớp bộ lọc trong mẫu ' +
    esc(patch) + '.</p></section>';
}

function filterMetaHistory() {
  const query = normalize(document.getElementById("meta-history-search").value.trim());
  const region = document.getElementById("meta-history-region").value;
  const scope = document.getElementById("meta-history-scope").value;
  const rank = document.getElementById("meta-history-rank").value;
  let matches = 0;
  for (const row of document.querySelectorAll("[data-history-card]")) {
    const kindMatch = !scope || (scope === "qualified" ? row.dataset.historyQualified === "true" : scope === row.dataset.historyScope);
    const rankMatch = !rank || (rank === "kim-cuong" ? Boolean(row.dataset.historyRank) : rank === row.dataset.historyRank);
    row.hidden = !(kindMatch && rankMatch && (!region || region === row.dataset.historyRegion) &&
      normalize(row.querySelector("header").textContent).includes(query));
    matches += Number(!row.hidden);
  }
  document.getElementById("meta-history-count").textContent = matches + " kết quả theo bài";
  document.getElementById("meta-history-empty").hidden = matches > 0;
}

document.addEventListener("input",event => {
  if (event.target.id === "meta-history-search") filterMetaHistory();
  if (event.target.id !== "meta-impact-search") return;
  const query = normalize(event.target.value.trim());
  let matches = 0;
  for (const row of document.querySelectorAll("[data-meta-impact-row]")) {
    row.hidden = !normalize(row.textContent).includes(query);
    matches += Number(!row.hidden);
  }
  document.getElementById("meta-impact-count").textContent = matches + " nhận định";
  document.getElementById("meta-impact-empty").hidden = matches > 0;
});

document.addEventListener("change",event => {
  if (["meta-history-region","meta-history-scope","meta-history-rank"].includes(event.target.id)) filterMetaHistory();
});
