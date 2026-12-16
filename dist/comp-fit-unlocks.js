"use strict";

// Set 19 unlocks that need setup beyond buying the finished roster.
// https://www.leagueofgraphs.com/tft/set-mechanic
// https://mobalytics.gg/tft/guides/set-19-unlockable-champions
const fitUnlockRequirements = {
  da_ashe19:{traits:["Beach Pop"],items:2},
  da_samira19:{traits:["Classical","Renegade","Trickshot"],items:2},
  da_evelynn19:{traits:["K/DA","Renegade"],count:3},
  da_tibbers19:{support:"da_annie19",copies:3,items:1},
  da_alune19:{traits:["Heartsteel","Prodigy"],count:4},
  da_jinx19:{traits:["Ionic Spark","Hitmaker"],items:3},
  da_kayle19:{traits:["Pentakill","Swiftstriker"],count:4},
  da_vayne19:{traits:["Rock","Trickshot"],stars:5},
  da_yasuo19:{traits:["True Damage","Slayer"],stars:6},
  da_zac19:{traits:["Beach Pop","Juggernaut"],count:5},
  da_akalikda19:{traits:["K/DA"],stars:12,exclusive:"da_akali_truedamage19"},
  da_mordekaiser19:{traits:["Pentakill"],stars:9},
  da_kobuko19:{support:"da_ziggs19",copies:3,items:1},
  da_lulu19:{hyperpop:true,combat:true},
  da_tristana19:{hyperpop:true,combat:true},
  da_teemo19:{hyperpop:true,combat:true,long:true},
  da_janna19:{support:"da_xayah19",combat:true,long:true},
  da_leesin19:{support:"da_xayah19",combat:true,long:true},
  da_wukong19:{support:"da_xayah19",combat:true,long:true},
  da_baronnashor19:{support:"da_malzahar19",combat:true,long:true},
  da_gwen19:{traits:["Ionic Spark"],count:3,combat:true,long:true},
  da_thresh19:{traits:["Classical"],count:2,combat:true,long:true},
  da_akali_truedamage19:{traits:["True Damage"],count:3,combat:true,long:true,exclusive:"da_akalikda19"},
  da_rakan19:{combat:true,long:true},
  da_sona19:{combat:true,long:true},
  da_pyke19:{combat:true},
  da_vladimir19:{combat:true},
  da_taliyah19:{combat:true}
};

