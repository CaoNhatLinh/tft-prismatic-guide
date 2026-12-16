"use strict";

// Set 19 base stats come from CHAMPION_DETAILS. Star growth and role mana:
// https://mobalytics.gg/tft/guides/tft-beginners-guide
// https://teamfighttactics.leagueoflegends.com/en-ph/news/game-updates/roles-revamped-and-item-changes/
// Compare in a fixed ten-second fight against a target with 60 armor and MR.
// In-fight bonuses are averaged for ranking, not displayed as exact combat outcomes.
const fitFightSeconds = 10;
const fitTargetResist = 60;
const fitItemProfiles = new Map();
const fitChampionProfiles = new Map();
const fitTraitValues = new Map();
const fitStatKeys = {
  "Máu":"health", "Giáp":"armor", "Kháng phép":"magicResist",
  "Sức mạnh công kích":"adPct", "Sức mạnh phép thuật":"ap",
  "Tốc độ đánh":"speedPct", "Năng lượng":"startMana", "Hồi năng lượng":"manaRegen",
  "Tỉ lệ chí mạng":"crit", "Khuếch đại sát thương":"amp",
  "Hút máu toàn phần":"vamp", "Chống chịu":"durability"
};

// Replacement stats and primary cast coefficients for Set 19 hero augments.
// Match-dependent kills, executes and extra targets are not included.
// https://www.littlebuddybot.com/en/19.1/set/
const fitHeroForms = {
  da_annie19:{augment:"da_annie19_heroaugment2",role:"Magic Caster",base:{startMana:0,maxMana:30,attackSpeed:.7,range:8},spellAp:[190,285,475,810]},
  da_elise19:{augment:"da_elise19_heroaugment1",role:"Magic Assassin",base:{startMana:0,maxMana:30,attackSpeed:.7},spellAp:[250,375,600,960]},
  da_kennen19:{augment:"da_kennen19_heroaugment1",role:"Magic Assassin",base:{startMana:0,maxMana:30,health:550,attackSpeed:.7,armor:40,magicResist:40},spellAp:[115,170,275,470]},
  da_lillia19:{augment:"da_lillia19_heroaugment1",role:"Magic Fighter",base:{startMana:0,maxMana:30,attackSpeed:.7},spellAp:[20,30,45,80],dotAp:[215,325,500,850]},
  da_olaf19:{augment:"da_olaf19_heroaugment1",role:"Attack Marksman",base:{startMana:0,maxMana:50,health:500,attackSpeed:.75,armor:25,magicResist:25,range:4},spellAd:[155,235,375,640],spellAp:[15,20,30,50]},
  da_renekton19:{augment:"da_renekton19_heroaugment2",role:"Attack Fighter",base:{startMana:40,maxMana:40,attackSpeed:.75},spellAd:[300,450,780,1350]},
  da_sett19:{augment:"da_sett19_heroaugment1",role:"Attack Fighter",base:{startMana:0,maxMana:35,armor:40,magicResist:40},spellAd:[305,460,735,1250],spellAp:[50,75,115,195]}
};
const fitNativeCastEffects = {
  da_annie19:{kind:"wound",amount:33,duration:4},
  da_malzahar19:{kind:"shred",amount:30,duration:4}
};

function fitHeroCombatRole(id,augmentIds=[]) {
  const hero = fitHeroForms[id];
  return hero && (augmentIds instanceof Set ? augmentIds : new Set(augmentIds)).has(hero.augment) ? hero.role : "";
}

function fitCombatItem(id) {
  if (fitItemProfiles.has(id)) return fitItemProfiles.get(id);
  const record = referenceForBoardItem(id);
  const key = record?.id || id.toLowerCase();
  const detail = window.ITEM_DETAILS?.byId[key];
  const effects = detail?.effect || "";
  const stats = {};
  for (const [label,value] of detail?.stats || []) {
    const name = fitStatKeys[label];
    const number = parseFloat(String(value).replace(",","."));
    if (!name || !Number.isFinite(number)) continue;
    const stat = name === "health" && String(value).includes("%") ? "healthPct" : name;
    stats[stat] = (stats[stat] || 0) + number;
  }
  const tags = [
    ["sunder", effects.match(/(\d+)%\s+Phân Tách|Phân Tách\s+(\d+)%/i)],
    ["shred", effects.match(/(\d+)%\s+Cào Xé|Cào Xé\s+(\d+)%/i)],
    ["wound", effects.match(/Vết Thương Sâu\s+(\d+)%|(\d+)%\s+Vết Thương Sâu/i)]
  ].flatMap(([kind,match]) => match ? [{kind,amount:Number(match[1] || match[2])}] : []);
  const result = {key,id:record?.id || id,stats,tags,effects,known:Boolean(detail)};
  fitItemProfiles.set(id,result);
  return result;
}

