"use strict";

const smeechId = "da_smeech19";
const maxUnlockSlots = 9;
const tankPool = new Set(window.PLAYBOOK.tankIds);
const planCache = new Map();
let smeechAllowGuFeng = true;

function isSmeechGuFengUnit(id) {
  return units[id]?.traits.includes(traitId("Gu Feng")) || false;
}

function smeechGuFengToggle(scope) {
  return '<label class="team-check smeech-gu-feng"><input type="checkbox" data-smeech-gu-feng="' + scope + '"' +
    (smeechAllowGuFeng ? ' checked' : '') + '> Cho phép tướng Cổ Phong</label>';
}

function smeechAuthoredPlan(plan, allowGuFeng = smeechAllowGuFeng) {
  const authored = plan.smeechPlan;
  if (!authored || !allowGuFeng && authored.roster.some(member => isSmeechGuFengUnit(member.unit))) return null;
  return authored;
}

function usesSmeech(comp) {
  return Boolean(comp.smeech || allPresets[comp.id] || comp.boards?.some(plan => plan.smeechPlan) ||
    comp.roster.some(member => member.unit === smeechId));
}

function visitCombinations(list, size, visit) {
  const picked = [];
  function walk(start) {
    const remaining = size - picked.length;
    if (remaining === 0) {
      visit(picked);
      return;
    }
    for (let i = start; i <= list.length - remaining; i++) {
      picked.push(list[i]);
      walk(i + 1);
      picked.pop();
    }
  }
  walk(0);
}

function traitWeights(report) {
  return new Map(report.filter(trait => trait.active && !trait.unique).map(trait => [trait.id,trait.active]));
}

