"use strict";

function fitRerollPlan(comp,roster,main) {
  if (!/reroll/.test(comp.pace)) return {required:[],optional:[],omitted:[]};
  const present = new Set(roster.filter(member => !member.copy).map(member => member.unit));
  const goals = compStars(comp).filter(({id,star}) => star === 3 && units[id]?.cost <= 3);
  // The Gragas version needs a three-star frontline as well as the two carries.
  const qiyanaEvelynn = comp.id === "academy-samira-qiyana";
  const capUpgrade = id => qiyanaEvelynn && id === "da_evelynn19";
  const primary = goals.filter(goal => !capUpgrade(goal.id) && (goal.priority === "main" ||
    qiyanaEvelynn && goal.id === "da_gragas19" && present.has(goal.id)));
  if (!primary.length) {
    const choices = comp.carries.filter(id => present.has(id) && units[id]?.cost <= 3 && !fitRoles(id).tank);
    const lead = choices.sort((a,b) => fitKnownCopies(b)-fitKnownCopies(a))[0] || main;
    if (units[lead]?.cost <= 3) primary.push({id:lead,star:3});
  }
  if (qiyanaEvelynn) {
    primary.sort((a,b) => units[a.id].cost-units[b.id].cost);
  }
  const required = primary.filter(goal => present.has(goal.id)).map(goal => fitRollTarget(goal.id,3));
  const optional = goals.filter(goal => present.has(goal.id) && !primary.some(target => target.id === goal.id))
    .map(goal => ({...fitRollTarget(goal.id,3,true),capUpgrade:capUpgrade(goal.id)}));
  const omitted = primary.filter(goal => !present.has(goal.id)).map(goal => goal.id);
  return {required,optional,omitted};
}

function fitRerollDestination(row) {
  const {required,optional} = row.rerollPlan;
  const targets = new Set([...required,...optional.filter(target => target.capUpgrade)].map(target => target.id));
  return row.roster.map(member => targets.has(member.unit) && !member.copy ?
    {...member,star:Math.max(3,member.star || 1)} : member);
}

function fitRerollDecision(row,spend) {
  const {required,omitted} = row.rerollPlan;
  const pending = required.filter(target => target.missing);
  const purchase = pending.reduce((sum,target) => sum + target.purchase,0);
  const {urgent} = fitPracticalPressure();
  const checks = pending.map(target => {
    const level = Math.max(fitDraft.level,target.minLevel,fitStandardRollLevels[target.cost] || 7);
    const near = fitCanChaseThree(target.id);
    const budget = fitTargetBudget(target,level,spend,purchase-target.purchase,near);
    const ready = near && budget.rolls >= 2 &&
      (!budget.shop || budget.shop.high >= .05);
    return {target,level,budget,ready};
  });
  checks.sort((a,b) => a.level-b.level);
  const blocked = pending.find(target => target.blocked);
  const locked = pending.find(target => target.unlock === "unconfirmed");
  const rollLevels = new Set(checks.map(check => check.level));
  const maxLevel = Math.max(fitDraft.level,...rollLevels);
  const enoughRolls = spend >= fitGoldToLevel(maxLevel).max + purchase + rollLevels.size*4;
  const settled = fitKnownCopies(row.profile.main) >= 3 && fitKnownCopies(row.profile.tankId) >= 3;
  const canSpendUnderPressure = !urgent || (settled && checks.every(({target,level}) =>
    target.owned >= 7 && level === fitDraft.level));
  const chase = checks.length > 0 && !omitted.length && enoughRolls && canSpendUnderPressure &&
    checks.every(check => check.ready);
  const local = !chase && !omitted.length && checks.find(({target,level}) => {
    if (level !== fitDraft.level || target.missing > 2 || !fitCanChaseThree(target.id)) return false;
    const budget = fitTargetBudget(target,level,spend);
    return budget.rolls >= 2 && (!budget.shop || budget.shop.high >= .15) &&
      (!urgent || target.missing === 1);
  });
  return {pending,omitted,purchase,checks,blocked,locked,chase,local,settled};
}

function fitRerollEconomyScore(row,plan) {
  const completed = row.rerollPlan.required.length - plan.pending.length;
  if (completed && !plan.pending.length && !plan.omitted.length) return 24;
  if (plan.blocked || plan.locked) return 0;
  if (plan.chase) {
    const progress = Math.min(...plan.checks.map(({target}) => target.owned));
    const estimated = plan.checks.map(({budget}) => budget.shop)
      .filter(Boolean).map(odds => (odds.low+odds.high)/2);
    const likelihood = estimated.length ? Math.min(...estimated) : 0;
    return 11 + (progress-6)*4 + likelihood*12 + Math.min(6,completed*3);
  }
  return (plan.local ? 7 : 0) + Math.min(6,completed*3);
}