function fitChampionProfile(id,hero) {
  if (!fitChampionProfiles.has(id)) {
    const details = window.CHAMPION_DETAILS?.byId[id];
    const role = window.TFT_REFERENCE.roles[id] || "";
    const ability = details?.ability?.description || "";
    const physical = /sát thương vật lý/i.test(ability);
    const magical = /sát thương phép/i.test(ability);
    const magicShare = physical && magical ? .5 : magical ? 1 : physical ? 0 :
      role.startsWith("Magic") ? 1 : role.startsWith("Attack") ? 0 : .5;
    fitChampionProfiles.set(id,{
      base:details?.stats || {}, role, magicShare,
      caster:role.includes("Caster"), marksman:role.includes("Marksman"),
      fighter:role.includes("Fighter"), assassin:role.includes("Assassin"),
      tank:role.includes("Tank") || previewUnitRole(id).tank,
      shields:/tạo (?:ra )?lá chắn|nhận lá chắn/i.test(ability),
      heals:/tự hồi máu|hồi máu cho bản thân/i.test(ability),
      controls:/hất tung|làm choáng/i.test(ability)
    });
  }
  const original = fitChampionProfiles.get(id);
  if (!hero) return original;
  const {role,base} = hero;
  return {...original,base:{...original.base,...base},role,magicShare:role.startsWith("Magic") ? 1 : 0,
    tank:false,fighter:role.includes("Fighter"),caster:role.includes("Caster"),
    marksman:role.includes("Marksman"),assassin:role.includes("Assassin"),
    shields:false,heals:false,controls:false};
}

function fitCombatBonuses() {
  return {health:0,healthPct:0,armor:0,magicResist:0,adPct:0,ap:0,speedPct:0,
    startMana:0,manaRegen:0,manaHit:0,manaOnCrit:0,manaGain:0,manaDiscount:0,
    crit:25,critDamage:40,precision:0,amp:0,vamp:0,durability:0,
    shield:0,shieldPct:0,healPct:0,healingBonus:0,adMultiplier:1,apMultiplier:1,
    hitDamage:0,spellAmp:0,bonusDamage:0,trueAmp:0};
}

function fitCombatItemBonus(bonus,item,champion,front) {
  for (const [name,value] of Object.entries(item.stats)) bonus[name] += value;
  const radiant = /radiant$/.test(item.key);
  const key = item.key.replace(/_?radiant$/,"");
  const scale = radiant ? 2 : 1;
  const pair = value => { bonus.adPct += value; bonus.ap += value; };
  const resists = value => { bonus.armor += value; bonus.magicResist += value; };
  if (/Nhận Chuẩn Xác/i.test(item.effects)) bonus.precision++;
  switch (key) {
    case "da_spearofshojin": bonus.manaHit += 5*scale; break;
    case "da_nashorstooth":
      bonus.manaHit += 2*scale;
      bonus.manaOnCrit += 2*scale;
      break;
    case "da_bluebuff": bonus.startMana += 10*scale; break;
    case "da_adaptivehelm":
      bonus.manaGain += 15*scale;
      if (champion.tank || champion.fighter) resists(radiant ? 80 : 30);
      else pair(radiant ? 35 : 10);
      break;
    case "da_archangelsstaff": bonus.ap += 10*scale; break;
    case "da_deathblade": bonus.adMultiplier *= 1 + .15*scale; break;
    case "da_rabadonsdeathcap": bonus.apMultiplier *= 1 + .15*scale; break;
    case "da_guinsoosrageblade": bonus.speedPct += 7*scale*(fitFightSeconds-1)/2; break;
    case "da_quicksilver": bonus.speedPct += 3*scale*(fitFightSeconds-1)/2; break;
    case "da_krakensfury": bonus.adPct += 3.5*scale*4; break;
    case "da_titansresolve": pair(2*scale*(front ? 7 : 4)); break;
    case "da_handofjustice":
      pair((radiant ? 35 : 18)*1.5);
      bonus.vamp += (radiant ? 25 : 12)*1.5;
      break;
    case "da_giantslayer": bonus.amp += 15*scale; break;
    case "da_strikersflail": bonus.amp += 5*scale; break;
    case "da_bloodthirster":
      bonus.shieldPct += 25*scale;
      bonus.vamp += 15*scale*.5;
      break;
    case "da_crownguard":
      bonus.shieldPct += radiant ? 30 : 20;
      bonus.healingBonus += 25*scale;
      break;
    case "da_protectorsvow":
      bonus.startMana += 20*scale;
      bonus.shieldPct += radiant ? 50 : 20;
      break;
    case "da_gargoylestoneplate": resists(10*scale*(front ? 2 : 0)); break;
    case "da_evenshroud": resists(radiant ? 50 : 15); break;
    case "da_bramblevest":
      bonus.healthPct += 6*scale;
      bonus.durability += 2.5*scale;
      break;
    case "da_dragonsclaw":
      bonus.healthPct += 6*scale;
      bonus.healPct += 2.5*scale*Math.floor(fitFightSeconds/2);
      break;
    case "da_warmogsarmor": bonus.healthPct += 18*scale; break;
    case "da_sunfirecape": bonus.healthPct += 8*scale; break;
    case "da_spiritvisage": bonus.healPct += 2*scale*fitFightSeconds/3; break;
    case "da_steraksgage": bonus.shieldPct += 40*scale*.6; break;
    case "da_steadfastheart": bonus.durability += 10*scale; break;
    case "da_edgeofnight": bonus.healPct += 9*scale; break;
    case "da_frontman19_emblem": bonus.bonusDamage += 12; break;
  }
}

