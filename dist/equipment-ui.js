"use strict";

const equipmentKinds = {
  gear:"Đồ ghép", artifact:"Tạo tác", emblem:"Ấn", radiant:"Ánh Sáng",
  augment:"Lõi nâng cấp", component:"Trang bị thành phần", board:"Vật phẩm trên bàn",
};

const equipmentStatStyles = {
  "máu":["health","♥"], "máu tối đa":["health","♥"], "hút máu toàn phần":["health","♥"],
  "giáp":["armor","◆"], "lá chắn":["armor","◆"],
  "kháng phép":["resist","⬡"], "chống chịu":["resist","⬡"],
  "sức mạnh phép thuật":["spell","✦"], "smpt":["spell","✦"], "sát thương phép":["spell","✦"],
  "sức mạnh công kích":["attack","↗"], "smck":["attack","↗"], "sát thương vật lý":["attack","↗"],
  "khuếch đại sát thương":["attack","↗"],
  "năng lượng":["mana","◉"], "hồi năng lượng":["mana","◉"],
  "tốc độ đánh":["speed","›"], "tỉ lệ chí mạng":["crit","✸"], "tỷ lệ chí mạng":["crit","✸"],
};
const equipmentEffectTokens = new RegExp(
  '(?<![\\p{L}\\p{N}])(?:[+−-]?\\d+(?:[.,]\\d+)*%?\\s+)?(' +
  Object.keys(equipmentStatStyles).sort((a,b) => b.length - a.length).join("|") + ')(?![\\p{L}])',"giu");

const equipmentComponentStats = {
  bfsword:["Sức mạnh công kích","+10%"], recurvebow:["Tốc độ đánh","+10%"],
  needlesslylargerod:["Sức mạnh phép thuật","+10%"], tearofthegoddess:["Hồi năng lượng","+1"],
  chainvest:["Giáp","+20"], negatroncloak:["Kháng phép","+20"],
  giantsbelt:["Máu","+150"], sparringgloves:["Tỉ lệ chí mạng","+20%"],
};

function itemComponentRecord(part) {
  const name = loadoutParts[part];
  if (!name) return null;
  const stat = equipmentComponentStats[part];
  return {id:"component-" + part,name,kind:"component",image:"assets/components/" + part + ".webp",stats:stat ? [stat] : []};
}

function equipmentRecordForId(id) {
  if (!id) return null;
  if (id.startsWith("component-")) return itemComponentRecord(id.slice("component-".length));
  return referenceById.get(id) || buildRecord(id);
}

function equipmentStatsMarkup(record,{compact = false} = {}) {
  const stats = window.ITEM_DETAILS?.byId[record.id]?.stats || record.stats;
  if (!stats?.length) return "";
  return '<dl class="equipment-stat-list' + (compact ? ' equipment-stat-list--compact' : '') +
    '" aria-label="Chỉ số trang bị">' + stats.map(([label,value]) => {
      const [tone,icon] = equipmentStatStyles[label.toLowerCase()] || ["default","•"];
      return '<div data-stat-tone="' + tone + '"><dt><span class="equipment-stat-icon" aria-hidden="true">' + icon +
        '</span>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
    }).join("") + '</dl>';
}

function equipmentEffectMarkup(text) {
  return text.split(/\n+/).filter(Boolean).map(line => {
    let offset = 0;
    let html = "";
    for (const match of line.matchAll(equipmentEffectTokens)) {
      const [word,stat] = match;
      html += emphasizedGameText(line.slice(offset,match.index)) + '<strong data-stat-tone="' +
        equipmentStatStyles[stat.toLowerCase()][0] + '">' + esc(word) + '</strong>';
      offset = match.index + word.length;
    }
    return '<p>' + html + emphasizedGameText(line.slice(offset)) + '</p>';
  }).join("");
}

function itemHolderRows(record,limit = 4) {
  const reported = [...new Set(dataTft.items[record.id]?.units || [])].filter(id => units[id]);
  return reported.length ? reported.slice(0,limit).map(unit => ({unit})) : rankedHolders(record).slice(0,limit);
}

function itemHolderFaces(record,{limit = 4,links = false} = {}) {
  const rows = itemHolderRows(record,limit);
  if (!rows.length) return "";
  return '<ul class="equipment-holder-faces">' + rows.map(({unit}) => {
    const name = esc(unitLabel(unit));
    const photo = portrait(unit,links ? 38 : 32);
    return '<li>' + (links ? '<a href="' + unitRoute(unit) + '" aria-label="' + name + '"' +
      unitHintAttributes(unit) + '>' + photo + '<span>' + name + '</span></a>' :
      '<span role="img" aria-label="' + name + '" title="' + name + '">' + photo + '</span>') + '</li>';
  }).join("") + '</ul>';
}

function equipmentHintMarkup(record,fallbackEffect = "") {
  const label = displayOption(record.kind,record.name);
  const effect = window.ITEM_DETAILS?.byId[record.id]?.effect || record.effect || fallbackEffect;
  const recipe = itemTooltipRecipe(record.id);
  const holders = itemHolderFaces(record);
  return '<div class="equipment-hint-card" data-equipment-kind="' + esc(record.kind) + '">' +
    '<header class="equipment-hint-heading">' + optionImage(record,36,{hint:false}) +
    '<div><strong>' + esc(label) + '</strong>' +
    (recipe || '<small>' + esc(equipmentKinds[record.kind] || "Trang bị") + '</small>') + '</div></header>' +
    '<div class="equipment-hint-content">' + equipmentStatsMarkup(record,{compact:true}) +
    (effect ? '<div class="equipment-hint-effect">' + equipmentEffectMarkup(effect) + '</div>' : '') +
    (holders ? '<div class="equipment-hint-holders"><h4>Tướng dùng tốt</h4>' + holders + '</div>' : '') + '</div></div>';
}
