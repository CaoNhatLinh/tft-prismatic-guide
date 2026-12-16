"use strict";

// Set 19 system tables. The 19.2 notes list no shop or Collab table changes.
const fitShopSource = "https://tftacademy.com/tools/tables";
const fitCollabSource = "https://tftflow.com/tables/set19/collab";
const fitCollabRulesSource = "https://lolchess.gg/rewards/set19/collab?hl=en";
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

function fitKnownCopies(id) {
  return Math.max(0,Math.trunc(Number(fitCopies(id)) || 0));
}

function fitOpponentCopies(id) {
  return Math.max(0,Math.trunc(Number(fitDraft.contested?.[id]) || 0));
}

function fitGoldToLevel(level) {
  const current = fitDraft.level;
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
  const stock = fitShopBags[cost - 1] ?? null;
  const missing = Math.max(0,need - owned);
  const available = stock === null ? null : Math.max(0,stock - owned - contested);
  return {id,cost,stars,need,owned,contested,stock,missing,available,optional,minLevel:units[id].unlock?.level || 0,
    blocked:available !== null && available < missing, purchase:missing * cost};
}

function fitEconomyTargets(row) {
  const rollGoals = row.rollTargets || [];
  if (row.roll && rollGoals.length) {
    const main = rollGoals.map(({id})=>fitRollTarget(id,3));
    return [...main,...(row.optionalTargets || []).filter(({id})=>!main.some(target=>target.id === id))
      .map(({id})=>fitRollTarget(id,3,true))];
  }
  const main = row.profile.main;
  const tank = row.roster.filter(member=>member.unit !== main && fitRoles(member.unit).tank)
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
  const {id,cost,missing,stock,available,blocked} = target;
  if (blocked || stock === null) return null;
  const observed = new Set([...(fitDraft.units || []),...Object.keys(fitDraft.contested || {}),id]);
  const shopTier = Math.min(cost,5);
  const knownUnlocks = [...observed].filter(unit=>units[unit]?.unlock && Math.min(units[unit].cost,5) === shopTier &&
    (unit === id || fitKnownCopies(unit) > 0)).length;
  const removed = [...observed].filter(unit=>units[unit] && Math.min(units[unit].cost,5) === shopTier &&
    (!units[unit].unlock || unit === id || fitKnownCopies(unit) > 0)).reduce((sum,unit)=>
    sum + Math.min(stock,fitKnownCopies(unit)+fitOpponentCopies(unit)),0);
  const estimatedPool = Math.max(available,(fitBaseShopUnits[shopTier - 1] + knownUnlocks) * stock - removed);
  const tierChance = fitShopRates[level]?.[shopTier - 1] || 0;
  if (!estimatedPool || !tierChance) return null;
  // Bracket depletion as purchases come out of the pool. This is an estimate for
  // one target, using independent slots and the unit unlocks visible to the tool.
  const lastCopies = Math.max(0,available - missing + 1);
  const firstChance = tierChance/100 * available / estimatedPool;
  const lastChance = tierChance/100 * lastCopies / Math.max(1,estimatedPool - missing + 1);
  return {low:fitBinomialTail(rolls * 5,lastChance,missing),high:fitBinomialTail(rolls * 5,firstChance,missing),tierChance};
}

