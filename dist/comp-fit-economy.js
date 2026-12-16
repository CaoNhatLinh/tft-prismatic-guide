"use strict";

// Set 19 system tables. The 19.2 notes list no shop or Collab table changes.
const fitShopSource = "https://tftacademy.com/tools/tables";
const fitCollabSource = "https://tftflow.com/tables/set19/collab";
const fitCollabRulesSource = "https://lolchess.gg/rewards/set19/collab?hl=en";
const fitUnlockRulesSource = "https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/";
const fitShopBags = [30,25,18,10,9];
const fitBaseShopUnits = [14,13,14,13,8];
const fitShopRates = {
  4:[55,30,15,0,0], 5:[45,33,20,2,0], 6:[30,40,25,5,0],
  7:[16,30,43,10,1], 8:[15,20,32,30,3], 9:[10,17,25,33,15], 10:[5,10,20,40,25]
};
const fitLevelXp = {4:10,5:20,6:40,7:76,8:136,9:204,10:272};
const fitStandardRollLevels = {1:5,2:6,3:7,4:8,5:9,7:10};
// Each entry is [percentage, prices drawn]. Keep in sync with rewards-data.js.
const fitCollabDrops = {
  2:[[18,[1]],[40,[1,1]],[32,[2]],[10,[3]]],
  3:[[18,[1,1]],[26,[2]],[30,[1,2]],[25,[3]],[1,[4]]],
  4:[[49,[1,2]],[35,[3]],[10,[2,2]],[1,[1,3]],[4,[4]],[1,[5]]],
  5:[[29,[2,2]],[39,[1,3]],[28,[4]],[1,[2,3]],[1,[1,4]],[2,[5]]]
};
const fitCollabMatchCache = new Map();

function fitKnownCopies(id) {
  return Math.max(0,Math.trunc(Number(fitCopies(id)) || 0));
}

function fitOpponentCopies(id) {
  return Math.max(0,Math.trunc(Number(fitDraft.contested?.[id]) || 0));
}

function fitMatchingCollabGroups(ids = fitDraft.collab) {
  const key = ids.join("|");
  let matches = fitCollabMatchCache.get(key);
  if (!matches) {
    matches = window.TFT_COLLAB_POOL.groups.filter(group => ids.every(id => group.includes(id)));
    if (fitCollabMatchCache.size >= 256) fitCollabMatchCache.clear();
    fitCollabMatchCache.set(key,matches);
  }
  return matches;
}

function fitCollabGroupStatus(ids = fitDraft.collab) {
  if (!ids.length) return "empty";
  if (ids.length > 6 || new Set(ids).size !== ids.length) return "invalid";
  const matches = fitMatchingCollabGroups(ids);
  if (matches.some(group => group.length === ids.length)) return "complete";
  return matches.length ? "partial" : "invalid";
}

function fitUsableCollab(ids = fitDraft.collab) {
  return fitCollabGroupStatus(ids) === "invalid" ? [] : ids;
}

function fitUnlockStatus(id) {
  if (!units[id].unlock) return "base";
  if (fitKnownCopies(id)) return "owned";
  if (fitDraft.justUnlocked?.includes(id)) return "new";
  return fitDraft.unlocks?.includes(id) ? "unlocked" : "unconfirmed";
}

function fitGoldToLevel(level) {
  const current = Math.max(4,Math.min(10,Math.trunc(Number(fitDraft.level) || 6)));
  level = Math.max(4,Math.min(10,Math.trunc(Number(level) || current)));
  if (level <= current) return {min:0,max:0};
  const xp = fitLevelXp[level] - fitLevelXp[current];
  const nextStep = fitLevelXp[current + 1] - fitLevelXp[current];
  const xpInput = fitDraft.xp;
  const recorded = xpInput !== null && xpInput !== undefined && xpInput !== "" && Number.isFinite(Number(xpInput));
  const buy = remaining => Math.ceil(Math.max(0,remaining) / 4) * 4;
  if (recorded) {
    const spent = buy(xp - Math.min(nextStep - 1,Math.max(0,Number(xpInput))));
    return {min:spent,max:spent};
  }
  return {min:buy(xp - nextStep + 1),max:buy(xp)};
}

