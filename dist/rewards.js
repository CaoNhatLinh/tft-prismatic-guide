"use strict";

function rewardLookupTrait(table) {
  const id = traitId(table.trait || table.title);
  return id && traits[id]?.levels[0] ? id : "";
}

function rewardLookupIcon(table, trait) {
  const augment = referenceById.get(table.augment);
  if (augment) return optionImage(augment,24);
  if (trait) return compTraitIcon(trait);
  const unit = unitId(table.art);
  return unit ? '<img class="reward-tab-portrait" src="' + esc(unitAvatar(unit)) + '" width="24" height="24" alt="">' : "";
}

function rewardLookupBundle(description, itemRecords) {
  return description.split(" + ").map(part => {
    const name = part.replace(/^\d+ /, "").replace(/ \d★$/, "");
    const unit = unitId(name);
    const record = unit ? null : itemRecords.get(normalize(name));
    const image = unit ? unitAvatar(unit) : record?.image;
    const chunk = image ? '<img src="' + esc(image) + '" width="28" height="' + (unit ? 28 : 20) + '" alt="" loading="lazy">' : "";
    const hint = record && image ? ' tabindex="0"' + sheetHintItemAttributes(record) : '';
    return '<span class="reward-piece"' + hint + '>' + chunk + esc(part) + '</span>';
  }).join('<span class="reward-plus" aria-label=" cùng ">+</span>');
}

function rewardLookupRows(table, query, itemRecords) {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const number = /^[\d., ]+$/.test(query) ? Number(query.replace(/\D/g, "")) : null;
  return table.rows.filter(([threshold, outcomes]) => {
    if (number !== null && typeof threshold === "number") return threshold === number;
    const description = Array.isArray(outcomes) ? outcomes.map(([, reward]) => reward).join(" ") : outcomes;
    const index = normalize(threshold + " " + description);
    return words.every(word => index.includes(word));
  }).map(([threshold, outcomes]) => {
    const label = typeof threshold === "number" ? viCount.format(threshold) : threshold;
    const unit = typeof threshold === "number" && table.unit ? '<small>' + esc(table.unit) + '</small>' : "";
    const options = Array.isArray(outcomes) ? outcomes : [[null, outcomes]];
    return '<article class="reward-milestone"><header class="reward-milestone-head"><h4>' + esc(label) + '</h4>' + unit + '</header>' +
      '<ul class="reward-outcomes">' + options.map(([odds, reward]) => {
        const chance = odds === null ? "" : '<b class="reward-odds">' + viCount.format(odds) + '%</b>';
        return '<li>' + chance + '<span class="reward-bundle">' + rewardLookupBundle(reward, itemRecords) + '</span></li>';
      }).join("") + '</ul></article>';
  });
}

function renderRewards(sub = "true-damage") {
  const mode = Object.hasOwn(TFT_REWARD_TABLES, sub) ? sub : "true-damage";
  const table = TFT_REWARD_TABLES[mode];
  const trait = rewardLookupTrait(table);
  const title = trait ? traitBadge({id:trait}) : esc(table.title);
  const tabs = Object.entries(TFT_REWARD_TABLES).map(([key, data]) => {
    const tabTrait = rewardLookupTrait(data);
    return '<a href="#tra-cuu/phan-thuong/' + esc(key) + '"' + (key === mode ? ' aria-current="page"' : "") +
      (tabTrait ? traitHintAttributes(tabTrait) : "") + '>' +
      rewardLookupIcon(data,tabTrait) + '<span>' + esc(data.title) + '</span></a>';
  }).join("");
  const links = [
    [TFT_REWARD_SOURCE + (table.source || mode), "TFT Flow"],
    [TFT_REWARD_LOCALIZATION, "Little Buddy Bot"]
  ];
  if (["true-damage", "hyperpop", "8-bit", "twisted-fate", "illbeats"].includes(mode)) {
    links.push(["https://lolchess.gg/rewards/set19/" + mode + "?hl=vi", "LoLCHESS"]);
  }
  if (mode === "hyperpop") links.push(["https://www.tftnumbers.com/wiki/traits/hyperpop/rewards", "TFTnumbers"]);
  if (mode === "trait-ladder") links.push(["https://www.tftclimb.com/en/cheatsheet/tft-trait-ladder", "TFTClimb"]);
  if (table.patch || mode === "trait-ladder") links.push([TFT_REWARD_RIOT, "Bản cân bằng Riot"]);
  const sources = links.map(([href, title]) => '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(title) + ' ↗</a>').join("");
  getView().innerHTML = '<section class="subview utility-route rewards-view" data-reward-mode="' + esc(mode) + '">' +
    seasonHeading("Quà tộc hệ", "Mốc nhận quà, gói thưởng và tỉ lệ của Mùa 19", unitId(table.art)) +
    '<nav class="reward-lookup-tabs" aria-label="Bảng quà theo tộc hệ">' + tabs + '</nav>' +
    '<section class="reward-lookup-main" aria-labelledby="reward-lookup-title">' +
    '<header class="reward-lookup-heading"><div><h3 id="reward-lookup-title">' + title + '</h3><p>' + esc(table.headline) + '</p></div>' +
    '<p class="reward-version">Bảng gốc 19.1–19.1b' + (table.patch ? ' · Có đối chiếu 19.1c' : '') + '</p></header>' +
    '<div class="reward-mechanics">' + table.mechanics.map(([heading, body]) => '<p><strong>' + esc(heading) + '</strong>' +
      '<span>' + esc(body) + '</span></p>').join("") + '</div>' +
    '<div class="reward-lookup-controls"><label class="search-field reward-search">' +
    '<span class="search-icon" aria-hidden="true">⌕</span><input type="search" placeholder="Tìm mốc hoặc tên phần thưởng" aria-label="Tìm mốc hoặc tên phần thưởng"></label>' +
    '<span class="reward-result-count" role="status"></span></div><div class="reward-milestones"></div>' +
    '<footer class="reward-sources"><span>Nguồn đối chiếu</span>' + sources +
    (mode === "trait-ladder" ? '<a class="text-link" href="#ghep-doi/rank">Ghép đội theo mốc lõi ↗</a>' : "") +
    '</footer></section></section>';

  const view = $(".rewards-view", getView());
  const search = $(".reward-search input", view);
  const results = $(".reward-milestones", view);
  const resultCount = $(".reward-result-count", view);
  const itemRecords = new Map([...referenceByItemName.values()].flatMap(record =>
    [record.name,record.vi].filter(Boolean).map(name => [normalize(name),record])));
  const update = () => {
    const cards = rewardLookupRows(table, search.value, itemRecords);
    resultCount.textContent = cards.length + " / " + table.rows.length + " mốc";
    results.innerHTML = cards.join("") || '<p class="reward-empty">Không tìm thấy mốc hoặc phần thưởng phù hợp.</p>';
  };
  search.addEventListener("input", update);
  update();
}
