"use strict";

const compGroups = {
  "legendary-aphelios": [["aphelios-choreographer","Aphelios Biên Đạo"]],
  "kda-flex-duo": [["ahri-lv8","Ahri và Alune"],["malou-ahri","Nidalee Jazz"],["academy-ahri-kda","Akali K/DA dọc"],["im-a-dj","Sona Collab"]],
  "rock": [["rock-lv8","Chưa mở Pyke"],["rock-lv8-pyke","7 Rock sớm"],["rock-trickshot","4 Xạ Thuật Sư"],["data-vayne-rock-jazz","Vladimir Jazz"],["broseph-vayne","Mel Jazz"]],
  "beach-pop": [["beach-pop-lv8","Ashe và Bard"],["beach-pop-emblem","Ấn Beach Pop"],["juggernaut-graves","Zac Dũng Sĩ"],["academy-swiftstriker-graves","Ấn Tốc Kích"],["juggernatu-is-back","Yuumi và Taliyah"],["jhin-on-the-beach","Jhin Encore"]],
  "rb-jazz-mel-locke-duo": [["alistar-aurora","Có Rell"],["broseph-aurora","Shyvana đỡ đòn"]],
  "ionic-jazz": [["ionic-spark","Gwen Ionic Spark"],["jazz-3-an","Jazz có 3 ấn"]],
  "hyperpop-reroll": [["cn-hyper-singer","4 Hát Chính"],["hyperpop-fast-10","Teemo Fast 10"]],
  "gu-feng": [["wukong-co-phong-lv8","Ngộ Không cấp 8"],["academy-xayah-flex","Xayah và Yuumi"],["cn-gu-feng-jazz","Jazz Cổ Điển"]],
  // Shared traits alone do not make the same strategy: Neeko, Lillia hero,
  // and Evelynn/Kai'Sa have different primary carries and reroll plans.
  "not-solo-evelynn": [["evelynn-kaisa-bodyguard","Evelynn 4 Vệ Sĩ"]],
  "malzahar-reroll-3": [["malzahar-amumu","Amumu Phi Thường"],["full-tanky-malzahar","Dàn Dũng Sĩ"],["baron-phi-thuong","Baron"]],
  "renata-bodyguards": [["edm-jax","Seraphine EDM"],["jax-bard-swiftstriker","Bard Tốc Kích"]],
  "senna-reroll-4": [["academy-senna-amumu","Amumu 5 True Damage"],["senna-gu-feng","Amumu Cổ Phong"]],
  "illbeats-draven": [["draven-viego","Viego Pentakill"],["draven-viego-garen","Viego và Garen"],["trickshot-draven","Xạ Thuật Sư"],["kaisa-titanic-hydra","Kai’Sa · Rìu Đại Mãng Xà"]],
  "true-damage": [["cn-true-heartsteel","Yasuo và Yone"],["academy-true-damage-cashout","Yasuo–Pyke sau hũ"]],
  "academy-vayne-graves": [["academy-vayne-juggernauts","4 Xạ Thuật Sư"]],
  "special-qiyana-rng": [["academy-samira-qiyana","Qiyana và Evelynn"]],
  "illbeats-ashe": [["academy-ashe-lulu","Ashe và Lulu"],["ashe-lulu-juggernauts","4 Dũng Sĩ"],["juggernaut-ashe-2","5 Beach Pop"]],
  "good-collab-karthus": [["academy-karthus-juggernaut","Seraphine và 6 Dũng Sĩ"]],
};

const compLevelAliases = {
  "choreographer-ahri": {id:"ahri-lv8",title:"Ahri · Alune",key:"alune",stage:"9",note:"Thêm Nidalee ở cấp 9. Giữ đồ phép cho Ahri và Alune, ưu tiên Garen cầm đồ chống chịu."},
};
const compPrimaryIds = new Map(Object.entries(compGroups).flatMap(([main,branches]) => branches.map(([id]) => [id,main])));
const compPrimary = id => compPrimaryIds.get(compLevelAliases[id]?.id || id) || id;
const preferredCatalogueBoards = new Set(["illbeats-draven"]);

function uniqueCompRows(rows, getComp = comp => comp) {
  const seen = new Set();
  return rows.filter(row => {
    const id = compPrimary(getComp(row).id);
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
