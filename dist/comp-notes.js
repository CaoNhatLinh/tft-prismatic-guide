"use strict";

const setupNames = { Econ:"Kinh tế", Item:"Trang bị", Combat:"Giao tranh", Emblem:"Ấn" };
const encounterNames = {
  "3 Cost Start":"Khởi Đầu Với Tướng 3 Vàng", "2 Cost Start":"Khởi Đầu Với Tướng 2 Vàng", "Gold Subscription":"Gói Đăng Ký Vàng",
  "Reroll Subscription":"Gói Đổi Lại", "Scuttle Party":"Tiệc Cua", "Completed Item Anvil":"Gói Trang Bị Hoàn Chỉnh",
  "Component Anvils":"Gói Trang Bị Thành Phần", "Gwen's Gifts":"Món Quà Từ Gwen", "Upgraded Start":"Nâng Cấp Khởi Điểm",
  "Superstar":"Siêu Sao", "Lucky Treasure":"Kho Báu May Mắn", "Emblem Ensemble":"Bộ Sưu Tập Ấn", "Cheaper Levels":"Lên Cấp Tiết Kiệm"
};
const variationNames = {
  "Heartsteel Version":"Bàn Heartsteel", "Heartsteel with Akali":"Heartsteel với Akali", "Level 8":"Cấp 8",
  "Rell Vlad":"Rell và Vladimir", "Smeech Unlock - Managers":"Mở Smeech với Quản Lý", "Renegade Collab Elise":"Elise Collab với Ngoại Đạo",
  "Collab Graves":"Graves Collab", "Double Trouble":"Cặp Đôi Hoàn Cảnh", "3 Collab":"3 Collab",
  "Smeech Unlock":"Mở Smeech", "No Seraphine":"Thiếu Seraphine", "Emblem - 01":"Bàn có ấn",
  "Collab + Emblem":"Collab và ấn", "Level 8 (before Pyke)":"Cấp 8 trước khi mở Pyke",
  "Level 8 with Pyke":"Cấp 8 với Pyke", "5 Beach 4 Front":"5 Beach Pop và 4 Hát Chính", "Max Cap":"Bàn cuối cấp cao",
  "Emblem - 4 Jug":"Ấn cho 4 Dũng Sĩ", "Emblem - 3 Choreo":"Ấn cho 3 Biên Đạo", "Emblem - R&B":"Ấn và R&B"
};

function sheetHeader(comp) {
  const lead = comp.carries.find(id => units[id]) || comp.roster[0].unit;
  const priorities = window.COMP_NOTES[comp.id]?.setup || [];
  const setup = priorities.length ? '<div class="sheet-setup"><h3>Thứ tự chọn lõi</h3><ol>' +
    priorities.map(tag => '<li data-setup="' + esc(tag) + '">' + esc(setupNames[tag] || tag) + '</li>').join("") + '</ol></div>' : '';
  const opener = conditionOpenerMarkup(comp);
  return '<header class="sheet-head"><div class="sheet-identity"><a class="sheet-lead cost-' + units[lead].cost + '" href="' + unitRoute(lead) +
    '" aria-label="Hồ sơ ' + esc(unitLabel(lead)) + '"><img alt="" src="' + esc(splashPath(lead)) + '"></a>' +
    '<div><h2 id="detail-title">' + esc(comp.title) + '</h2><div class="sheet-meta">' + tierBadge(comp.tier) +
    '<span>' + esc(playbook.paces[comp.pace]) + '</span><span>' + esc(comp.damage) + '</span></div></div></div>' +
    setup + (opener ? '<div class="sheet-opener-slot">' + opener + '</div>' : '') +
    '<div class="sheet-tools">' + markButton(comp) + '<button type="button" class="close" data-close aria-label="Đóng đội hình">×</button></div></header>';
}