function fitUnlockPath(row) {
  const roster = new Set((row.roster || []).map(member=>member?.unit || member).filter(id=>units[id]));
  const steps = new Map();
  const currentLevel = Number(fitDraft.level);
  const level = Number(row.level) || currentLevel;
  const stage = Number(fitDraft.stage);
  const gold = Number(fitDraft.gold);
  const observed = fitDraft.units.length > 0;
  const {urgent,weight} = fitPracticalPressure();
  const hasEmblem = name => {
    const trait = traitId(name);
    return Boolean(trait && (row.used || []).some(record=>record.kind === "emblem" && traitForEmblem(record) === trait));
  };
  const owned = id => fitKnownCopies(id) > 0;
  const unlocked = id => units[id] && fitUnlockStatus(id) !== "unconfirmed";
  const hyperpop = traitId("Hyperpop");
  const ziggs = "da_ziggs19";
  const kobuko = "da_kobuko19";

  function visit(id) {
    if (!units[id] || unlocked(id) || steps.has(id)) return;
    const rule = fitUnlockRequirements[id] || {};
    const minLevel = Number(units[id].unlock.level) || (id === "da_rakan19" ? 8 : 0);
    const prerequisites = [];
    const missingUnits = [];
    let missingCopies = 0;
    let preparation = 0;
    let issue = "";
    let combat = Boolean(rule.combat);
    let minCombats = combat ? 1 : 0;
    let score = rule.long ? 11 : 0;
    let blocked = false;
    let uncertain = Boolean(rule.combat || rule.items);

    if (rule.support) {
      missingCopies = Math.max(0,(rule.copies || 1) - fitKnownCopies(rule.support));
      if (missingCopies) {
        missingUnits.push(rule.support);
        issue = `Còn thiếu ${missingCopies} bản ${unitLabel(rule.support)}${rule.copies ? " để lên 2★" : ""}. ${unlockText(id)}`;
      }
      preparation += missingCopies;
    }
    if (rule.hyperpop) {
      const ownedHyperpop = fitDraft.units.filter(unit=>unit !== id && units[unit]?.traits.includes(hyperpop));
      const emblem = hasEmblem("Hyperpop");
      const active = ownedHyperpop.length >= 2 || (emblem && ownedHyperpop.length >= 1 && fitDraft.units.length >= 2);
      if (!active) {
        if (!owned(ziggs)) missingUnits.push(ziggs);
        if (!emblem && !owned(kobuko) && ownedHyperpop.every(unit=>unit === ziggs)) {
          if (!unlocked(kobuko)) prerequisites.push(kobuko);
          missingUnits.push(kobuko);
        }
        preparation++;
        if (prerequisites.includes(kobuko)) {
          const ziggsNeeded = Math.max(0,3-fitKnownCopies(ziggs));
          issue = `${ziggsNeeded ? `Cần thêm ${ziggsNeeded} bản Ziggs. ` : ""}Đeo 1 món cho Ziggs 2★ để mở Kobuko. ${unlockText(id)}`;
        } else {
          issue = `Cần ghép đủ quân để kích Hyperpop. ${unlockText(id)}`;
        }
      }
    }
    if (rule.traits) {
      const ids = rule.traits.map(traitId);
      const matching = fitDraft.units.filter(unit=>unit !== id && units[unit]?.traits.some(trait=>ids.includes(trait)));
      const equippedBonus = ids.some((trait,index)=>hasEmblem(rule.traits[index]) && fitDraft.units.length > matching.length) ? 1 : 0;
      const stars = matching.reduce((total,unit)=>total + (fitKnownCopies(unit) >= 9 ? 3 : fitKnownCopies(unit) >= 3 ? 2 : 1),0);
      if (rule.count) preparation += Math.max(0,rule.count - matching.length - equippedBonus);
      if (rule.stars) preparation += Math.max(0,rule.stars - stars - equippedBonus) * .75;
    }

    const setup = fitOwnedUnlockSetup(id,rule,Math.max(minLevel,currentLevel),fitDraft.units,row.selected || []);
    if (setup?.mode === "items" && row.selected) {
      const holder = setup.holders[0];
      if (holder && setup.own >= setup.goal) {
        uncertain = false;
        issue = `Có thể cho ${unitLabel(holder)} cầm ${setup.goal} món${minLevel > currentLevel ? " khi lên cấp " + minLevel : ""} để mở.`;
      } else if (holder) {
        preparation += (setup.goal - setup.own)*.8;
        issue = `Đã nhập ${setup.own}/${setup.goal} món cho điều kiện mở bằng ${unitLabel(holder)}.`;
      } else if (observed) {
        preparation += 1.5;
        issue = `Chưa có tướng đủ điều kiện cầm ${setup.goal} món. ${unlockText(id)}`;
      }
    }

    if (id === "da_aphelios19") {
      const options = ["da_yone19","da_alune19"];
      const available = options.filter(unlocked).sort((a,b)=>fitKnownCopies(b)-fitKnownCopies(a));
      const best = available[0];
      missingCopies = Math.max(0,3-fitKnownCopies(best));
      preparation += missingCopies * 1.6;
      if (best && missingCopies) {
        missingUnits.push(best);
        const alternate = options.find(unit=>unit !== best);
        issue = `Còn thiếu ${missingCopies} bản ${unitLabel(best)} để lên 2★. Có thể dùng ${unitLabel(alternate)} 2★ nếu tìm được trước.`;
      }
    }
    if (id === "da_rakan19") {
      if (currentLevel < 8) minCombats = 7;
      issue = "Từ cấp 8, cần cả chuỗi 4 thắng và 3 thua. Nếu chưa bắt đầu, cần ít nhất 7 trận giao tranh người chơi.";
    }
    if (id === "da_sona19") {
      const remaining = Math.max(0,20-Number(fitDraft.inspirations || 0));
      combat = remaining > 0;
      uncertain = combat;
      minCombats = combat ? 1 : 0;
      score = remaining*.55;
      if (combat) issue = `Cần thêm ${remaining} lượt Cảm Hứng từ Collab trong giao tranh người chơi và đạt cấp 10.`;
    }
    if (id === "da_pyke19" && gold < 85) {
      score += Math.min(9,(85-gold)*.13);
      issue = `Cần kết thúc giao tranh với 85 vàng. Hiện còn thiếu ${85-gold} vàng trước khi tính tiền lên cấp và đổi cửa hàng.`;
    }
    if (id === "da_vladimir19" && urgent) score += 4;
    if (id === "da_smeech19" && row.profile?.report) {
      const star = row.roster.find(member=>member.unit === id)?.star || 1;
      const activeCount = row.profile.report.filter(trait=>!trait.unique &&
        trait.count - (trait.members?.includes(id) ? (trait.id === kda ? star : 1) : 0) >= trait.threshold).length;
      if (activeCount < 9) {
        score += 7;
        issue = `Cần mở ở cấp 9 với 9 hệ thường. Bàn này có ${activeCount} hệ thường khi bỏ Smeech, nên cần đổi quân trước lúc mở.`;
      }
    }

    if (id === "da_seraphine19_indie" && stage >= 3) {
      blocked = true;
      issue = "Đã qua chợ 2-4. Chỉ dùng Seraphine nếu bạn đánh dấu đã mở khóa hoặc đang có tướng.";
    } else if (rule.exclusive && unlocked(rule.exclusive)) {
      blocked = true;
      issue = `Đã mở ${unitLabel(rule.exclusive)} nên không mở được ${unitLabel(id)} trong trận này.`;
    } else if (minLevel > level) {
      blocked = true;
      issue = `Cần đạt cấp ${minLevel} mới có thể mở ${unitLabel(id)}.`;
    } else if (minLevel > currentLevel && !issue) {
      issue = `Cần lên cấp ${minLevel}. ${unlockText(id)}`;
    }

    prerequisites.forEach(visit);
    const prerequisiteSteps = prerequisites.map(unit=>steps.get(unit)).filter(Boolean);
    const prerequisiteCombats = Math.max(0,...prerequisiteSteps.map(step=>step.minCombats));
    blocked ||= prerequisiteSteps.some(step=>step.blocked);
    if (minLevel > currentLevel) score += 1.5 * (minLevel-currentLevel);
    const boardCost = observed ? preparation * (2.4 + weight) : preparation;
    const combatCost = combat && urgent ? 4 : 0;
    score += boardCost + combatCost + (minCombats ? Math.min(10,minCombats * 1.6) : 0);
    if (prerequisiteSteps.length && stage >= 3) score += currentLevel >= 6 ? 13 : 7;
    if (blocked) score += 42;
    steps.set(id,{id,text:unlockText(id),reason:issue,prerequisites,missingUnits,missingCopies,minLevel,
      minCombats:minCombats+prerequisiteCombats,blocked,uncertain,setup,
      slow:(rule.long && combat && score >= 9) || prerequisiteSteps.length > 0 || preparation >= 3 || (id === "da_pyke19" && gold < 65),
      score,intermediate:!roster.has(id)});
  }

  roster.forEach(visit);
  const outstanding = [...steps.keys()];
  const ordered = [...steps.values()];
  const risk = [...ordered].sort((a,b)=>Number(b.blocked)-Number(a.blocked) || b.score-a.score)[0];
  const reason = risk ? `Mở ${unitLabel(risk.id)}: ${risk.reason || risk.text}` : "";
  return {steps:ordered,outstanding,minCombats:Math.max(0,...ordered.map(step=>step.minCombats)),
    blocked:ordered.some(step=>step.blocked),slow:ordered.some(step=>step.slow),
    penalty:ordered.reduce((sum,step)=>sum+step.score,0),reason};
}
