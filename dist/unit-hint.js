"use strict";

function unitHintAttributes(id,{items = [],star,itemLabel} = {}) {
  const gear = items.map(record => record.id || record.original?.toLowerCase()).filter(Boolean);
  return sheetHintAttributes(unitLabel(id)) + ' data-sheet-hint-unit="' + esc(id) + '"' +
    (gear.length ? ' data-unit-hint-items="' + esc(gear.join(" ")) + '"' : '') +
    (Number.isInteger(star) && star > 1 ? ' data-unit-hint-star="' + star + '"' : '') +
    (itemLabel ? ' data-unit-hint-gear-label="' + esc(itemLabel) + '"' : '');
}

function unitHintGear(label,records) {
  if (!records.length) return "";
  return '<div class="unit-hint-gear"><h4>' + esc(label) + '</h4><ul>' + records.map(record => {
    const name = displayOption(record.kind,record.name);
    const image = record.image || items[record.original]?.image;
    return '<li title="' + esc(name) + '">' +
      (image ? '<img src="' + esc(image) + '" width="27" height="27" alt="' + esc(name) + '">' : esc(name)) + '</li>';
  }).join("") + '</ul></div>';
}

function unitHintMarkup(anchor) {
  const {sheetHintUnit:id,unitHintItems,unitHintStar,unitHintGearLabel} = anchor.dataset;
  const unit = units[id];
  const {ability,stats} = window.CHAMPION_DETAILS?.byId[id] || {};
  const patchChange = officialPatchChange(id);
  const [metric,,value] = patchChange?.changes[0] || [];
  const patchHint = metric ? '<div class="unit-hint-patch"><b>Bản ' + esc(livePatch.next.version) +
    '</b><span>' + esc(metric) + ' <strong>' + esc(value) + '</strong></span></div>' : '';
  const traitsMarkup = unit.traits.map(trait => '<li>' + compTraitIcon(trait) + '<span>' + esc(traitName(trait)) + '</span></li>').join("");
  const equipped = (unitHintItems || "").split(" ").filter(Boolean).map(buildRecord).filter(Boolean);
  const recommended = (unitLoadouts.get(id)?.core || []).slice(0,3);
  const duplicates = equipped.length === recommended.length && equipped.map(item => item.id).sort().join(" ") ===
    recommended.map(item => item.id).sort().join(" ");
  const mana = Number.isFinite(stats?.maxMana) ? '<span class="unit-hint-mana">' +
    (stats.maxMana === 0 ? 'Không dùng năng lượng' : 'Năng lượng' + (patchHint ? ' ' + esc(livePatch.version) : '') + ' ' + championNumber.format(stats.startMana) + '/' +
      championNumber.format(stats.maxMana)) + '</span>' : '';
  const baseStats = stats ? '<div class="unit-hint-base"><h4>Chỉ số 1★' + (patchHint ? ' · ' + esc(livePatch.version) : '') + '</h4><dl>' +
    championStatRows.filter(([key]) => key !== "startMana" && key !== "maxMana").map(([key,label,suffix]) =>
      '<div><dt>' + esc(label) + '</dt><dd>' + (Number.isFinite(stats[key]) ?
        championNumber.format(stats[key]) + (suffix ? ' ' + suffix : '') : '—') + '</dd></div>').join("") + '</dl></div>' : '';
  const unlock = unit.unlock && unlockText(id);
  return '<header class="unit-hint-header cost-' + unit.cost + '"><img class="unit-hint-art" src="' + esc(splashPath(id)) +
    '" alt="" width="900" height="400"><div class="unit-hint-identity"><strong>' + esc(unitLabel(id)) +
    '</strong><p><b>' + unit.cost + ' vàng</b><span>' + esc(roleLabel(id)) + '</span>' +
    (unitHintStar ? '<span class="unit-hint-star">' + esc(unitHintStar) + '★</span>' : '') + '</p>' +
    (traitsMarkup ? '<ul>' + traitsMarkup + '</ul>' : '') + '</div></header>' +
    '<div class="unit-hint-info">' +
    (ability ? '<div class="unit-hint-ability"><div class="unit-hint-ability-head"><img width="34" height="34" alt="" src="assets/abilities/' + esc(id) +
      '.webp"><div><h4>' + esc(ability.name) + '</h4>' + mana + '</div></div><p>' +
      emphasizedGameText(ability.description).replace(/\n+/g,"<br>") + '</p></div>' : '') + baseStats + patchHint +
    (unlock ? '<p class="unit-hint-unlock">' + portraitLockIcon() + '<span><b>Mở khóa</b> ' + esc(unlock) + '</span></p>' : '') +
    unitHintGear(unitHintGearLabel || "Đồ trên bàn",equipped) +
    (duplicates ? '' : unitHintGear("Đồ gợi ý",recommended)) + '</div>';
}