function fitRollTarget(id,stars,optional = false) {
  const cost = units[id].cost;
  const need = stars === 3 ? 9 : 3;
  const owned = fitKnownCopies(id);
  const contested = fitOpponentCopies(id);
  const stock = fitShopBags[Math.min(cost,5) - 1] ?? null;
  const missing = Math.max(0,need - owned);
  const available = stock === null ? null : Math.max(0,stock - owned - contested);
  return {id,cost,stars,need,owned,contested,stock,missing,available,optional,
    unlock:fitUnlockStatus(id),minLevel:units[id].unlock?.level || 0,
    blocked:available !== null && available < missing, purchase:missing * cost};
}

function fitCanChaseThree(id) {
  if (fitKnownCopies(id) >= 9) return true;
  if (units[id].cost > 3) return false;
  const target = fitRollTarget(id,3);
  if (target.blocked || target.unlock === "unconfirmed") return false;
  const preferred = Math.max(target.minLevel,fitStandardRollLevels[target.cost]);
  const minimum = Math.min(8,6 + Math.max(0,fitDraft.level - preferred));
  return target.owned >= minimum;
}

function fitEconomyTargets(row) {
  const rollGoals = row.rollTargets || [];
  if (row.roll && rollGoals.length) {
    const main = rollGoals.map(({id})=>fitRollTarget(id,3));
    return [...main,...(row.optionalTargets || []).filter(({id})=>!main.some(target=>target.id === id))
      .map(({id})=>fitRollTarget(id,3,true))];
  }
  const main = row.profile.main;
  const modeledTanks = new Set(row.profile.units.filter(member => member.tank).map(member => member.id));
  const tank = row.roster.filter(member=>member.unit !== main && modeledTanks.has(member.unit))
    .sort((a,b)=>b.items.length - a.items.length || fitKnownCopies(b.unit) - fitKnownCopies(a.unit))[0]?.unit;
  return [main,tank].filter(id=>units[id]).map(id=>fitRollTarget(id,2));
}

function fitBinomialTail(slots,chance,needed) {
  if (needed <= 0) return 1;
  if (slots < needed || chance <= 0) return 0;
  if (chance >= 1) return 1;
  let term = Math.pow(1 - chance,slots);
  let below = term;
  for (let count=1; count<needed; count++) {
    term *= (slots - count + 1) * chance / (count * (1 - chance));
    below += term;
  }
  return Math.max(0,Math.min(1,1 - below));
}

function fitTargetShopChance(target,level,rolls) {
  const {id,cost,missing,stock,available,blocked,unlock,owned,minLevel} = target;
  if (!rolls || !missing || blocked || !stock || level < minLevel || unlock === "unconfirmed") return null;
  const guaranteed = unlock === "new" ? 1 : 0;
  if (guaranteed === missing) return {low:1,high:1,guaranteed};
  // Legendary variants lack individual rates. An unlocked champion ignored in
  // the shop, or a rare unlock above three copies, has unknown appearance weight.
  if (cost > 5 || unlock === "unlocked" || (cost >= 4 && unlock !== "base" && owned+missing > 3)) return null;
  const observed = new Set([...fitDraft.units,...Object.keys(fitDraft.contested || {}),
    ...(fitDraft.unlocks || []),...(fitDraft.justUnlocked || []),id]);
  const shopTier = Math.min(cost,5);
  const visibleTier = [...observed].filter(unit => units[unit] && Math.min(units[unit].cost,5) === shopTier &&
    fitUnlockStatus(unit) !== "unconfirmed");
  const knownUnlocks = visibleTier.filter(unit=>units[unit].unlock).length;
  const removed = visibleTier.reduce((sum,unit)=>
    sum + Math.min(stock,fitKnownCopies(unit)+fitOpponentCopies(unit)),0);
  const estimatedPool = Math.max(available,(fitBaseShopUnits[shopTier - 1] + knownUnlocks) * stock - removed);
  const tierChance = fitShopRates[level]?.[shopTier - 1] || 0;
  if (!estimatedPool || !tierChance) return null;
  // Bracket depletion as purchases come out of the pool. This is an estimate for
  // one target, using independent slots and the unit unlocks visible to the tool.
  const slots = rolls*5 - guaranteed;
  const extraCopies = missing - guaranteed;
  const lastCopies = Math.max(0,available - missing + 1);
  const firstChance = tierChance/100 * available / estimatedPool;
  const lastChance = tierChance/100 * lastCopies / Math.max(1,estimatedPool - missing + 1);
  return {low:fitBinomialTail(slots,lastChance,extraCopies),high:fitBinomialTail(slots,firstChance,extraCopies),guaranteed};
}

