"use strict";

const beachPopTrait = "da_oceansong19";
const beachBoardExampleInstruments = ["tft19_maracas","tft19_panflute"];

// Match the full source formation before showing a published position.
// Positions are zero-based, starting at the top left of the board.
const beachBoardExamples = {
  "beach-pop": {
    layout:"2:da_zac19|3:da_rell19|8:da_illaoi19|10:da_renekton19|14:da_pyke19|16:da_graves19|17:da_taric19|21:da_taliyah19|22:da_yuumi19",
    instruments:[["tft19_maracas",15],["tft19_panflute",9]],
    source:"https://tftflow.com/composition/set19/beach-pop",
  },
  "lifeguard-on-duty-renekton": {
    layout:"3:da_illaoi19|15:da_renekton19|16:da_shyvana19|21:da_ashe19|23:da_nunu19|25:da_sett19|26:da_swain19|27:da_zoe19",
    instruments:[["tft19_maracas",22]],
    source:"https://tftflow.com/composition/set19/lifeguard-on-duty-renekton",
  },
  "juggernaut-ashe-2": {
    layout:"3:da_annie19|8:da_taric19|10:da_zac19|16:da_syndra19|21:da_ashe19|22:da_lulu19|26:da_ziggs19|27:da_taliyah19",
    instruments:[["tft19_maracas",15],["tft19_panflute",9]],
    source:"https://tftflow.com/composition/set19/juggernaut-ashe-2",
  },
  "academy-vayne-graves": {
    layout:"4:da_yorick19|5:da_zac19|10:da_olaf19|12:da_taric19|18:da_pyke19|19:da_graves19|21:da_gnar19|27:da_vayne19",
    instruments:[["tft19_maracas",11]],
    source:"https://tftacademy.com/tierlist/comps/set-19-vayne-graves",
  },
  "academy-swiftstriker-graves": {
    layout:"1:da_zac19|2:da_locke19|5:da_yorick19|6:da_olaf19|7:da_pyke19|15:da_graves19|16:da_taric19|21:da_kayle19",
    instruments:[["tft19_maracas",8]],
    source:"https://tftacademy.com/tierlist/comps/set-19-swiftstriker-graves",
  },
  "academy-ashe-lulu": {
    layout:"3:da_annie19|8:da_taric19|14:da_syndra19|21:da_ashe19|22:da_lulu19|27:da_ziggs19",
    instruments:[["tft19_maracas",15]],
    source:"https://tftacademy.com/tierlist/comps/set-19-ashe-lulu",
  },
};

function beachAdjacent(first,second) {
  const firstRow = Math.floor(first / 7);
  const secondRow = Math.floor(second / 7);
  const rowGap = Math.abs(firstRow - secondRow);
  const xGap = Math.abs((first % 7 - second % 7) * 2 + firstRow % 2 - secondRow % 2);
  return rowGap === 0 ? xGap === 2 : rowGap === 1 && xGap === 1;
}

function beachSuggestedPositions(comp, trait, available, count) {
  const champions = comp.roster.map(({unit,position,items}) => ({
    position,
    priority: 1 + (trait.members.includes(unit) ? 4 : 0) +
      (comp.carries?.includes(unit) ? 3 : 0) + (items?.length ? 1 : 0),
  }));
  const layouts = count === 1 ? available.map(position => [position]) :
    available.flatMap((first,i) => available.slice(i + 1).map(second => [first,second]));
  let strongest = [];
  let score = -1;
  for (const positions of layouts) {
    const priority = champions.reduce((total, {position,priority}) =>
      total + (positions.some(tile => beachAdjacent(tile,position)) ? priority : 0),0);
    if (priority > score) {
      strongest = positions;
      score = priority;
    }
  }
  return strongest;
}

function beachInstrumentsForComp(comp, report = teamTraits(comp)) {
  const trait = report.find(entry => entry.id === beachPopTrait);
  if (!trait?.active) return {entries:[],suggested:false};
  const count = trait.active >= 5 ? 2 : 1;
  const occupied = new Set(comp.roster.map(member => member.position));
  const available = Array.from({length:28}, (_, position) => position).filter(position => !occupied.has(position));
  if (!available.length) return {entries:[],suggested:false};
  const exact = beachBoardExamples[comp.id];
  const layout = [...comp.roster].sort((a,b) => a.position - b.position)
    .map(({unit,position}) => position + ":" + unit).join("|");
  if (exact?.layout === layout && exact.instruments.length === count &&
      exact.instruments.every(([,position]) => available.includes(position))) {
    return {
      entries:exact.instruments.map(([id,position]) => ({id,position})),
      suggested:false,
      source:exact.source,
    };
  }
  const positions = beachSuggestedPositions(comp,trait,available,Math.min(count,available.length));
  return {
    entries: positions.map((position,i) => ({id:beachBoardExampleInstruments[i],position})),
    suggested:true,
  };
}