function fitRerollAdvice(row,plan,reserveText) {
  const {pending,omitted,blocked,locked,chase,local} = plan;
  const targetNames = fitRerollTargetText(row.rerollPlan.required);
  const {urgent} = fitPracticalPressure();
  if (blocked) {
    return {action:"pivot",advice:`${unitLabel(blocked.id)} còn thiếu ${blocked.missing} bản, quỹ cửa hàng còn tối đa ${blocked.available}. Ưu tiên bàn giữ máu và giữ đồ trên quân đang mạnh.`};
  }
  if (locked) {
    return {action:"unlock",advice:`Mở ${unitLabel(locked.id)} trước khi roll tìm quân này. Bàn hoàn chỉnh cần ${targetNames}. Dùng quân cầm đồ tạm để giữ máu trong lúc mở.`};
  }
  if (omitted.length) {
    const targets = [...row.rerollPlan.required.map(({id}) => id),...omitted].map(unitLabel);
    return {action:"stabilize",advice:`Dùng bàn này để giữ máu. Khi đủ bản sao, hoàn thiện bài với ${targets.map(name => name + " 3★").join(", ")}.`};
  }
  if (!pending.length) {
    const levelUp = row.level > fitDraft.level;
    return {action:levelUp ? "level" : "complete",advice:`Đã đủ ${targetNames}. ${levelUp ?
      "Giữ vàng để lên cấp " + row.level + " và hoàn thiện bàn." :
      "Giữ vàng rồi bổ sung tộc hệ hoặc chống chịu khi lên cấp."}`};
  }
  if (chase) {
    const {target,level} = plan.checks[0];
    const name = unitLabel(target.id);
    const later = plan.checks.slice(1).map(({target,level}) => `${unitLabel(target.id)} 3★ ở cấp ${level}`);
    const next = later.length ? ` Mục tiêu tiếp theo gồm ${later.join(", ")}.` : "";
    if (level > fitDraft.level) {
      return {action:"level",advice:`Giữ bản sao ${name}, lên cấp ${level} rồi roll. Dành ${plan.purchase} vàng để mua các bản còn thiếu.${next}`};
    }
    const roll = urgent || pending.every(target => target.owned >= 7);
    const instruction = roll ? "Có thể roll" : "Giữ cấp và roll phần vàng dư";
    return {action:roll ? "roll" : "slow-roll",advice:`${instruction} ở cấp ${level} tìm ${name} 3★ còn thiếu ${target.missing} bản. ${reserveText}${next}`};
  }
  const remaining = pending.map(target => `${unitLabel(target.id)} ${target.owned}/9`).join(", ");
  if (local) {
    const {target} = local;
    return {action:"stabilize",advice:`Có thể roll ít ở cấp ${fitDraft.level} để tìm ${target.missing} bản ${unitLabel(target.id)} và nâng sức mạnh ngay. Tiến độ ${remaining}. Giữ vàng sau khi nâng được quân này. Chỉ chốt bài khi có ${targetNames}.`};
  }
  const upgrades = fitEconomyUpgradeTargets(row).filter(target => target.missing && !target.blocked &&
    target.unlock !== "unconfirmed" && target.minLevel <= fitDraft.level &&
    fitShopRates[fitDraft.level]?.[Math.min(5,target.cost)-1] > 0);
  const nameUpgrades = upgrades.map(target => unitLabel(target.id) + " 2★").join(" và ");
  const nearTerm = nameUpgrades ? `Ở cấp ${fitDraft.level}, ưu tiên ${nameUpgrades} để giữ máu.` :
    "Dùng tướng đã nâng sao để giữ máu.";
  const next = urgent ? " Nếu vẫn mất máu nhanh, chuyển sang bài tận dụng quân và đồ đang có." : "";
  return {action:"stabilize",advice:`${nearTerm} ${reserveText} Chỉ chốt bài khi có ${targetNames}. Tiến độ ${remaining}.${next}`};
}

function fitRerollEffort(row,practical) {
  const {required,omitted} = row.rerollPlan;
  const {urgent,weight,spendable} = fitPracticalPressure();
  const purchase = required.reduce((sum,target) => sum + target.purchase,0);
  const established = urgent && practical.feasible && row.level === fitDraft.level &&
    fitKnownCopies(row.profile.main) >= 3 && fitKnownCopies(row.profile.tankId) >= 3;
  const hardCost = omitted.length * (urgent ? 18 : 11) +
    required.filter(target => target.blocked).length * 26 * (1+weight);
  const approachCost = required.reduce((penalty,target,index) => {
    if (!target.missing || target.blocked) return penalty;
    const preferred = fitStandardRollLevels[target.cost] || 7;
    const late = Math.max(0,fitDraft.level-preferred);
    const slow = fitCanChaseThree(target.id) ? 0 :
      Math.max(0,(fitDraft.stage >= 4 ? 7 : 6)-target.owned)*1.8 + late*4;
    return penalty + slow*(index === 0 ? 1 : .75)*(1+weight);
  },0);
  const purchaseCost = Math.min(18,Math.max(0,purchase-spendable)*.5)*(urgent ? 1 : .5);
  return hardCost + (approachCost + purchaseCost)*(established ? .4 : 1);
}
function fitRerollTargetText(targets) {
  return targets.map(target => unitLabel(target.id) + " 3★").join(", ");
}

function fitRerollMarkup(row,{detail = false} = {}) {
  const {required,optional,omitted} = row.rerollPlan;
  if (!required.length && !optional.length && !omitted.length) return "";
  const shownOptional = detail ? optional : optional.filter(target => target.capUpgrade);
  return '<div class="fit-reroll-targets">' +
    (required.length ? '<div><b>Chốt bài 3★</b> ' + required.map(target =>
      '<span class="fit-reroll-target">' + esc(unitLabel(target.id)) + ' <strong>3★</strong>' +
      (detail ? '<small>' + Math.min(9,target.owned) + '/9 bản · Roll cấp ' + fitStandardRollLevels[target.cost] +
        (target.blocked ? ' · Quỹ tướng thiếu' : '') + '</small>' : '') + '</span>').join('') + '</div>' : '') +
    (shownOptional.length ? '<div><b>Lên 3★ nếu ra nhiều</b> ' + esc(fitRerollTargetText(shownOptional)) + '</div>' : '') +
    (omitted.length ? '<p>Bàn chuyển tiếp. Bàn hoàn chỉnh còn cần ' +
      esc(omitted.map(id => unitLabel(id) + ' 3★').join(', ')) + '.</p>' : '') +
    '</div>';
}
