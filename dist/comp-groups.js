"use strict";

const compGroups = {
  "kda-flex-duo": [["ahri-lv8","Alune giữ bàn"],["choreographer-ahri","Alune và Nidalee"],["malou-ahri","Nidalee Jazz"],["im-a-dj","Sona Collab"]],
  "rock": [["rock-lv8","Chưa mở Pyke"],["rock-lv8-pyke","7 Rock sớm"],["rock-trickshot","4 Xạ Thuật Sư"],["data-vayne-rock-jazz","Vladimir Jazz"],["broseph-vayne","Mel Jazz"]],
  "beach-pop": [["beach-pop-lv8","Ashe và Bard"],["beach-pop-emblem","Ấn Beach Pop"],["juggernaut-graves","Zac Dũng Sĩ"],["juggernatu-is-back","Yuumi và Taliyah"],["jhin-on-the-beach","Jhin Encore"]],
  "rb-jazz-mel-locke-duo": [["alistar-aurora","Có Rell"],["broseph-aurora","Shyvana đỡ đòn"]],
  "ionic-jazz": [["ionic-spark","Gwen Ionic Spark"],["jazz-3-an","Jazz có 3 ấn"]],
  "hyperpop-reroll": [["cn-hyper-singer","4 Hát Chính"],["hyperpop-fast-10","Teemo Fast 10"]],
  "gu-feng": [["wukong-co-phong-lv8","Ngộ Không cấp 8"],["cn-gu-feng-jazz","Xayah Jazz"]],
  "k-da-reroll": [["dancin-n-prancin-lillia","Lõi Lillia"],["not-solo-evelynn","Evelynn và Kai’Sa"]],
  "malzahar-reroll-3": [["full-tanky-malzahar","Dàn Dũng Sĩ"],["baron-phi-thuong","Baron"]],
  "renata-bodyguards": [["hes-electric-kennen","Lõi Kennen"]],
  "heartsteel-flex": [["punch-line-sett","Lõi Sett"]],
  "illbeats-draven": [["trickshot-draven","Xạ Thuật Sư"]],
  "true-damage": [["cn-true-heartsteel","Yasuo và Yone"]],
};

const compPrimaryIds = new Map(Object.entries(compGroups).flatMap(([main,branches]) => branches.map(([id]) => [id,main])));
const compPrimary = id => compPrimaryIds.get(id) || id;

function uniqueCompRows(rows, getComp = comp => comp) {
  const seen = new Set();
  return rows.filter(row => {
    const id = compPrimary(getComp(row).id);
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
