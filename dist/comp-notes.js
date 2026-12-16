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
  const slots = boardSize(comp.roster.map(row => makeState(row.unit)));
  return '<nav class="sheet-breadcrumb" aria-label="Đường dẫn đội hình"><a href="#doi-hinh">← Đội hình</a><span aria-hidden="true">/</span><span>' +
    esc(comp.title) + '</span></nav><header class="sheet-head"><img class="sheet-header-art" src="' + esc(splashPath(lead)) +
    '" alt="" aria-hidden="true"><div class="sheet-identity"><a class="sheet-lead cost-' + units[lead].cost + '" href="' + unitRoute(lead) +
    '" aria-label="Hồ sơ ' + esc(unitLabel(lead)) + '"' + unitHintAttributes(lead) +
    '><img alt="" width="63" height="63" src="' + esc(unitAvatar(lead)) + '">' +
    (units[lead].unlock ? portraitLockIcon() : '') + '</a>' +
    '<div><h2 id="detail-title" tabindex="-1">' + esc(comp.title) + '</h2><div class="sheet-meta">' + tierBadge(comp.tier) + compTierSourceMarkup(comp) +
    '<span>' + esc(playbook.paces[comp.pace]) + '</span><span>' + esc(comp.damage) + '</span><span>Cấp ' + slots + '</span></div>' +
    '<p class="sheet-summary">' + esc(comp.signal) + '</p></div></div>' +
    '<div class="sheet-tools">' + markButton(comp) + teamPlannerButton(comp.roster.map(row => row.unit)) + '</div></header>' +
    (comp.requirement ? '<p class="sheet-entry-requirement"><b>Điều kiện bắt buộc</b><span>' + esc(comp.requirement) + '</span></p>' : '');
}

function swapPiece(id, compact = false) {
  const name = unitLabel(id);
  return '<a class="swap-piece cost-' + units[id].cost + (compact ? ' swap-piece-icon' : '') + '" href="' + unitRoute(id) +
    '" aria-label="' + esc(name) + '"' + unitHintAttributes(id) + '>' +
    portrait(id,34) + (compact ? '' : '<span>' + esc(name) + '</span>') + '</a>';
}

function variantName(variant) {
  if (variant.flex) return 'Ô của ' + variant.out.map(unitLabel).join(', ');
  if (variant.name.endsWith(" Emblem")) return displayOption("emblem",variant.name);
  return variationNames[variant.name] || variant.name;
}

function compBranchOptions(id) {
  const main = compPrimary(id);
  return [[main,catalogueById[main].title],...(compGroups[main] || [])];
}

function compFlexSelector(comp) {
  const branches = compBranchOptions(comp.id);
  if (branches.length < 2) return "";
  const original = new Set(catalogueById[compPrimary(comp.id)].roster.map(member => member.unit));
  return '<nav class="sheet-flex-selector" aria-label="Chọn đội hình"><span>Đội hình</span><div class="sheet-flex-boards">' +
    branches.map(([id,label]) => {
      const next = catalogueById[id];
      if (!next) return "";
      const active = id === comp.id;
      const level = boardSize(next.roster.map(row => makeState(row.unit)));
      const newUnits = next.roster.map(row => row.unit).filter(unit => !original.has(unit));
      const lead = next.carries.find(unit => units[unit]) || next.roster[0].unit;
      const badge = '<small class="flex-rank" data-rank="' + esc(next.tier) + '">' + esc(next.tier) + '</small>';
      const detail = [label !== next.title && label,'Cấp ' + level,'Tier ' + next.tier,
        newUnits.length && 'Thêm ' + newUnits.map(unitLabel).join(', ')].filter(Boolean).join(' · ');
      return '<button type="button" class="sheet-flex-board" data-open-flex="' + esc(id) + '" aria-pressed="' + active +
        '" aria-label="' + esc(next.title + ', cấp ' + level + ', tier ' + next.tier) + '"' + sheetHintAttributes(next.title,detail) + '>' +
        portrait(lead,26) + '<b>' + esc(next.title) + '</b>' + badge + '</button>';
    }).join("") + '</div></nav>';
}