function fitTargetCollabChance(target,group) {
  if (!group.has(target.id) || target.cost > 5 || target.cost >= 4 && target.owned >= 5) return null;
  const stage = Math.min(5,Math.max(2,fitDraft.stage));
  const sameCost = [...group].filter(id=>units[id]?.cost === target.cost &&
    (target.cost <= 3 || fitKnownCopies(id) < 5));
  const packageRate = fitCollabDrops[stage].reduce((sum,[rate,prices]) => sum + (prices.includes(target.cost) ? rate : 0),0);
  return {stage,packageRate,sameCost:sameCost.length};
}

function fitTargetBudget(target,level,spend,otherPurchases = 0) {
  const xp = fitGoldToLevel(level);
  const required = xp.max + target.purchase + otherPurchases;
  const rolls = Math.max(0,Math.floor((spend - required)/2));
  return {required,rolls,shop:fitTargetShopChance(target,level,rolls)};
}

function fitEconomy(row) {
  const targets = fitEconomyTargets(row);
  const main = targets.filter(target=>!target.optional);
  const pending = main.filter(target=>target.missing);
  const chase = Boolean(row.roll && main.some(target=>target.stars === 3));
  const reserve = Math.max(0,Number(fitDraft.reserve ?? 20));
  const spend = Math.max(0,fitDraft.gold - reserve);
  const lowHealth = fitDraft.hp <= 35;
  const stage = fitDraft.stage;
  const first = pending[0];
  const rollLevel = row.roll && first ?
    Math.max(fitDraft.level,first.minLevel,!chase && lowHealth ? fitDraft.level : fitStandardRollLevels[first.cost] || 7) :
    Math.max(fitDraft.level,row.level);
  const xp = fitGoldToLevel(row.level);
  const purchaseTotal = pending.reduce((sum,target) => sum + target.purchase,0);
  const blocked = pending.find(target=>target.blocked);
  const unconfirmed = pending.find(target=>target.unlock === "unconfirmed");
  const budgetFor = target => fitTargetBudget(target,rollLevel,spend,purchaseTotal-target.purchase);
  const budget = first ? budgetFor(first) : null;
  let score = 0;
  if (chase) {
    score += main.reduce((sum,target,index)=>{
      const weight = index === 0 ? 1 : .55;
      if (!target.missing) return sum + 20*weight;
      if (target.blocked) return sum - 55*weight;
      const targetBudget = index === 0 ? budget : budgetFor(target);
      const probability = targetBudget.shop ? (targetBudget.shop.low + targetBudget.shop.high)/2 : 0;
      const affordability = Math.min(20,Math.max(0,targetBudget.required + 2 - spend)*.6);
      const progress = target.owned >= 7 ? 22 : target.owned >= 6 ? 13 : target.owned >= 3 ? 6 : 0;
      const contestPenalty = Math.min(10,target.contested * 15 / target.stock);
      const timePenalty = stage >= 4 && target.owned < 3 ? 15 : 0;
      const unlockPenalty = target.unlock === "unconfirmed" ? 13 : 0;
      return sum + (progress + probability*18 - affordability - contestPenalty - timePenalty - unlockPenalty)*weight;
    },0);
    if (first && fitDraft.level > (fitStandardRollLevels[first.cost] || 7) && first.owned < 6) score -= 12;
  } else if (first) {
    score -= pending.reduce((sum,target)=>sum + (target.blocked ? 22 : target.contested / target.stock * 6) +
      (target.unlock === "unconfirmed" ? 10 : 0),0);
  }
  const investment = xp.min + purchaseTotal;
  if (row.level > fitDraft.level && investment > spend) {
    score -= Math.min(30,(investment-spend)*.23 + (row.level-fitDraft.level)*2);
  }
  if (row.level > fitDraft.level && lowHealth && spend < xp.min + 12) score -= 6 * (row.level - fitDraft.level);
  if (row.level === 10 && fitDraft.level < 10 && spend < xp.min + 15) score -= stage >= 5 ? 22 : 12;

  const groupStatus = fitCollabGroupStatus();
  const group = new Set(fitUsableCollab());
  const collabCount = new Set(row.roster.map(member=>member.unit).filter(id=>group.has(id) || id === "da_sona19")).size;
  const collabActive = row.profile.collab >= 3 && collabCount >= 3;
  const missingInspiration = 7 - (Math.max(0,Number(fitDraft.inspirations) || 0) % 7);
  const fastestCombats = collabActive && collabCount ? Math.ceil(missingInspiration / collabCount) : null;
  const rewardTargets = pending.filter(target=>group.has(target.id));
  const collabRewards = collabActive && groupStatus === "complete";
  if (collabRewards) {
    score += Math.min(9,rewardTargets.reduce((bonus,target)=>{
      const drop = fitTargetCollabChance(target,group);
      return bonus + (drop && !target.blocked ? drop.packageRate / drop.sameCost / fastestCombats / 12 : 0);
    },0));
  }
  const collabParts = [];
  if (group.size) {
    collabParts.push(collabActive ? `Bàn bật Collab ${row.profile.collab}. Còn ${missingInspiration} Cảm Hứng tới quà kế. Tối thiểu ${fastestCombats || 1} trận PvP nếu tất cả tướng Collab trên bàn đều kích.` :
      "Có thể dùng Collab ở bàn giữ máu rồi rút khi cần chỗ cho chủ lực, tank hoặc mốc giao tranh.");
    if (collabActive && !collabRewards) collabParts.push("Chọn đủ nhóm Collab để tra quà theo giai đoạn.");
    if (collabActive && rewardTargets.length) collabParts.push(`Nhóm Collab có ${rewardTargets.map(target=>unitLabel(target.id)).join(", ")}. Chỉ cộng số bản đã nhận vào tiến độ lên sao.`);
    if (lowHealth && collabActive && fastestCombats > 1) collabParts.push("Nếu đang mất máu nhiều, nâng bàn trước khi chờ quà.");
  }
  const collabAdvice = collabParts.join(" ");

  const reserveText = spend ? `Có thể tiêu ${spend} vàng và vẫn giữ ${reserve} vàng.` :
    `Chưa có vàng dư trên mốc giữ ${reserve}.`;
  let action = "level";
  let advice;
  if (blocked) {
    action = "pivot";
    advice = `${unitLabel(blocked.id)} còn thiếu ${blocked.missing} bản, quỹ cửa hàng ước còn tối đa ${blocked.available}. Giữ đồ trên quân đang mạnh, cân nhắc xoay bài hoặc đợi đối thủ bán quân.`;
  } else if (unconfirmed) {
    action = "unlock";
    advice = `Cần mở khóa ${unitLabel(unconfirmed.id)} trước khi roll tìm quân này. Dùng người cầm đồ tạm để giữ máu trong lúc làm điều kiện mở.`;
  } else if (chase && first) {
    const name = unitLabel(first.id);
    if (lowHealth && (first.owned < 7 || budget.rolls < 2)) {
      action = "stabilize";
      advice = spend >= 2 ?
        `Máu thấp. Ưu tiên nâng tank và người cầm đồ ở cấp ${fitDraft.level}. Chỉ đuổi ${name} 3★ khi gần đủ bản và bàn đã ổn định. ${reserveText}` :
        `Máu thấp và đã chạm mốc vàng muốn giữ. Dùng quân đã nâng sao hoặc xoay sang bài ít tốn vàng hơn.`;
    } else if (!budget.rolls) {
      action = "save";
      advice = `${reserveText} Tích thêm vàng. Để tìm ${name} 3★ ở cấp ${rollLevel}, cần để dành khoảng ${budget.required} vàng cho XP và mua quân, cộng tiền đổi cửa hàng.`;
    } else if (fitDraft.level < rollLevel) {
      action = "level";
      advice = `Giữ các bản ${name}. Lên cấp ${rollLevel} trước khi roll sâu và dành ${purchaseTotal} vàng để mua các bản còn thiếu.`;
    } else if (first.owned >= 7 && budget.rolls >= 2) {
      action = "roll";
      advice = `Ưu tiên roll cấp ${rollLevel} cho ${name} 3★ còn thiếu ${first.missing} bản. ${reserveText} Dừng khi đủ mốc hoặc chạm số vàng muốn giữ.`;
    } else {
      action = "slow-roll";
      advice = `Giữ cấp ${rollLevel} để tìm ${name} 3★ còn thiếu ${first.missing} bản. ${reserveText} Tiêu phần dư sau khi giữ đủ tiền mua quân, tăng nhịp roll nếu máu giảm nhanh.`;
    }
    const follow = pending.slice(1).map(target=>{
      const level = Math.max(rollLevel,target.minLevel,fitStandardRollLevels[target.cost] || 7);
      return `${unitLabel(target.id)} ${target.stars}★${target.blocked ? " (quỹ thiếu)" : ` ở cấp ${level}`}`;
    });
    if (follow.length) advice += ` Mục tiêu tiếp theo gồm ${follow.join(", ")}.`;
  } else if (row.roll && !chase && first) {
    const upgrades = pending.map(target => unitLabel(target.id) + " 2★").join(" và ");
    const next = fitDraft.level < rollLevel ? `Lên cấp ${rollLevel} rồi` : `Ở cấp ${rollLevel},`;
    action = fitDraft.level < rollLevel ? "level" : "stabilize";
    advice = `${next} ưu tiên ${upgrades} để giữ máu. Chỉ theo 3★ khi đã có nhiều bản sao. ${reserveText}`;
  } else if (row.roll && !chase) {
    action = "save";
    advice = "Đã có chủ lực và chống chịu 2★. Giữ vàng, chỉ theo 3★ nếu ra thêm nhiều bản. Có thể lên cấp để thêm quân nếu chủ lực bị tranh.";
  } else if (lowHealth && first) {
    action = "stabilize";
    advice = `Ổn định ở cấp ${fitDraft.level}. Dùng quân giữ đồ đã lên 2★ trước khi có ${pending.map(target=>unitLabel(target.id)+" "+target.stars+"★").join(" và ")}. ${reserveText}`;
  } else if (row.level > fitDraft.level) {
    const levelCost = xp.min === xp.max ? `${xp.max}` : `${xp.min}–${xp.max}`;
    advice = `${chase ? "Đã hoàn tất mục tiêu 3★. " : ""}Nhắm cấp ${row.level}. Từ cấp ${fitDraft.level} cần khoảng ${levelCost} vàng XP nếu mua ngay, tùy thanh XP hiện tại. ${reserveText} Tích thêm vàng nếu mua cấp xong chưa đủ nâng bàn.`;
  } else if (first) {
    action = "stabilize";
    advice = `Giữ cấp ${fitDraft.level} và tìm ${pending.map(target=>`${unitLabel(target.id)} ${target.stars}★`).join(" và ")}. ${reserveText}`;
  } else {
    action = "complete";
    advice = "Đã đủ mốc sao ưu tiên. Giữ vàng và bổ sung hệ, khống chế hoặc chống chịu khi lên cấp.";
  }
  return {score,targets,advice,collabAdvice,rollLevel,reserve,spend,action,xp,collabActive,collabRewards,fastestCombats};
}