function swapPiece(id) {
  return '<a class="swap-piece cost-' + units[id].cost + '" href="' + unitRoute(id) + '" title="' + esc(unitLabel(id)) + '">' +
    '<img src="' + esc(units[id].image) + '" alt="" loading="lazy"><span>' + esc(unitLabel(id)) + '</span></a>';
}
function variantName(variant) {
  if (variant.flex) return 'Ô của ' + variant.out.map(unitLabel).join(', ');
  if (variant.name.endsWith(" Emblem")) return displayOption("emblem",variant.name);
  return variationNames[variant.name] || variant.name;
}
function compVariations(comp) {
  const variants = window.COMP_NOTES[comp.id]?.variants || [];
  const pivots = comp.pivot.map(id => catalogueById[id]).filter(Boolean);
  if (!variants.length && !pivots.length) return "";
  function variantCard(v) {
    const group = (ids,label) => '<span class="swap-group" role="group" aria-label="' + label + '">' + ids.map(swapPiece).join("") + '</span>';
    return '<article class="sheet-swap"><h4>' + esc(variantName(v)) + '</h4><div class="swap-line">' +
      (v.out.length ? group(v.out,"Rút khỏi sân") : '') +
      (v.in.length ? '<span class="swap-arrow" title="Đưa vào sân" aria-hidden="true">→</span>' + group(v.in,v.flex ? "Chọn tướng thay thế" : "Đưa vào sân") : '') +
      '</div></article>';
  }
  const pivotLinks = pivots.map(next => {
    const lead = next.carries.find(id => units[id]) || next.roster[0].unit;
    return '<button type="button" class="sheet-pivot" data-open="' + esc(next.id) + '">' +
      '<img alt="" src="' + esc(units[lead].image) + '" loading="lazy">' + esc(next.title) + '</button>';
  }).join("");
  return '<section class="sheet-panel sheet-variants"><h3>' + (variants.length ? 'Biến thể đội hình' : 'Hướng xoay bài') + '</h3>' +
    (variants.length ? '<div class="sheet-swaps">' + variants.map(variantCard).join("") + '</div>' : '') +
    (pivots.length ? '<div class="sheet-pivots">' + (variants.length ? '<b>Xoay sang</b>' : '') + pivotLinks + '</div>' : '') + '</section>';
}