function compVariations(comp) {
  const variants = (window.COMP_NOTES[comp.id]?.variants || []).filter(variant =>
    !comp.boards || variant.out.every(id => comp.roster.some(member => member.unit === id)));
  const main = compPrimary(comp.id);
  const pivots = uniqueCompRows(comp.pivot.map(id => catalogueById[id]).filter(next => next && compPrimary(next.id) !== main));
  if (!variants.length && !pivots.length) return "";
  function variantCard(v) {
    const group = (ids,label) => '<span class="swap-group" role="group" aria-label="' + label + '">' +
      ids.map(id => swapPiece(id,true)).join("") + '</span>';
    return '<article class="sheet-swap"><h4>' + esc(variantName(v)) + '</h4><div class="swap-line">' +
      (v.out.length ? group(v.out,"Rút khỏi sân") : '') +
      (v.in.length ? '<span class="swap-arrow" aria-hidden="true">' + (v.out.length ? '→' : '+') + '</span>' +
        group(v.in,v.flex ? "Chọn tướng thay thế" : "Đưa vào sân") : '') + '</div></article>';
  }
  const pivotLinks = pivots.map(next => {
    const lead = next.carries.find(id => units[id]) || next.roster[0].unit;
    return '<a class="sheet-pivot" href="#doi-hinh/' + esc(next.id) + '">' + portrait(lead,25) + esc(next.title) + '</a>';
  }).join("");
  return '<details class="sheet-panel sheet-variants"><summary>' + (variants.length ? 'Đổi tướng và xoay bài' : 'Hướng xoay bài') + '</summary>' +
    (variants.length ? '<div class="sheet-swaps">' + variants.map(variantCard).join("") + '</div>' : '') +
    (pivots.length ? '<div class="sheet-pivots">' + (variants.length ? '<b>Xoay sang</b>' : '') + pivotLinks + '</div>' : '') + '</details>';
}
const positioningAdvice = {
  Locke:"Đặt ở hàng hai, lệch về phía chủ lực địch. Chiêu chọn mục tiêu xa nhất trong vùng 4 ô, nên soi khoảng cách rồi đổi cánh nếu góc cần bắt đang ngoài tầm.",
  Graves:"Đặt hàng hai sau Zac hoặc Taric, hướng về phía có các mục tiêu đứng gần nhau. Graves lướt tới mục tiêu và bắn hình nón. Ưu tiên một góc mà anh ta có thể kết liễu sớm để nối thêm đòn.",
  Vayne:"Đứng hàng cuối sau hàng chống chịu chính. Khi đối thủ dồn sát thương vào một góc, đổi cánh Vayne và quân bảo kê cùng nhau để giữ thời gian đánh.",
  Taliyah:"Ưu tiên ô được nhạc cụ Beach Pop cường hóa. Đặt lệch Graves để hai chủ lực tránh cùng ăn một kỹ năng diện rộng.",
  Aurora:"Chọn cánh sao cho đường kỹ năng cắt qua nhiều quân và chạm tuyến sau. Khi dùng với Locke, soi cùng một góc để hai tướng dồn sát thương vào chung mục tiêu.",
  Ahri:"Đặt hàng cuối, cùng phía hàng chống chịu mạnh nhất. Đổi cánh với Alune hoặc Mel khi cần tránh kỹ năng nhắm một góc.",
  Vladimir:"Khi làm nhiệm vụ mở khóa ở cấp 8, để đúng một tướng trong hai hàng đầu. Sau khi hoàn thành, đưa hàng chống chịu trở lại vị trí trước trận.",
  Amumu:"Đặt một mình ở hàng đầu và chừa trống tất cả ô liền kề để nhận thêm kháng từ Emo.",
  Jax:"Xếp lệch sau tank chính để đồng đội nhận đòn trước. Chọn cánh ít khống chế để Jax có thời gian tích tốc đánh.",
  Bard:"Đặt ở hàng cuối. Nếu Bard cầm đồ chính, xếp lệch cánh chủ lực địch để tăng cơ hội thổi qua tuyến sau.",
  Alistar:"Đặt ở hàng đầu để nhận sát thương sớm. Để Locke và Aurora ở cánh muốn đánh, dịch tuyến trước khi cần dẫn đường kỹ năng Aurora vào góc đó.",
  Jinx:"Đứng hàng cuối để tích nhịp đánh. Khi giữ thêm Mel hoặc Gwen, chia hai cánh nếu đối phương có sát thương diện rộng mạnh.",
  "Lee Sin":"Đặt cùng phía mục tiêu muốn xử lý. Đòn Thiên Quyền gây thêm sát thương chuẩn nếu đánh trúng kẻ địch đã được đánh dấu.",
  Xayah:"Đặt hàng cuối và dùng Ngộ Không hoặc Leona chắn đường tiếp cận cùng cánh. Đổi cánh nếu chủ lực địch có thể chạm Xayah sớm.",
  Yorick:"Cho đứng ở phía nhận giao tranh đầu tiên khi Yorick đã đủ đồ. Để một ô cạnh chủ lực trống khi cần tách sát thương diện rộng.",
  Senna:"Để Senna ở hàng cuối, cách carry phụ vài ô để tránh sát thương diện rộng. Đổi góc nếu đối thủ có kỹ năng bắt chủ lực.",
  Zac:"Đặt ở hàng đầu để Nỏ Sét hoặc Áo Choàng Lửa chạm được nhiều mục tiêu. Khi Zac còn 1★, cho một tank đã nâng sao cùng cánh nhận đòn trước; không để Zac bị cả bàn đối thủ tập trung quá sớm.",
  "Twisted Fate":"Cho đứng hàng sau. Nếu cầm món giảm hồi máu, giữ góc có nhiều mục tiêu để trải hiệu ứng trong giao tranh kéo dài.",
};

