"use strict";

function fitFocusedItem(item) {
  return item.priority === "artifact" || item.priority === "specialized";
}

function fitItemAccepted(item) {
  return item.status === "fit" || (!fitFocusedItem(item) && item.status === "spare");
}

function fitInventoryMatchCount(row,selected) {
  const covered = new Set(row.inventory.items.filter(fitItemAccepted).map(item => item.record));
  return selected.filter(record => covered.has(record) ||
    (record.kind === "augment" || record.kind === "emblem") && row.used.includes(record)).length;
}

function fitInventoryMatches(row,selected) {
  return fitInventoryMatchCount(row,selected) === selected.length;
}

function fitInventoryProgress(row,selected) {
  const weights = {artifact:4,specialized:3,general:1,tank:1};
  const weighted = row.inventory.items.map(item => {
    const weight = weights[item.priority] || 1;
    return [weight,item.status === "fit" ? weight : item.status === "spare" ? weight*.4 : 0];
  });
  const modifiers = selected.filter(record => record.kind === "augment" || record.kind === "emblem");
  const total = weighted.reduce((sum,[weight]) => sum+weight,modifiers.length);
  const covered = weighted.reduce((sum,[,credit]) => sum+credit,
    modifiers.filter(record => row.used.includes(record)).length);
  return total ? covered/total : 0;
}

function fitChosenGearMarkup(row,detail = false) {
  const items = detail ? row.inventory.items : row.inventory.items.filter(fitFocusedItem);
  if (!items.length) return "";
  return '<div class="fit-chosen-gear" aria-label="Độ hợp của trang bị đã chọn">' + items.map(({record,unit,status,priority}) => {
    const name = record.vi || displayOption(record.kind,record.name);
    const type = priority === "artifact" ? "Tạo tác" : priority === "specialized" ? "Đồ chuyên dụng" :
      priority === "tank" ? "Đồ chống chịu" : "Đồ đa dụng";
    const evaluation = status === "fit" && unit ? "Hợp " + unitLabel(unit) :
      status === "spare" && unit ? "Dùng tạm trên " + unitLabel(unit) : "Chưa có tướng cầm phù hợp";
    return '<div data-item-fit="' + status + '">' + tierPreviewItem(record,22) + '<span><b>' + esc(name) +
      '</b><small>' + esc(type + " · " + evaluation) + '</small></span></div>';
  }).join("") + "</div>";
}