function fitTargetCollabChance(target) {
  if (!fitDraft.collab.includes(target.id) || target.cost > 5 || target.cost >= 4 && target.owned >= 5) return null;
  const stage = Math.min(5,Math.max(2,fitDraft.stage));
  const sameCost = [...new Set(fitDraft.collab)].filter(id=>units[id]?.cost === target.cost &&
    (target.cost <= 3 || fitKnownCopies(id) < 5));
  if (!sameCost.length) return null;
  let packageRate = 0;
  let exactRate = 0;
  for (const [rate,prices] of fitCollabDrops[stage]) {
    const draws = prices.filter(price=>price === target.cost).length;
    if (!draws) continue;
    packageRate += rate;
    exactRate += rate * (1 - Math.pow(1 - 1/sameCost.length,draws));
  }
  return {stage,packageRate,exactRate,sameCost:sameCost.length};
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
  const rollLevel = chase && first ? Math.max(fitDraft.level,first.minLevel,fitStandardRollLevels[first.cost] || 7) : Math.max(fitDraft.level,row.level);
  const xp = fitGoldToLevel(row.level);
  const blocked = Boolean(first?.blocked);
  let score = 0;
  if (chase) {
    score += main.reduce((sum,target,index)=>{
      const weight = index === 0 ? 1 : .55;
      if (!target.missing) return sum + 20*weight;
      if (target.blocked) return sum - 55*weight;
      const progress = target.owned >= 7 ? 22 : target.owned >= 6 ? 13 : target.owned >= 3 ? 6 : 0;
      const contestPenalty = Math.min(10,target.contested * 15 / target.stock);
      const timePenalty = stage >= 4 && target.owned < 3 ? 15 : 0;
      return sum + (progress - contestPenalty - timePenalty)*weight;
    },0);
    if (first && fitDraft.level > (fitStandardRollLevels[first.cost] || 7) && first.owned < 6) score -= 12;
    if (first && lowHealth && first.purchase > spend) score -= 9;
  } else if (first) {
    score -= main.reduce((sum,target)=>sum+(target.blocked?22:target.stock ? target.contested / target.stock * 6 : 0),0);
  }
  const investment = xp.min + pending.reduce((sum,target) => sum + target.purchase,0);
  if (row.level >= 9 && row.level > fitDraft.level && investment > spend) {
    score -= Math.min(17,(investment-spend)*.16);
  }
  if (row.level > fitDraft.level && lowHealth && spend < xp.min + 12) score -= 6 * (row.level - fitDraft.level);
  if (row.level === 10 && fitDraft.level < 10 && spend < xp.min + 15) score -= stage >= 5 ? 22 : 12;

  const group = new Set(fitDraft.collab);
  const collabCount = new Set(row.roster.map(member=>member.unit).filter(id=>group.has(id) || id === "da_sona19")).size;
  const collabActive = row.profile.collab >= 3;
  const missingInspiration = 7 - (Math.max(0,Number(fitDraft.inspirations) || 0) % 7);
  const fastestCombats = collabActive && collabCount ? Math.ceil(missingInspiration / collabCount) : null;
  const rewardTargets = pending.filter(target=>group.has(target.id));
  if (collabActive) {
    score += Math.min(9,rewardTargets.reduce((bonus,target)=>{
      const drop = fitTargetCollabChance(target);
      return bonus + (drop && !target.blocked ? drop.exactRate / (fastestCombats || 3) / 12 : 0);
    },0));
  }
  const collabParts = [];
  if (group.size) {
    collabParts.push(collabActive ? `Bàn bật Collab ${row.profile.collab}. Còn ${missingInspiration} Cảm Hứng tới quà kế. Tối thiểu ${fastestCombats || 1} trận PvP nếu tất cả tướng Collab trên bàn đều kích.` :
      "Có thể dùng Collab ở bàn giữ máu rồi rút khi cần chỗ cho chủ lực, tank hoặc mốc giao tranh.");
    if (rewardTargets.length) collabParts.push(`Nhóm Collab có ${rewardTargets.map(target=>unitLabel(target.id)).join(", ")} trùng mục tiêu. Chỉ tính quà đã nhận vào số bản sao đang có.`);
    if (rewardTargets.some(target=>target.cost >= 4 && target.owned >= 5)) collabParts.push("Tướng 4–5 vàng từ 5 bản sao đã sở hữu bị loại khỏi quà Collab.");
    if (lowHealth && collabActive && fastestCombats > 1) collabParts.push("Nếu đang mất máu nhiều, nâng bàn trước khi chờ quà.");
  }
  const collabAdvice = collabParts.join(" ");

  const reserveText = `Có ${spend} vàng trên mốc giữ ${reserve}.`;
  let action = "level";
  let advice;
  if (blocked) {
    action = "pivot";
    advice = `${unitLabel(first.id)} còn thiếu ${first.missing} bản, quỹ cửa hàng ước còn tối đa ${first.available} theo số bản đã thấy. Giữ đồ trên quân đang mạnh và cân nhắc hướng xoay hoặc đợi quân trở lại quỹ.`;
  } else if (chase && first) {
    const name = unitLabel(first.id);
    const minCost = pending.reduce((sum,target)=>sum + target.purchase,0);
    if (lowHealth && (first.owned < 7 || spend < first.purchase + 4)) {
      action = "stabilize";
      advice = `Máu thấp. Roll vài lượt ở cấp ${fitDraft.level} để lên 2★ cho tank và người cầm đồ. Chỉ tiếp tục ${name} 3★ khi gần đủ bản và bàn đã ổn định.`;
    } else if (fitDraft.level < rollLevel) {
      action = "level";
      advice = `Giữ bản sao ${name} và mua XP tới cấp ${rollLevel} trước khi roll sâu. Khi tới cấp, dành riêng ${minCost} vàng để mua các bản còn thiếu, cộng vàng đổi cửa hàng.`;
    } else if (first.owned >= 7 && spend >= first.purchase + 4) {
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
  } else if (lowHealth && first) {
    action = "stabilize";
    advice = `Ổn định ở cấp ${fitDraft.level}. Ưu tiên ${pending.map(target=>`${unitLabel(target.id)} ${target.stars}★`).join(" và ")} hoặc quân giữ đồ đã lên 2★ trước khi mua cấp.`;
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
  return {score,targets,advice,collabAdvice,rollLevel,reserve,spend,action,xp,collabActive,fastestCombats};
}

function fitEconomyMarkup(row) {
  const economy = row.economy || fitEconomy(row);
  if (!economy.targets.length) return "";
  const percent = value => value > 0 && value < .005 ? "<1%" : `${Math.round(value * 100)}%`;
  const cards = economy.targets.map(target=>{
    const level = target.stars === 3 ? Math.max(fitDraft.level,target.minLevel,fitStandardRollLevels[target.cost] || 7) : economy.rollLevel;
    const xp = fitGoldToLevel(level);
    const rolls = Math.max(0,Math.floor((economy.spend - xp.max - target.purchase)/2));
    const shop = target.missing > 0 && rolls > 0 ? fitTargetShopChance(target,level,rolls) : null;
    const drop = target.missing > 0 ? fitTargetCollabChance(target) : null;
    const stock = target.missing ? [`${target.missing} bản thiếu`, `thấy ${target.contested} bản bên đối thủ`,
      target.stock !== null && `tối đa ${target.available}/${target.stock} còn trong quỹ`].filter(Boolean).join(" · ") : "Đã đủ bản sao";
    const estimate = shop ? (percent(shop.low) === percent(shop.high) ? percent(shop.high) : `${percent(shop.low)}–${percent(shop.high)}`) : "";
    return '<li><b>' + esc(unitLabel(target.id)) + ' ' + target.stars + '★</b>' +
      (target.optional ? ' <small>Thêm nếu ra nhiều</small>' : '') + '<p>' + esc(stock) + '</p>' +
      (target.blocked ? '<p><strong>Quỹ cửa hàng đang thiếu bản để đạt mốc.</strong></p>' : '') +
      (target.missing ? '<p>Tiền mua quân tối thiểu ' + target.purchase + ' vàng. ' + (shop ? 'Với ' + rolls + ' lần đổi ở cấp ' + level +
        ', ước tính ' + esc(estimate) + ' đủ số bản qua cửa hàng, xét riêng quân này.' : 'Chừa tiền đổi cửa hàng sau khi tính tiền mua quân và XP.') + '</p>' : '') +
      (drop?.packageRate ? '<p>Vòng ' + drop.stage + (drop.stage === 5 ? '+' : '') + ', ' + drop.packageRate + '% gói Collab có quân cùng giá. ' +
        (fitDraft.collab.length >= 5 ? 'Nếu nhóm nhập đủ và mỗi lượt chọn đều trong ' + drop.sameCost + ' quân đủ điều kiện cùng giá, ước tính ' +
          esc(percent(drop.exactRate / 100)) + ' mỗi gói có đúng quân này.' : 'Nhập đủ nhóm để ước tính cơ hội rơi đúng quân.') + '</p>' : '') +
      (target.cost >= 4 && target.cost <= 5 && target.owned >= 5 && fitDraft.collab.includes(target.id) && target.missing > 0 ?
        '<p>Đã sở hữu từ 5 bản, quân này bị loại khỏi quà Collab.</p>' : '') + '</li>';
  }).join("");
  return '<details class="fit-current-board fit-economy"><summary>Bản sao, vàng và tỷ lệ tìm quân</summary><ul class="fit-economy-targets">' + cards + '</ul>' +
    '<p>Ước tính cửa hàng tính 5 ô mỗi lần đổi và chỉ dùng lượt đổi mua bằng vàng. Quỹ thực tế còn phụ thuộc các bản chưa trinh sát, quân đã mở khóa và trọng số riêng của tướng mở khóa. ' +
    'Ước tính Collab theo gói ở giai đoạn đã chọn và giả định chọn đều theo giá.</p><p><a href="' + fitShopSource +
    '" target="_blank" rel="noopener">Tỷ lệ và quỹ tướng Mùa 19 ↗</a> · <a href="' + fitCollabSource +
    '" target="_blank" rel="noopener">Quà theo vòng ↗</a> · <a href="' + fitCollabRulesSource +
    '" target="_blank" rel="noopener">Điều kiện quà ↗</a></p></details>';
}