function positioningPanel(comp) {
  const roster = [...new Set([...comp.carries,...comp.roster.map(member => member.unit)])];
  const notes = roster.filter(id => comp.roster.some(member => member.unit === id) && positioningAdvice[units[id].name]).slice(0,4);
  if (!notes.length) return "";
  return '<section class="sheet-panel sheet-positioning"><h3>Xếp bàn và đổi cánh</h3><ul>' + notes.map(id =>
    '<li>' + portrait(id,45) + '<div><strong>' + esc(unitLabel(id)) + '</strong><p>' + esc(positioningAdvice[units[id].name]) + '</p></div></li>').join("") +
    '</ul></section>';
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
  if (!checkpoints) return '';
  return '<details class="sheet-panel sheet-economy"><summary>Nhịp lên cấp và dùng vàng <small>' + esc(playbook.paces[comp.pace]) +
    '</small></summary><p class="sheet-econ-meta">Mốc tham khảo · Điều chỉnh theo máu và lượng vàng</p><ol>' + checkpoints.map(([stage,note]) =>
    '<li><b>' + esc(stage) + '</b><span>' + esc(note) + '</span></li>').join("") + '</ol></details>';
}

function notesPanels(comp) {
  const tips = [comp.caution];
  if (comp.levelSeven && ![comp.early,comp.mid,comp.late].includes(comp.levelSeven)) tips.push(comp.levelSeven);
  if (comp.id === "senna-reroll-4") {
    tips.push("Ghép Bùa Xanh cho Senna khi dùng " + displayOption("artifact","Silvermere Dawn") + " để bù nhịp hồi năng lượng.");
  }
  const conditions = detailConditionMarkup(comp);
  const stages = [["01","Đầu trận",comp.early],["02","Giữa trận",comp.mid],["03","Cuối trận",comp.late]];
  const sourced = playbook.sourceTips?.[comp.id] || [];
  const sourceNotes = sourced.length ? '<details class="sheet-panel sheet-source-tips"><summary>Ghi chú từ trang tính Raptor</summary><ul>' +
    sourced.map(({text,source}) => '<li><p>' + esc(text) + '</p><a href="' + esc(playbook.socialSources[source].url) +
      '" target="_blank" rel="noopener">Trang tính · 04/12/2026 ↗</a></li>').join('') + '</ul></details>' : '';
  return (tips.some(Boolean) ? '<section class="sheet-panel sheet-tips"><h3>Lưu ý khi chơi</h3><ul>' +
    tips.filter(Boolean).map(note => '<li>' + esc(note) + '</li>').join("") + '</ul></section>' : '') +
    '<section class="sheet-roadmap" aria-labelledby="sheet-roadmap-title"><h3 id="sheet-roadmap-title">Lộ trình trong trận</h3><ol>' +
    stages.map(([step,title,note]) => '<li><div class="sheet-phase-heading"><span aria-hidden="true">' + step + '</span><h4>' + title +
      '</h4></div><p>' + esc(note) + '</p></li>').join('') + '</ol></section>' + compLevelsPanel(comp) + economyPanel(comp) + sourceNotes +
    (conditions ? '<details class="sheet-panel sheet-conditions"><summary>Điều kiện giúp bài mạnh hơn</summary>' + conditions + '</details>' : '');
}
function encounterPanel(comp) {
  const list = window.COMP_NOTES[comp.id]?.encounters || [];
  return list.length ? '<section class="sheet-panel sheet-encounters"><h3>Vòng kỳ ngộ phù hợp</h3><ul>' +
    list.map(name => '<li title="' + esc(name) + '">' + esc(encounterNames[name] || name) + '</li>').join("") + '</ul></section>' : "";
}

