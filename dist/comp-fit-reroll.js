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

function fitRerollEffort(row,practical) {
  const {required,omitted} = row.rerollPlan;
  const {urgent,weight,spendable} = fitPracticalPressure();
  const realistic = target => fitCanChaseThree(target.id);
  const purchase = required.reduce((sum,target) => sum + target.purchase,0);
  const established = urgent && practical.feasible && row.level === fitDraft.level &&
    fitKnownCopies(row.profile.main) >= 3 && fitKnownCopies(row.profile.tankId) >= 3;
  const effort = omitted.length * (urgent ? 18 : 11) +
    required.reduce((penalty,target,index) => {
      if (!target.missing) return penalty;
      const preferred = fitStandardRollLevels[target.cost] || 7;
      const late = Math.max(0,fitDraft.level-preferred);
      const slow = realistic(target) ? 0 : Math.max(0,6-target.owned)*1.8 + late*4;
      const impossible = target.blocked ? 26 : 0;
      return penalty + (slow + impossible)*(index === 0 ? 1 : .64)*(1+weight);
    },0) + Math.min(18,Math.max(0,purchase-spendable)*.5)*(urgent ? 1 : .5);
  return effort * (established ? .16 : 1);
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