function fitTraitNumbers(id,count) {
  const key = id + ":" + count;
  if (fitTraitValues.has(key)) return fitTraitValues.get(key);
  const rows = window.TFT_TRAIT_DETAILS?.byId[id]?.levels || [];
  const effect = rows.find(step => step.count === count && !step.quest)?.effect || "";
  const values = [...effect.matchAll(/\d+(?:[.,]\d+)?/g)].map(match => Number(match[0].replace(",",".")));
  fitTraitValues.set(key,values);
  return values;
}

function fitCombatTraits(bonus,context) {
  const {active,row,champion,front,level,hitmakers,trueDamageSide} = context;
  const applied = [];
  const resists = value => { bonus.armor += value; bonus.magicResist += value; };
  const pair = value => { bonus.adPct += value; bonus.ap += value; };
  for (const {id,active:count,members} of active) {
    const member = members.includes(row.unit);
    const numbers = fitTraitNumbers(id,count);
    const [first=0,second=0,third=0] = numbers;
    switch (id) {
      case "da_arcanist19": bonus.ap += member ? second : first; break;
      case "da_bodyguard19": resists(member ? first : 15); break;
      case "da_frontman19":
        if (member) bonus.healthPct += first;
        else bonus.health += 100;
        break;
      case "da_jazz19": {
        const ordinary = active.filter(entry => !entry.unique).length;
        bonus.healthPct += first*ordinary;
        bonus.amp += second*ordinary;
        break;
      }
      case "da_choreographer19":
        if (front) bonus.shield += first*(member ? 2 : 1);
        else bonus.amp += second*(member ? 2 : 1);
        break;
      case "da_prodigy19": bonus.manaRegen += member ? first : 1; break;
      case "da_swiftstriker19": bonus.speedPct += 10 + (member ? first*2 : 0); break;
      case "da_juggernaut19":
        if (!member) continue;
        bonus.durability += (first + second)/2;
        break;
      case "da_kda19":
        if (!member) continue;
        bonus.manaDiscount += count >= 10 ? 10 : 8;
        if (count >= 5) bonus.shieldPct += count >= 10 ? 15 : 12;
        break;
      case "da_renegade19":
        if (!member) continue;
        bonus.precision++;
        bonus.crit += first;
        bonus.critDamage += second;
        if (count >= 5) bonus.durability += third;
        break;
      case "da_pentakill19":
        if (!member) continue;
        pair(first);
        break;
      case "da_collab19":
        if (!member) continue;
        pair(first*.45);
        break;
      case "da_hitmaker19":
        if (!member) continue;
        bonus.adPct += 12 + (hitmakers.has(row) ? second : 0);
        break;
      case "da_glitterbomb19":
        if (!member) continue;
        bonus.health += first;
        bonus.speedPct += second;
        break;
      case "da_ionicspark19":
        if (!member) continue;
        bonus.health += first;
        // Gifts at 4 and 8 seconds have 6 and 2 seconds of uptime.
        bonus.healPct += 4;
        bonus.speedPct += 5.6;
        if (count >= 5) {
          const gift = (fitTraitNumbers(id,5)[1] || 0)*.8;
          bonus.adPct += gift*(1-champion.magicShare);
          bonus.ap += gift*champion.magicShare;
        }
        break;
      case "da_truedamage19":
        if (!member || trueDamageSide !== "A") continue;
        bonus.trueAmp += first;
        break;
      case "da_mosher19":
        if (!member) continue;
        bonus.speedPct += first*1.25;
        bonus.vamp += second*1.25;
        break;
      case "da_encore19":
        if (!member) continue;
        bonus.spellAmp += first*.8;
        break;
      case "da_trickshot19":
        if (!member) continue;
        bonus.amp += (second + (count >= 4 ? second*second/100 : 0))*.65;
        break;
      case "da_heavenscale19":
        if (!member) continue;
        pair(2*level);
        resists(2*level);
        if (count >= 3) bonus.healthPct += 2*level;
        break;
      case "da_virtuosos19":
        if (!member) continue;
        bonus.amp += first;
        break;
      case "da_rnb19": bonus.durability += 3; break;
      case "da_nunu19_uniquetrait": bonus.healPct += 0.8*fitFightSeconds; break;
      case "da_twistedfate19_uniquetrait":
        if (!member) continue;
        bonus.speedPct += 15;
        break;
      default: continue;
    }
    applied.push({id,active:count});
  }
  return applied;
}

