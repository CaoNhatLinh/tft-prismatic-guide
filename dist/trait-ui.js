"use strict";

const traitRankNames = {
  bronze: "Đồng",
  silver: "Bạc",
  gold: "Vàng",
  diamond: "Kim Cương",
  prismatic: "Kim Cương",
  unique: "Độc nhất",
  inactive: "Chưa kích hoạt",
};

function traitReachedLevel(id,active) {
  const levels = window.TFT_TRAIT_DETAILS?.byId[id]?.levels;
  return levels?.findLast(step => step.count <= active && !step.quest);
}

function traitTier({id,count,active,unique}) {
  if (!active) return Number.isFinite(count) ? "inactive" : "neutral";
  if (unique || traits[id]?.tags.includes("unique")) return "unique";
  return traitReachedLevel(id,active)?.tone || "neutral";
}

function traitCounter(id,count) {
  return id === kda ? count + "★" : String(count);
}

function traitHintAttributes(id,{count,active,members} = {}) {
  return sheetHintAttributes(traitName(id)) + ' data-sheet-hint-trait="' + esc(id) + '"' +
    (Number.isFinite(count) ? ' data-trait-count="' + count + '" data-trait-active="' + (active || 0) + '"' : '') +
    (members ? ' data-trait-members="' + esc(members.join(" ")) + '"' : '');
}

function traitBadge(trait,{button = false,progress = false,className = "",members = trait.members,highlight = false,compact = false} = {}) {
  const {id,count,active} = trait;
  const tag = button ? "button" : "span";
  const known = Number.isFinite(count);
  const tier = traitTier(trait);
  const next = progress && known && traits[id]?.levels.find(level => level > count);
  const value = known ? traitCounter(id,traitReachedLevel(id,active)?.count || active || count) : "";
  const ratio = next ? traitCounter(id,count) + " / " + traitCounter(id,next) : "";
  const name = traitName(id);
  const label = [name,value,traitRankNames[tier],ratio && "tiến độ " + ratio].filter(Boolean).join(", ");
  return '<' + tag + ' class="trait-chip' + (compact ? ' trait-chip--compact' : '') + (className ? ' ' + esc(className) : '') +
    '" data-trait-rank="' + tier + '"' + (button ? ' type="button"' : ' tabindex="0" role="img"') +
    ' aria-label="' + esc(label) + '"' + (highlight ? ' data-board-trait="' + esc(id) + '" aria-pressed="false"' : '') +
    traitHintAttributes(id,{count,active,members}) + '>' + compTraitIcon(id) +
    (value ? '<span class="trait-chip-count">' + esc(value) + '</span>' : '') +
    '<span class="trait-chip-text"><span class="trait-chip-name">' + esc(name) + '</span>' +
    (ratio ? '<small class="trait-chip-progress">' + esc(ratio) + '</small>' : '') + '</span></' + tag + '>';
}

function beachInstrumentLegend() {
  const instruments = Object.values(window.TFT_BEACH_INSTRUMENTS || {});
  if (!instruments.length) return "";
  return '<div class="trait-hint-instruments" role="group" aria-label="Nhạc cụ có thể xuất hiện trong ván">' +
    [3,5].map(count => '<div class="trait-hint-instrument-row"><b>Mốc ' + count + '</b>' +
      instruments.filter(instrument => instrument.breakpoint === count).map(({name,image}) =>
        '<span><img width="24" height="24" alt="" src="' + esc(image) + '">' + esc(name) + '</span>').join("") +
      '</div>').join("") + '</div>';
}

function traitHintMarkup(anchor) {
  const {sheetHintTrait:id,traitCount,traitActive,traitMembers} = anchor.dataset;
  const trait = traits[id];
  const count = traitCount === undefined ? undefined : Number(traitCount);
  const active = Number(traitActive || 0);
  const reached = traitReachedLevel(id,active);
  const tone = traitTier({id,count,active});
  const tags = trait.tags;
  const details = window.TFT_TRAIT_DETAILS?.byId[id];
  const levels = details?.levels || [];
  const kind = tags.includes("unique") ? "Độc nhất" : tags.includes("origin") ? "Tộc" : "Hệ";
  const effect = text => emphasizedGameText(text).replace(/\n/g,"<br>");
  const current = count === undefined ? "" : '<span class="trait-hint-status" data-trait-rank="' + tone +
    '">' + esc([traitCounter(id,count),traitRankNames[tone]].filter(Boolean).join(" · ")) + '</span>';
  const breakdown = levels.filter(level => level.tone !== "unique").map(level => {
    const selected = level === reached;
    return '<li class="trait-hint-step"' + (selected ? ' aria-current="true"' : '') + '><span class="trait-hint-threshold" data-trait-rank="' +
      level.tone + '">' + esc(traitCounter(id,level.count)) + '</span><span class="trait-hint-effect">' +
      (level.quest ? '<small>Cần hoàn thành nhiệm vụ Kim Cương</small>' : '') +
      (level.effect ? effect(level.effect) : '') + '</span></li>';
  }).join("");
  const contributors = new Set((traitMembers || "").split(" ").filter(member => units[member]));
  const holders = [...new Set([...unitIds.filter(unit => units[unit].traits.includes(id)),...contributors])]
    .sort((a,b) => units[a].cost - units[b].cost || unitLabel(a).localeCompare(unitLabel(b),"vi"));
  const roster = holders.map(unit => '<span class="trait-hint-portrait' +
    (traitMembers !== undefined && !contributors.has(unit) ? ' is-off-board' : '') +
    '" role="img" aria-label="' + esc(unitLabel(unit)) + '">' + portrait(unit,39) + '</span>').join("");
  return '<div class="trait-hint-header">' + compTraitIcon(id) +
    '<div><strong>' + esc(traitName(id)) + '</strong><small>' + kind + '</small></div>' + current + '</div>' +
    (details?.description ? '<p class="trait-hint-description">' + effect(details.description) + '</p>' : '') +
    (breakdown ? '<ol class="trait-hint-levels" aria-label="Các mốc kích hoạt">' + breakdown + '</ol>' : '') +
    (trait.name === "Beach Pop" ? beachInstrumentLegend() : '') +
    (roster ? '<div class="trait-hint-roster" aria-label="Tướng thuộc tộc hệ">' + roster + '</div>' : '');
}