function sheetHintAttributes(title, detail = "") {
  return ' data-sheet-hint="' + esc(title) + '"' + (detail ? ' data-sheet-hint-text="' + esc(detail) + '"' : '');
}

function sheetHintItemAttributes(record) {
  const id = record.id || record.original?.toLowerCase();
  return sheetHintAttributes(displayOption(record.kind,record.name)) + (id ? ' data-sheet-hint-item="' + esc(id) + '"' : '');
}

let sheetHint;
let sheetHintAnchor;
let sheetHintPreviousDescription;
let sheetHintCloseTimer;

function hideSheetHint() {
  clearTimeout(sheetHintCloseTimer);
  if (!sheetHintAnchor) return;
  if (sheetHintPreviousDescription) sheetHintAnchor.setAttribute("aria-describedby",sheetHintPreviousDescription);
  else sheetHintAnchor.removeAttribute("aria-describedby");
  sheetHint.hidden = true;
  sheetHintAnchor = null;
}

function itemSheetHintMarkup(anchor,record) {
  const {sheetHint:hintLabel,sheetHintText:detail} = anchor.dataset;
  const label = hintLabel || (record && displayOption(record.kind,record.name)) || "";
  const effect = window.AUGMENT_EFFECTS?.byId[record?.id] || detail;
  return '<strong>' + esc(label) + '</strong>' +
    (effect ? '<span>' + emphasizedGameText(effect).replace(/\n+/g,"<br>") + '</span>' : '');
}

function beachInstrumentHintMarkup(id) {
  const {name,image,breakpoint,description} = window.TFT_BEACH_INSTRUMENTS[id];
  return '<div class="trait-hint-header"><img width="38" height="38" src="' + esc(image) + '" alt="">' +
    '<div><strong>' + esc(name) + '</strong><small>Nhạc cụ Beach Pop · Mốc ' + breakpoint + '</small></div></div>' +
    '<p class="trait-hint-description">' + emphasizedGameText(description).replace(/\n/g,"<br>") + '</p>';
}

function showSheetHint(anchor) {
  clearTimeout(sheetHintCloseTimer);
  if (!anchor || anchor === sheetHintAnchor) return;
  hideSheetHint();
  if (!sheetHint) {
    sheetHint = document.createElement("div");
    sheetHint.id = "sheet-hint";
    sheetHint.className = "sheet-hint";
    sheetHint.setAttribute("role","tooltip");
    document.body.append(sheetHint);
  }
  sheetHintAnchor = anchor;
  sheetHintPreviousDescription = anchor.getAttribute("aria-describedby");
  anchor.setAttribute("aria-describedby",[sheetHintPreviousDescription,sheetHint.id].filter(Boolean).join(" "));
  const trait = Boolean(anchor.dataset.sheetHintTrait);
  const instrument = anchor.dataset.sheetHintInstrument;
  const unit = Boolean(anchor.dataset.sheetHintUnit);
  const record = equipmentRecordForId(anchor.dataset.sheetHintItem || anchor.dataset.craftItem);
  const equipment = Boolean(record && record.kind !== "augment");
  sheetHint.classList.toggle("sheet-hint--trait",trait);
  sheetHint.classList.toggle("sheet-hint--unit",unit);
  sheetHint.classList.toggle("sheet-hint--equipment",equipment);
  sheetHint.innerHTML = trait ? traitHintMarkup(anchor) :
    instrument ? beachInstrumentHintMarkup(instrument) : unit ? unitHintMarkup(anchor) :
    equipment ? equipmentHintMarkup(record,anchor.dataset.sheetHintText) : itemSheetHintMarkup(anchor,record);
  sheetHint.style.maxHeight = "";
  sheetHint.hidden = false;
  const trigger = anchor.getBoundingClientRect();
  const {width,height} = sheetHint.getBoundingClientRect();
  const {clientWidth,clientHeight} = document.documentElement;
  const right = trigger.right + 8;
  const leftSide = trigger.left - 8 - width;
  const side = right + width <= clientWidth - 8 ? right : leftSide >= 8 ? leftSide : null;
  if ((unit || equipment) && side !== null) {
    const top = Math.max(8,Math.min(trigger.top - 10,clientHeight - height - 8));
    sheetHint.style.transform = 'translate(' + Math.round(side) + 'px,' + Math.round(top) + 'px)';
    return;
  }
  const left = Math.max(8,Math.min(trigger.left + (trigger.width - width) / 2,clientWidth - width - 8));
  const below = trigger.bottom + 8;
  const spaceBelow = clientHeight - below - 8;
  const spaceAbove = trigger.top - 16;
  const scrollable = trait || unit || equipment;
  const placeBelow = height <= spaceBelow || (scrollable && spaceBelow >= spaceAbove);
  const fittingHeight = scrollable ? Math.min(height,Math.floor(placeBelow ? spaceBelow : spaceAbove)) : height;
  if (fittingHeight < height) sheetHint.style.maxHeight = Math.max(0,fittingHeight) + "px";
  const top = placeBelow ? below : Math.max(8,trigger.top - 8 - fittingHeight);
  sheetHint.style.transform = 'translate(' + Math.round(left) + 'px,' + Math.round(top) + 'px)';
}