function fitCombatMetrics(roster, active, main, copies=fitCopies, {augmentIds=[],trueDamageSide="A"}={}) {
  const level = boardSize(roster.map(row=>({id:row.unit})));
  const hitmaker = active.find(entry=>entry.id==="da_hitmaker19");
  const hitmakers = new Set(roster.filter(row=>hitmaker?.members.includes(row.unit))
    .sort((a,b)=>b.items.length-a.items.length || Number(b.unit===main)-Number(a.unit===main))
    .slice(0,hitmaker?.active===4 ? 2 : 1));
  const effects = [];
  const selectedAugments = new Set(augmentIds);
  const unitCounts = new Map();
  const heroHolders = new Map();
  const stars = new Map();
  const seen = new Set();
  for (const row of roster) {
    const owned = seen.has(row.unit) || row.copy ? 0 : copies(row.unit);
    if (!row.copy) seen.add(row.unit);
    const star = Math.max(Number(row.star)||1, owned>=27 ? 4 : owned>=9 ? 3 : owned>=3 ? 2 : 1);
    stars.set(row,star);
    if (selectedAugments.has("da_doubletrouble2")) {
      unitCounts.set(row.unit,(unitCounts.get(row.unit) || 0)+1);
    }
    if (!fitHeroCombatRole(row.unit,selectedAugments)) continue;
    const prior = heroHolders.get(row.unit);
    if (!prior || star > stars.get(prior) || star === stars.get(prior) && row.items.length > prior.items.length) {
      heroHolders.set(row.unit,row);
    }
  }
  const details = roster.map(row => {
    const hero = heroHolders.get(row.unit) === row ? fitHeroForms[row.unit] : null;
    const champion = fitChampionProfile(row.unit,hero);
    const {base,tank,fighter,caster,marksman,assassin} = champion;
    const front = Number.isInteger(row.position) ? row.position<14 : tank || fighter || (base.range || 1)<=2;
    const fallback = !Number.isFinite(base.health) || !Number.isFinite(base.attackDamage);
    const star = stars.get(row);
    const bonus = fitCombatBonuses();
    if (unitCounts.get(row.unit) === 2) {
      bonus.adPct += 30;
      bonus.ap += 30;
      bonus.armor += 30;
      bonus.magicResist += 30;
    }
    const records = row.items.map(fitCombatItem);
    const traitBonuses = fitCombatTraits(bonus,{row,champion,active,level,front,hitmakers,trueDamageSide});
    for (const item of records) {
      fitCombatItemBonus(bonus,item,champion,front);
      for (const tag of item.tags) effects.push({...tag,id:row.unit,item:item.id});
    }
    if (row.unit==="da_twistedfate19") effects.push({kind:"wound",id:row.unit,item:"",amount:33});
    if (records.some(item=>item.key==="da_bodyguard19_emblem")) {
      bonus.adPct += ((base.armor || 0) + bonus.armor)*.2;
      bonus.ap += ((base.magicResist || 0) + bonus.magicResist)*.2;
    }
    if (row.unit==="da_sona19") { bonus.ap += bonus.adPct+bonus.speedPct; bonus.adPct=0; bonus.speedPct=0; }
    if (hero && row.unit==="da_lillia19") bonus.vamp += 18;
    if (hero && row.unit==="da_renekton19") bonus.adPct += 9*2;
    if (hero && row.unit==="da_annie19" && roster.some(member=>member.unit==="da_tibbers19")) {
      bonus.ap += 4*fitFightSeconds/2;
    }
    const health = ((base.health ?? (tank ? 780 : 600))*1.8**(star-1)+bonus.health)*(1+bonus.healthPct/100)*
      (!hero && row.unit==="da_sett19" ? 1.3 : 1);
    const armor = (base.armor ?? (tank ? 40 : 30))+bonus.armor;
    const magicResist = (base.magicResist ?? (tank ? 40 : 30))+bonus.magicResist;
    const attackDamage = (base.attackDamage ?? 45)*1.5**(star-1)*(1+bonus.adPct/100)*bonus.adMultiplier;
    const abilityPower = (100+bonus.ap)*bonus.apMultiplier;
    const attackSpeed = Math.min(5,(base.attackSpeed ?? .7)*(1+bonus.speedPct/100));
    const maxMana = (base.maxMana ?? 0)*(1-bonus.manaDiscount/100);
    const startMana = Math.min(maxMana,(base.startMana ?? 0)+bonus.startMana);
    const manaRegen = (caster ? 2 : 0)+bonus.manaRegen;
    const critChance = Math.min(100,bonus.crit);
    const manaEachAttack = (tank ? 5 : caster ? 7 : 10)+bonus.manaHit+bonus.manaOnCrit*critChance/100;
    const manaPerSecond = (manaRegen+attackSpeed*manaEachAttack+(tank && front ? 3 : 0))*(1+bonus.manaGain/100);
    // Estimate a short wait for Lifeguard Renekton's ally to be hurt.
    const delay = hero && row.unit==="da_renekton19" ? 2 : 0;
    const castTime = maxMana>0 && manaPerSecond>0 ? delay + (maxMana-startMana)/manaPerSecond : null;
    const castCycle = maxMana/manaPerSecond+1;
    const casts = castTime===null || castTime>fitFightSeconds ? 0 : 1+Math.floor((fitFightSeconds-castTime)/castCycle);
    const innateEffect = hero ? null : fitNativeCastEffects[row.unit];
    if (innateEffect && casts) {
      const uptime = Math.min(1,Math.min(innateEffect.duration*casts,fitFightSeconds-castTime)/fitFightSeconds);
      effects.push({id:row.unit,item:"",kind:innateEffect.kind,amount:innateEffect.amount,uptime});
    }
    const critExtra = (bonus.critDamage+Math.max(0,bonus.crit-100)+Math.max(0,bonus.precision-1)*10)/100;
    const critMultiplier = 1+critChance/100*critExtra;
    const spellCrit = bonus.precision>0 ? critMultiplier : 1;
    const amp = 1+bonus.amp/100;
    const attackTime = Math.max(1,fitFightSeconds-casts*.7);
    const attacks = attackDamage*attackSpeed*critMultiplier*attackTime*amp;
    // Some skills scale with attack speed or health. For the rest, use role, cost
    // and cast frequency to rank spell output when exact coefficients are absent.
    const cost = units[row.unit].cost;
    const skillBase = (110+cost*23)*(tank ? .5 : marksman ? .72 : 1);
    const adScaling = attackDamage/(base.attackDamage || 45);
    const apScaling = abilityPower/100*1.55**(star-1);
    const scaling = adScaling*(1-champion.magicShare)+apScaling*champion.magicShare;
    let signature = 1;
    if (row.unit==="da_jinx19") signature *= Math.max(1,attackSpeed/(base.attackSpeed || .8));
    if (!hero && (row.unit==="da_sett19" || row.unit==="da_renekton19")) signature *= 1+Math.max(0,bonus.healthPct+bonus.health/18)/200;
    let spellDamage = skillBase*scaling*signature*casts;
    if (hero) {
      const rank = Math.min(4,star)-1;
      const perCast = (hero.spellAp?.[rank] || 0)*abilityPower/100 +
        (hero.spellAd?.[rank] || 0)*(1+bonus.adPct/100)*bonus.adMultiplier;
      spellDamage = perCast*casts;
      if (row.unit==="da_olaf19" && casts) {
        const axeAttacks = Math.min(casts*(3+(casts-1)/2),(fitFightSeconds-castTime)*attackSpeed);
        // Axes replace normal attacks rather than dealing both kinds of damage.
        spellDamage = Math.max(0,perCast-attackDamage*critMultiplier)*axeAttacks;
      }
      if (hero.dotAp && casts) {
        const dotTime = casts*(fitFightSeconds-castTime)-(castCycle*casts*(casts-1)/2);
        spellDamage += hero.dotAp[rank]*abilityPower/100*dotTime/16;
      }
    }
    const skill = spellDamage*spellCrit*amp*(1+bonus.spellAmp/100);
    const passive = records.some(item=>item.key==="da_artifact_titanichydra") ?
      (.02*health+.04*attackDamage)*attackSpeed*attackTime : 0;
    const physical = attacks+skill*(1-champion.magicShare)+passive;
    const magic = skill*champion.magicShare+health*bonus.bonusDamage/100;
    const durability = Math.min(.75,bonus.durability/100);
    const shield = bonus.shield+health*(bonus.shieldPct/100+(champion.shields && casts ? .12 : 0));
    const estimatedHealing = health*(bonus.healPct/100+(champion.heals && casts ? .1 : 0))+
      Math.min(health*.45,(physical+magic)*bonus.vamp/160);
    const allyHealing = records.some(item=>item.key==="da_hextechgunblade") ? (physical+magic)*.2 : 0;
    const sustain = Math.min(health*.9,(shield+estimatedHealing)*(1+bonus.healingBonus/100));
    const effectiveHealth = (health+sustain)*(1+(armor+magicResist)/200)/(1-durability);
    const trueDamage = (row.unit==="da_vayne19" ? skill*.13 : 0) + (physical+magic)*bonus.trueAmp/100;
    return {id:row.unit,star,role:champion.role,tank,front,health,armor,magicResist,attackDamage,abilityPower,attackSpeed,
      startMana,maxMana,manaRegen,critChance,castTime,casts,effectiveHealth,physical,magic,trueDamage,
      sustain,estimatedHealing,allyHealing,shield,durability,spellCrit:bonus.precision>0,caster,fighter,assassin,
      control:champion.controls && casts>0,
      items:row.items,traitBonuses,estimated:fallback || records.some(item=>!item.known)};
  });

  const strongest = kind => effects.reduce((value,effect)=>
    effect.kind === kind ? Math.max(value,effect.amount*(effect.uptime ?? 1)) : value,0);
  const physicalResist = fitTargetResist*(1-strongest("sunder")/100);
  const magicResist = fitTargetResist*(1-strongest("shred")/100);
  // Sunder/Shred and wounds only use the strongest matching effect.
  let ad=0,ap=0,corePower=0,tankPower=0,tankCount=0,melee=0;
  let tankId, toughest=0, support=0;
  for (const unit of details) {
    const physical = unit.physical/(1+physicalResist/100);
    const magic = unit.magic/(1+magicResist/100);
    unit.damageScore = (physical+magic+unit.trueDamage)/fitFightSeconds;
    if (!unit.tank || unit.id===main) {
      ad += physical/fitFightSeconds;
      ap += magic/fitFightSeconds;
    }
    const damagePower = Math.min(90,Math.max(5,22+18*Math.log2(1+unit.damageScore/50)));
    corePower += unit.id===main ? damagePower : damagePower*(unit.tank ? .05 : .12);
    if (unit.tank) {
      tankCount++;
      tankPower += Math.min(60,unit.effectiveHealth/150);
      if (unit.effectiveHealth>toughest) { tankId=unit.id; toughest=unit.effectiveHealth; }
    }
    if (unit.fighter || unit.assassin) melee++;
    support += Math.min(7,unit.allyHealing/220)+(unit.control ? 1.5 : 0);
  }
  const native = new Set(units[main]?.traits || []);
  const coreSynergies = active.filter(entry=>native.has(entry.id) && !entry.unique && entry.id!=="da_manager19").length;
  const traitBonuses = [...new Map(details.flatMap(unit=>unit.traitBonuses).map(entry=>[entry.id,entry])).values()];
  const combat = corePower*.9+tankPower*.8+Math.min(tankCount,2)*8+coreSynergies*3+Math.min(12,support)+
    strongest("wound")/15;
  return {combat,corePower,tankPower,tankCount,ad,ap,melee,coreSynergies,units:details,effects,traitBonuses,tankId};
}