const economyCheckpoints = {
  reroll1:[["2-1","Giữ vàng mua tướng 1 vàng. Tránh mua kinh nghiệm sớm."],["3-1","Ở cấp 4, có thể roll xuống khoảng 33 vàng nếu còn thiếu nhiều bản sao."],
    ["3-5","Tại cấp 5, dùng phần vàng vượt 50 để tìm chủ lực."],["4-1","Nếu còn thiếu chủ lực 3★, ưu tiên roll trước khi lên 6."]],
  reroll12:[["Vòng 2","Mua các cặp 1–2 vàng và giữ lợi tức."],["3-1","Giữ khoảng 50 vàng, dùng phần dư tìm cả hai nhóm tướng."],
    ["4-1","Khi đã có tướng 1 vàng 3★, lên 6 để tìm tướng 2 vàng."],["4-5","Lên 7 nếu còn khoảng 20 vàng và đủ chủ lực."]],
  reroll2:[["3-2","Lên 6. Nếu đang mất máu, roll tìm chủ lực và chống chịu 2★."],["3-5","Tích lại 50 vàng, dùng lợi tức để tìm tướng 2 vàng."],
    ["4-5","Máu thấp hoặc đã gần 3★ thì có thể roll sâu."],["Vòng 5","Hoàn tất chủ lực rồi lên 7–8 để thêm hệ."]],
  reroll23:[["3-2","Lên 6 và nâng các quân giữ đồ lên 2★."],["3-5","Dùng vàng dư trên 50 để mua các tướng 2–3 vàng."],
    ["4-2 / 4-5","Lên 7 khi đủ tiền và tiếp tục tích bản sao."],["5-1","Ưu tiên hoàn tất chủ lực trước khi mua kinh nghiệm lên 8."]],
  reroll3:[["2-1 / 2-5","Lên 4 nếu có bàn mạnh. Nhắm cấp 5 ở 2-5 nếu không nuôi chuỗi thua."],["3-2","Lên 6 nếu còn ít nhất 30 vàng."],
    ["4-1","Lên 7, roll cho dàn chính lên 2★. Cố giữ ít nhất 10 vàng."],["4-2","Tích lại 50 vàng rồi dùng phần lãi để tìm tướng 3 vàng."],
    ["4-5 / 5-1","Nếu sắp bị loại, roll sớm. Khi đã gần đủ bản sao, ưu tiên hoàn tất chủ lực 3★."],["5-2+","Chỉ lên 8 khi khung cấp 7 đã đủ mạnh."]],
  fast8:[["3-2","Nhắm cấp 6 với khoảng 30 vàng sau khi mua kinh nghiệm."],["3-5 / 4-1","Lên 7 khi vẫn giữ được kinh tế."],
    ["4-2","Lên 8 và roll tìm chủ lực, chống chịu 2★."],["5-1","Nếu đang thua, dùng vàng nâng bàn ở 8. Khi đã giữ máu, tích lên 9."]],
  fast9:[["Vòng 2","Ưu tiên chuỗi thắng hoặc lõi kinh tế để đủ tiền lên cấp."],["3-2 / 3-5","Lên 6 rồi 7 nếu tiền sau khi lên cấp vẫn đủ mua quân."],
    ["4-2","Lên 8. Chỉ roll số vàng cần để giữ máu."],["5-1 / 5-2","Lên 9 khi còn ngân sách roll. Tìm tướng 5 vàng và nâng người cầm đồ chính."]]
};
function economyPanel(comp) {
  const exactGuide = window.COMP_NOTES[comp.id];
  const checkpoints = exactGuide && economyCheckpoints[comp.pace];
  const lines = checkpoints || [["Đầu trận",comp.early],["Giữa trận",comp.mid],["Cuối trận",comp.late]];
  return '<section class="sheet-panel sheet-economy"><h3>Nhịp lên cấp và dùng vàng</h3><div class="sheet-econ-meta">' + esc(playbook.paces[comp.pace]) +
    (checkpoints ? ' · Mốc tham khảo' : '') + '</div><ol>' + lines.map(([stage,note]) => '<li><b>' + esc(stage) + '</b><span>' + esc(note) +
    '</span></li>').join("") + '</ol></section>';
}

function notesPanels(comp) {
  const source = window.COMP_NOTES[comp.id];
  const tips = source ? [comp.early,comp.mid,comp.late,comp.caution] : [comp.caution];
  if (comp.id === "senna-reroll-4") {
    tips.push("Ghép Bùa Xanh cho Senna khi dùng " + displayOption("artifact","Silvermere Dawn") + " để bù nhịp hồi năng lượng.");
  }
  const localCondition = comp.requirement ? '<p class="sheet-requirement">' + esc(comp.requirement) + '</p>' : '';
  const conditions = detailConditionMarkup(comp);
  return '<div class="sheet-note-grid"><section class="sheet-panel sheet-tips"><h3>Mẹo chơi</h3><ul>' +
    tips.filter(Boolean).map(note => '<li>' + esc(note) + '</li>').join("") + '</ul></section>' +
    (conditions || localCondition ? '<div class="sheet-panel sheet-conditions">' +
      (conditions ? conditions + localCondition : '<h3>Điều kiện vào bài</h3>' + localCondition) + '</div>' : '') +
    '</div>' + economyPanel(comp);
}
function encounterPanel(comp) {
  const list = window.COMP_NOTES[comp.id]?.encounters || [];
  return list.length ? '<section class="sheet-panel sheet-encounters"><h3>Vòng kỳ ngộ phù hợp</h3><ul>' +
    list.map(name => '<li title="' + esc(name) + '">' + esc(encounterNames[name] || name) + '</li>').join("") + '</ul></section>' : "";
}