function smeechProposals(comp, allowGuFeng = smeechAllowGuFeng) {
  if (!usesSmeech(comp) || comp.boards) return [];
  const cacheKey = comp.id + ":" + allowGuFeng;
  if (planCache.has(cacheKey)) return planCache.get(cacheKey);
  const allowUnit = id => allowGuFeng || !isSmeechGuFengUnit(id);
  const canField = id => canFieldAtNine(id) && allowUnit(id);

  const original = comp.roster.filter(member => member.unit !== smeechId);
  const originalIds = new Set(original.map(member => member.unit));
  const originalById = new Map(original.map(member => [member.unit,member]));
  const nativeEmblems = exampleEmblem(comp.id);
  const presentCarries = comp.carries.filter(id => id !== smeechId && originalIds.has(id) && canField(id));
  const mainCarry = presentCarries[0];
  const secondCarry = presentCarries.find(id => id !== mainCarry && !tankPool.has(id) && originalById.get(id).items.length >= 2);
  const mainTank = original.filter(member => tankPool.has(member.unit) && canField(member.unit))
    .sort((a,b) => b.items.length - a.items.length || units[b.unit].cost - units[a.unit].cost)[0]?.unit;
  const protectedIds = new Set([mainCarry, secondCarry, mainTank].filter(Boolean));
  const mustBench = original.filter(member => !canField(member.unit));
  const available = original.filter(member => canField(member.unit));
  const cuttable = available.filter(member => !protectedIds.has(member.unit));
  const minimumTanks = Math.min(2,available.filter(member => tankPool.has(member.unit)).length);
  const candidates = unitList.filter(id => !originalIds.has(id) && id !== smeechId && !units[id].unlock && units[id].cost < 7 && allowUnit(id));
  const expected = traitWeights(teamTraits(comp));

  const regularTraits = Object.entries(traits).filter(([,trait]) => trait.levels[0] && !trait.tags.includes("unique"));
  const indexes = new Map(regularTraits.map(([id],index) => [id,index]));
  const thresholds = regularTraits.map(([,trait]) => trait.levels[0]);
  const kdaIndex = indexes.get(kda);
  const indexedUnits = new Map(unitList.map(id => [id,units[id].traits.map(trait => indexes.get(trait)).filter(index => index !== undefined)]));

  function findPlans(emblems) {
    const usesEmblems = Object.keys(emblems).length > 0;
    const emblemIndexes = new Map(Object.entries(emblems).map(([id,emblem]) => [id,indexes.get(emblem)]));
    let saved = [];

    for (let swaps = 0; swaps <= Math.min(3,cuttable.length) && saved.length === 0; swaps++) {
      let fewestAdds = Infinity;
      visitCombinations(cuttable,swaps,cut => {
        const cutIds = new Set(cut.map(member => member.unit));
        const keep = available.filter(member => !cutIds.has(member.unit));
        if (usesEmblems && !Object.keys(emblems).every(id => keep.some(member => member.unit === id))) return;

        const keepIds = keep.map(member => member.unit);
        const keepBoard = keepIds.map(id => makeState(id,1,emblems[id]));
        const space = maxUnlockSlots - boardSize(keepBoard);
        if (space < 0) return;

        const totals = new Uint8Array(regularTraits.length);
        for (const id of keepIds) {
          for (const index of indexedUnits.get(id)) totals[index]++;
          const emblemIndex = emblemIndexes.get(id);
          if (emblemIndex !== undefined && !indexedUnits.get(id).includes(emblemIndex)) totals[emblemIndex]++;
        }

        const baseTanks = keepIds.filter(id => tankPool.has(id)).length;
        for (let adds = 0; adds <= Math.min(space,3,fewestAdds); adds++) {
          visitCombinations(candidates,adds,added => {
            if (baseTanks + added.filter(id => tankPool.has(id)).length < minimumTanks) return;
            for (const id of added) for (const index of indexedUnits.get(id)) totals[index]++;

            let active = 0;
            for (let i = 0; i < totals.length; i++) {
              if (totals[i] >= thresholds[i]) active++;
            }
            const missingKdaStar = active === requiredTraits - 1 && totals[kdaIndex] === thresholds[kdaIndex] - 1;
            for (const id of added) for (const index of indexedUnits.get(id)) totals[index]--;
            if (active < requiredTraits && !missingKdaStar) return;

            const board = [...keepBoard.map(member => ({...member})),...added.map(id => makeState(id))];
            if (missingKdaStar) {
              const kdaMembers = board.filter(member => units[member.id].traits.includes(kda) || member.emblem === kda);
              kdaMembers.sort((a,b) => (originalById.get(b.id)?.star ?? 1) - (originalById.get(a.id)?.star ?? 1) || units[a.id].cost - units[b.id].cost);
              kdaMembers[0].star = 2;
            }

            if (adds < fewestAdds) {
              saved = [];
              fewestAdds = adds;
            }
            const report = evaluate(board);
            const removed = [...mustBench,...cut].map(member => member.unit);
            const score = scoreUnlockBoard(comp,expected,report,removed,added,board);
            saved.push({board,removed,added:[...added],report,score,usesEmblems,protectedIds:[...protectedIds]});
            saved.sort((a,b) => b.score - a.score);
            if (saved.length > 3) saved.length = 3;
          });
        }
      });
    }
    return saved;
  }

  const matching = Object.keys(nativeEmblems).length ? findPlans(nativeEmblems).slice(0,2) : [];
  const without = findPlans({});
  const preset = allPresets[comp.id];
  const alternatives = (preset?.alternatives || []).map(variant => smeechPresetPlan(variant,originalIds,protectedIds,allowUnit)).filter(Boolean);
  const fallback = preset && smeechPresetPlan(preset,originalIds,protectedIds,allowUnit);
  const options = [...matching,...without.slice(0,matching.length ? 2 : 3)];
  const candidatesByRoster = new Map();
  for (const plan of [...(alternatives.length ? [fallback,...alternatives] : []),...options]) {
    if (!plan) continue;
    const key = plan.board.map(({id,emblem}) => [id,emblem].join(":")).sort().join("|");
    if (!candidatesByRoster.has(key)) candidatesByRoster.set(key,plan);
  }
  const rank = candidatesByRoster.size ? [...candidatesByRoster.values()].slice(0,3) : fallback ? [fallback] : [];
  for (const choice of rank) choice.after = afterSmeech(comp,choice,allowUnit);
  planCache.set(cacheKey,rank);
  return rank;
}

function canFieldAtNine(id) {
  return (units[id].unlock?.level ?? 0) <= maxUnlockSlots;
}

function scoreUnlockBoard(comp,expected,report,removed,added,board) {
  const retained = traitWeights(report);
  let score = removed.reduce((sum,id) => {
    const row = comp.roster.find(member => member.unit === id);
    const priority = comp.carries.indexOf(id);
    return sum - (priority >= 0 ? 18 - priority * 2 : 0) - row.items.length * 5 - units[id].cost;
  },0);
  for (const [id,level] of expected) {
    const current = retained.get(id) || 0;
    const weight = id === traitId("Jazz") ? 5 : 2;
    score += current ? weight + Math.min(current,level) * .3 : -weight;
  }
  score += added.reduce((sum,id) => sum + (tankPool.has(id) ? 1 : 0) + (units[id].cost >= 2 && units[id].cost <= 4 ? 1 : 0) - (units[id].cost === 5 ? 2 : 0),0);
  return score - board.reduce((sum,member) => sum + (member.star > 1 ? 2 : 0),0);
}

