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
    '<p>Nhận định từ thay đổi ' + esc(livePatch.next.version) + ' trên từng khung bài. Tier hiển thị dùng dữ liệu ' +
    esc(livePatch.metaVersion) + '.</p><a href="' + esc(livePatch.next.notes) +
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
    const top = matching.filter(match => match.place <= 4).length;
    if (top < 2) return [];
    const average = matching.reduce((sum,match) => sum+match.place,0)/matching.length;
    const consistent = matching.length >= 5 && matching.length / recent.length >= .5 && top / matching.length >= .7 && best >= 3;
    return [{snapshot,comp,recent,matching,top,best,average,consistent}];
  });
}

const metaHistoryDate = new Intl.DateTimeFormat("vi-VN",{
  day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Ho_Chi_Minh"
});
const metaHistoryAverage = new Intl.NumberFormat("vi-VN",{maximumFractionDigits:2});

function metaHistoryCard(row) {
  const {snapshot,comp,recent,matching,top,best,average,consistent} = row;
  const heading = snapshot.player + " · " + snapshot.region;
  const compId = matching.find(match => match.compId && catalogueById[match.compId])?.compId;
  const form = compId ? '<a href="#doi-hinh/' + esc(compId) + '">' + esc(comp) + ' ↗</a>' : esc(comp);
  const profileSource = snapshot.source === "MetaTFT Explorer" ? "OP.GG" : snapshot.source;
  const evidence = snapshot.evidence ? ' · <a href="' + esc(snapshot.evidence) + '" target="_blank" rel="noopener">Mẫu ' +
    esc(snapshot.source) + ' ↗</a>' : "";
  const placements = recent.map(match => {
    const stamp = match.time ? metaHistoryDate.format(new Date(match.time)) : "";
    const names = (match.units || []).map(name => units[name] ? unitLabel(name) : name).join(", ");
    return '<li><strong data-top="' + (match.place <= 4) + '">#' + match.place + '</strong><span>' +
      esc(match.comp || "Khung khác") + (stamp ? ' <time datetime="' + esc(match.time) + '">' + esc(stamp) + '</time>' : '') +
      (names ? '<small>' + esc(names) + '</small>' : '') + '</span></li>';
  }).join("");
  return '<article class="meta-history-card"><header><div><h4>' + esc(heading) + '</h4><p>' + form + '</p></div>' +
    '<span class="meta-impact-badge" data-impact="' + (consistent ? "buff" : "mixed") + '">' +
    (consistent ? "Đạt ngưỡng" : "Theo dõi") + '</span></header>' +
    '<dl class="meta-history-stats"><div><dt>Ván chơi bài</dt><dd>' + matching.length + '/' + recent.length + '</dd></div>' +
    '<div><dt>Top 4</dt><dd>' + top + '/' + matching.length + '</dd></div><div><dt>Hạng TB</dt><dd>' +
    esc(metaHistoryAverage.format(average)) + '</dd></div><div><dt>Chuỗi Top 4</dt><dd>' + (snapshot.consecutive === false ? '—' : best) + '</dd></div></dl>' +
    '<p class="meta-history-scope">' + esc(snapshot.verifiedPatch || snapshot.patch) + (snapshot.consecutive === false ? " · Mẫu ván rời" : "") +
    ' · <a href="' + esc(snapshot.url) + '" target="_blank" rel="noopener">Hồ sơ ' + esc(profileSource) + ' ↗</a>' + evidence + '</p>' +
    '<details><summary>' + recent.length + ' ván đã đối chiếu</summary><ol class="meta-match-list">' +
    placements + '</ol></details></article>';
}

function metaMatchReport(filter) {
  const older = filter === "truoc-19-2";
  const patch = livePatch.next.version;
  const sample = patchMatchHistories.filter(snapshot => older ? snapshot.patch === "Trước 19.2" : snapshot.patch === patch);
  const rows = sample.flatMap(metaHistoryRows).sort((a,b) =>
    Number(b.consistent) - Number(a.consistent) || b.best-a.best ||
    (b.top/b.matching.length)-(a.top/a.matching.length) || b.matching.length-a.matching.length);
  const confirmed = rows.filter(row => row.consistent).length;
  return '<section aria-labelledby="meta-history-heading"><div class="meta-intro"><h3 id="meta-history-heading">Người chơi lặp bài</h3>' +
    '<p>Mẫu lịch sử xếp hạng công khai, kiểm tra ngày ' + esc(livePatch.next.checked) +
    '. Lấy ứng viên từ bảng xếp hạng và đối chiếu bàn cuối từng ván. Đạt ngưỡng khi chơi một bài ít nhất 5 ván, chiếm ít nhất 50% mẫu, có ít nhất 70% Top 4 và chuỗi Top 4 cùng bài dài từ 3 ván.</p>' +
    '<p>Chuỗi bị ngắt bởi một ván ngoài Top 4 hoặc đổi bài. Giờ trận theo Việt Nam.</p>' +
    '<a href="https://www.metatft.com/onetricks" target="_blank" rel="noopener">MetaTFT One Tricks · Hội viên ↗</a> · ' +
    '<a href="https://www.metatft.com/explorer" target="_blank" rel="noopener">MetaTFT Explorer ↗</a> · ' +
    '<a href="https://tactics.tools/" target="_blank" rel="noopener">Tactics.tools ↗</a> · ' +
    '<a href="https://topmeta.gg/en/onetricks/" target="_blank" rel="noopener">TopMETA One Tricks ↗</a></div>' +
    '<nav class="patch-categories" aria-label="Phiên bản lịch sử trận"><a href="#ban-va/lich-su-dau"' +
    (!older ? ' aria-current="page"' : '') + '>Bản ' + esc(patch) + '</a><a href="#ban-va/lich-su-dau/truoc-19-2"' +
    (older ? ' aria-current="page"' : '') + '>Trước 19.2</a></nav>' +
    '<p class="patch-match-count">' + sample.length + ' hồ sơ · ' +
    sample.reduce((sum,row) => sum+new Set(row.matches.map(match=>match.id)).size,0) +
    ' kết quả trận · ' + confirmed + ' trường hợp đạt ngưỡng</p>' +
    (rows.length ? '<div class="meta-grid">' + rows.map(metaHistoryCard).join("") + '</div>' :
      '<p class="patch-empty">Chưa có đủ ván cùng bài trong mẫu ' + esc(older ? "trước 19.2" : patch) + ' đã xác minh.</p>') +
    '</section>';
}
document.addEventListener("input",event => {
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