function sheetHintTarget(target) {
  const hint = target.closest("[data-sheet-hint],[data-craft-item]");
  if (target.closest("[data-board-editor]") && !hint?.dataset.sheetHintTrait) return null;
  const id = hint?.dataset.sheetHintItem || hint?.dataset.craftItem;
  const parent = id && hint.parentElement?.closest("[data-sheet-hint-item]");
  return parent && parent.dataset.sheetHintItem === id ? parent : hint;
}

document.addEventListener("pointerover",event => {
  if (event.pointerType === "touch") return;
  if (sheetHint?.contains(event.target)) clearTimeout(sheetHintCloseTimer);
  else {
    const anchor = sheetHintTarget(event.target);
    if (anchor) showSheetHint(anchor);
  }
});
document.addEventListener("pointerout",event => {
  if (!sheetHintAnchor) return;
  const leftTrigger = sheetHintAnchor.contains(event.target) && !sheetHintAnchor.contains(event.relatedTarget);
  const leftTooltip = sheetHint.contains(event.target) && !sheetHint.contains(event.relatedTarget);
  if (!leftTrigger && !leftTooltip) return;
  if (sheetHint.matches(".sheet-hint--trait,.sheet-hint--unit,.sheet-hint--equipment")) {
    clearTimeout(sheetHintCloseTimer);
    sheetHintCloseTimer = setTimeout(hideSheetHint,140);
  } else hideSheetHint();
});
document.addEventListener("focusin",event => {
  if (event.target.matches(":focus-visible")) showSheetHint(sheetHintTarget(event.target));
});
document.addEventListener("focusout",event => {
  if (sheetHintAnchor?.contains(event.target)) hideSheetHint();
});
document.addEventListener("click",event => {
  if (event.pointerType !== "touch") return;
  if (sheetHint?.contains(event.target)) return;
  const equipment = event.target.closest(".hex-items [data-sheet-hint-item],.equipment-parts img[data-sheet-hint-item]");
  const canInspect = equipment && !equipment.closest("[data-board-editor]");
  if (canInspect) event.preventDefault();
  const anchor = canInspect ? sheetHintTarget(equipment) : event.target.closest("[data-sheet-hint-trait],[data-sheet-hint-instrument]");
  if (!anchor || anchor === sheetHintAnchor) hideSheetHint();
  else showSheetHint(anchor);
});
document.addEventListener("keydown",event => {
  if (event.key === "Escape" && sheetHintAnchor) {
    if (sheetHintAnchor.dataset.sheetHintTrait || sheetHintAnchor.dataset.sheetHintInstrument || sheetHintAnchor.dataset.sheetHintUnit ||
        sheetHint.classList.contains("sheet-hint--equipment")) event.preventDefault();
    hideSheetHint();
  }
});
document.addEventListener("scroll",event => {
  if (event.target !== sheetHint) hideSheetHint();
},true);
window.addEventListener("resize",hideSheetHint);
window.addEventListener("hashchange",hideSheetHint);