function smeechPresetPlan(preset,original,protectedIds,allowUnit) {
  const board = presetBoard(preset);
  if (boardSize(board) > maxUnlockSlots || board.some(member => member.id === smeechId || !canFieldAtNine(member.id) || !allowUnit(member.id))) return null;
  const report = evaluate(board);
  if (countOrdinary(report) < requiredTraits) return null;
  const ids = new Set(board.map(member => member.id));
  return {
    board,report,removed:[...original].filter(id => !ids.has(id)),added:[...ids].filter(id => !original.has(id)),
    usesEmblems:board.some(member => member.emblem),protectedIds:[...protectedIds].filter(id => ids.has(id))
  };
}

function afterSmeech(comp,plan,allowUnit) {
  const full = comp.roster.map(member => member.unit).filter(allowUnit);
  const eligible = full.filter(id => id !== smeechId && canFieldAtNine(id));
  const notesAtNine = full.filter(id => id !== smeechId && !canFieldAtNine(id));
  const body = [...eligible,smeechId];
  while (boardSize(body.map(id => makeState(id))) > maxUnlockSlots) {
    const cuts = body.filter(id => id !== smeechId && !plan.protectedIds.includes(id));
    const candidates = cuts.map(id => {
      const row = comp.roster.find(member => member.unit === id);
      const rest = body.filter(member => member !== id);
      const view = evaluate(rest.map(member => makeState(member)));
      return { id, priority:(comp.carries.includes(id) ? 50 : 0) + row.items.length * 10 + units[id].cost - countOrdinary(view) };
    }).sort((a,b) => a.priority - b.priority);
    const cut = candidates[0]?.id;
    if (!cut) break;
    body.splice(body.indexOf(cut),1);
    notesAtNine.push(cut);
  }
  if (full.length < comp.roster.length) {
    for (const {id} of plan.board) {
      if (body.includes(id)) continue;
      if (boardSize([...body,id].map(unit => makeState(unit))) > maxUnlockSlots) continue;
      body.push(id);
    }
  }
  const readyIds = new Set(plan.board.map(member => member.id));
  const finalIds = new Set(body);
  return {
    out:[...readyIds].filter(id => !finalIds.has(id)),
    in:body.filter(id => !readyIds.has(id)),
    later:notesAtNine,
    units:body
  };
}


function describeSmeechChange(plan) {
  const bench = plan.removed.length ? "Tạm cất " + plan.removed.map(unitLabel).join(", ") + ". " : "";
  const field = plan.added.length ? "Thêm " + plan.added.map(unitLabel).join(", ") + "." : "Giữ các quân hiện có.";
  return bench + field;
}

function focusSmeech() {
  const section = $("#detail-smeech");
  if (!section) return;
  section.scrollIntoView({block:"start",behavior:"auto"});
  $("#smeech-title",section)?.focus({preventScroll:true});
}

function portraitChip(member, temporary) {
  return '<li class="' + (temporary ? 'temporary' : 'kept') + '">' +
    portrait(member.id,32) +
    '<span><b>' + esc(unitLabel(member.id)) + '</b>' +
    (member.star > 1 ? '<small>' + member.star + '★</small>' : '') +
    (member.emblem ? '<small>' + esc("Ấn " + traitName(member.emblem)) + '</small>' : '') + '</span></li>';
}