function fitEconomyMarkup(row) {
  const economy = row.economy || fitEconomy(row);
  if (!economy.targets.length) return "";
  const percent = value => value > 0 && value < .005 ? "<1%" : `${Math.round(value * 100)}%`;
  const group = new Set(fitUsableCollab());
  const pendingPurchase = economy.targets.filter(target=>!target.optional).reduce((sum,target)=>sum+target.purchase,0);
  const cards = economy.targets.map(target=>{
    const level = target.stars === 3 ? Math.max(fitDraft.level,target.minLevel,fitStandardRollLevels[target.cost] || 7) : economy.rollLevel;
    const {rolls,shop} = fitTargetBudget(target,level,economy.spend,pendingPurchase-(target.optional ? 0 : target.purchase));
    const drop = target.missing && economy.collabRewards && !target.blocked ? fitTargetCollabChance(target,group) : null;
    const stock = target.missing ? [`${target.missing} bản thiếu`, `thấy ${target.contested} bản bên đối thủ`,
      target.stock !== null && `tối đa ${target.available}/${target.stock} còn trong quỹ`].filter(Boolean).join(" · ") : "Đã đủ bản sao";
    const estimate = shop ? (percent(shop.low) === percent(shop.high) ? percent(shop.high) : `${percent(shop.low)}–${percent(shop.high)}`) : "";
    const rollNote = target.blocked ? "" :
      target.unlock === "unconfirmed" ? "Sau khi xác nhận đã mở khóa, công cụ mới tính lượt đổi phù hợp." :
      shop ? `Với ${rolls} lượt đổi ở cấp ${level}, cơ hội đủ bản qua cửa hàng khoảng ${estimate}, tính riêng quân này.` :
      !rolls ? "Chưa dư vàng để đổi cửa hàng sau khi dành tiền mua quân và XP." :
      "Chưa đủ dữ liệu về tỷ lệ xuất hiện riêng của quân này.";
    const unlockNote = target.unlock === "new" && !target.blocked ? "Vừa mở khóa. Cửa hàng kế tiếp có một bản nếu trong quỹ còn quân." : "";
    return '<li><b>' + esc(unitLabel(target.id)) + ' ' + target.stars + '★</b>' +
      (target.optional ? ' <small>Thêm nếu ra nhiều</small>' : '') + '<p>' + esc(stock) + '</p>' +
      (target.blocked ? '<p><strong>Quỹ cửa hàng đang thiếu bản để đạt mốc.</strong></p>' : '') +
      (target.missing ? '<p>Tiền mua các bản còn thiếu là ' + target.purchase + ' vàng. ' + esc(rollNote) + '</p>' : '') +
      (target.missing && unlockNote ? '<p>' + esc(unlockNote) + '</p>' : '') +
      (drop?.packageRate ? '<p>Giai đoạn ' + drop.stage + (drop.stage === 5 ? '+' : '') + ', ' + drop.packageRate +
        '% gói Collab có tướng ' + target.cost + ' vàng. Nhóm đã chọn có ' + drop.sameCost + ' tướng phù hợp mốc giá này.</p>' : '') +
      (economy.collabActive && target.cost >= 4 && target.cost <= 5 && target.owned >= 5 && group.has(target.id) && target.missing > 0 ?
        '<p>Đã sở hữu từ 5 bản, quân này bị loại khỏi quà Collab.</p>' : '') + '</li>';
  }).join("");
  return '<details class="fit-current-board fit-economy"><summary>Bản sao, vàng và tỷ lệ tìm quân</summary><ul class="fit-economy-targets">' + cards + '</ul>' +
    '<p>Tỷ lệ cửa hàng ước tính theo 5 ô mỗi lượt đổi bằng vàng. Kết quả có thể thay đổi theo số bản đối thủ cầm và tướng đã mở khóa. ' +
    'Bảng quà Collab cho biết tỷ lệ theo giá tướng ở giai đoạn đã chọn.</p><p><a href="' + fitShopSource +
    '" target="_blank" rel="noopener">Tỷ lệ và quỹ tướng Mùa 19 ↗</a> · <a href="' + fitCollabSource +
    '" target="_blank" rel="noopener">Quà theo vòng ↗</a> · <a href="' + fitCollabRulesSource +
    '" target="_blank" rel="noopener">Điều kiện quà ↗</a> · <a href="' + fitUnlockRulesSource +
    '" target="_blank" rel="noopener">Luật mở tướng ↗</a></p></details>';
}