function renderInlineSmeech(comp) {
  const host = $("#detail-smeech");
  const variants = smeechProposals(comp);
  const current = variants[ui.smeechChoice];
  const toggle = smeechGuFengToggle("inline");
  if (!current) {
    host.innerHTML = '<h3 id="smeech-title" tabindex="-1">Bàn mở Smeech · Cấp 9</h3>' + toggle +
      '<p class="subtitle">' + (smeechAllowGuFeng ? 'Khung này cần đổi thêm tướng hoặc dùng Ấn để đủ 9 hệ.' :
        'Chưa tìm được bàn đủ 9 hệ với các tướng được phép dùng.') + '</p>' +
      '<a class="btn" href="#mo-khoa/smeech">Mở công cụ đếm hệ</a>';
    return;
  }

  const beforeCount = comp.roster.filter(member => member.unit !== smeechId).length;
  const remaining = beforeCount - current.removed.length;
  const traitsOn = current.report.filter(t => t.active && !t.unique);
  const changesAfter = [
    current.after.out.length ? "Cất " + current.after.out.map(unitLabel).join(", ") : "",
    current.after.in.length ? "đưa " + current.after.in.map(unitLabel).join(", ") + " lên" : ""
  ].filter(Boolean).join(" rồi ");
  const textAfter = changesAfter ? changesAfter[0].toUpperCase() + changesAfter.slice(1) + "." : "";
  const borrow = new Set(current.added);
  const names = current.protectedIds.map(unitLabel);
  const rowDescription = current.removed.length ? "Tạm đổi " + current.removed.length + " quân gốc" : "Giữ nguyên quân gốc";
  host.innerHTML =
    '<div class="smeech-heading"><div>' +
    '<h3 id="smeech-title" tabindex="-1">Bàn mở Smeech · Cấp 9</h3>' +
    '<p class="subtitle">' + esc(rowDescription) + ' · Giữ ' + remaining + '/' + beforeCount + ' tướng</p></div>' +
    '<span class="smeech-count"><strong>' + traitsOn.length + '</strong> / 9 hệ</span></div>' + toggle +
    (variants.length > 1 ? '<div class="pill-row smeech-tabs" aria-label="Các cách bổ sung tướng">' + variants.map((plan,i) => {
      const label = plan.usesEmblems ? "Có Ấn" + (i > 0 ? " " + (i + 1) : "") : "Không Ấn";
      return chip(label + (plan.added.length ? " · " + plan.added.map(unitLabel).join(" + ") : "") + (plan.removed.length ? " · cất " + plan.removed.map(unitLabel).join(", ") : ""), "data-smeech-variant",i,ui.smeechChoice === i);
    }).join("") + '</div>' : '') +
    '<p class="smeech-change"><strong>Trước khi mở</strong> ' + esc(describeSmeechChange(current)) + '</p>' +
    '<ul class="smeech-roster" aria-label="Tướng trên bàn trước khi mở">' + current.board.map(member => portraitChip(member,borrow.has(member.id))).join("") + '</ul>' +
    '<div class="pill-row" aria-label="Các tộc hệ được tính">' + traitsOn.map(t => '<span class="tag lime">' + esc(traitName(t.id)) + ' ' + t.active + '</span>').join("") + '</div>' +
    (textAfter ? '<p class="smeech-change"><strong>Sau khi mua Smeech</strong> ' + esc(textAfter) +
    (current.after.later.length ? ' <span class="subtitle">Cấp cao hơn mới thêm ' + esc(current.after.later.map(unitLabel).join(", ")) + '.</span>' : '') + '</p>' : '') +
    '<div class="smeech-footer"><p class="subtitle">' + (names.length ? 'Nòng cốt giữ lại gồm ' + esc(names.join(", ")) + '. ' : '') +
      'Ưu tiên quân giữ đồ và mốc hệ đang dùng. Vào công cụ để chỉnh số sao hoặc Collab.</p>' +
    '<button class="btn" type="button" data-use-smeech="' + comp.id + '">Thử bàn này</button></div>' +
    '<div class="smeech-copy">' + teamPlannerButton(current.board.map(member => member.id),"Sao chép bàn mở") +
    teamPlannerButton(current.after.units,"Sao chép bàn có Smeech") + '</div>';
}

document.addEventListener("change", event => {
  const input = event.target.closest("[data-smeech-gu-feng]");
  if (!input) return;
  const scope = input.dataset.smeechGuFeng;
  smeechAllowGuFeng = input.checked;
  if (scope === "inline") {
    ui.smeechChoice = 0;
    renderInlineSmeech(catalogueById[ui.detail]);
  }
  if (scope === "authored") {
    const branch = document.querySelector('[data-comp-board][aria-pressed="true"]');
    renderCompPage(ui.detail,false,branch?.dataset.compBoard,"smeech");
  }
  if (scope === "editor") {
    ui.builder.status = !smeechAllowGuFeng && currentBoard().some(member => isSmeechGuFengUnit(member.id)) ?
      "Bàn còn tướng Cổ Phong. Có thể rút các tướng này bằng menu chuột phải." : "";
    renderBuilderResults();
  }
  document.querySelector('[data-smeech-gu-feng="' + scope + '"]')?.focus({preventScroll:true});
});
