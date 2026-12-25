"use strict";

// TFT Academy Set 19 patch 19.1c tier list and linked variants, checked on 15/12/2026.
const academyReviews = [
  ["academy-xayah-flex","set-19-xayah-flex","Xayah Flex","B","2026-12-14T19:02:00.534Z"],
  ["edm-jax","set-19-jaxdd","JAXDD","A","2026-12-14T19:01:45.772Z"],
  ["academy-senna-amumu","set-19-sad-senna","Sad Senna","B","2026-12-14T19:02:00.435Z"],
  ["academy-swiftstriker-graves","set-19-swiftstriker-graves","Swiftstriker Graves","A","2026-12-14T19:01:45.818Z"],
  ["ahri-lv8","set-19-ahri-alune","Ahri Alune","B","2026-12-14T18:52:26.072Z"],
  ["choreographer-ahri","set-19-ahri-alune","Ahri Alune","B","2026-12-14T18:52:26.072Z"],
  ["im-a-dj","set-19-sona-max-cap","Sona Max Cap","X","2026-12-14T19:02:00.680Z"],
  ["zeri-fast-9","set-19-goth-baddie","Goth Baddie","A","2026-12-14T19:01:45.770Z"],
  ["ionic-jazz","set-19-ionic-spazz","Jazz Jinx Yuumi","B","2026-12-14T19:02:00.575Z"],
  ["classical-jhin","set-19-jhin-flex","Jazz Jhin","A","2026-12-14T18:52:25.036Z"],
  ["beach-pop","set-19-beach-rock","Beach Beats","A","2026-12-14T18:52:23.110Z"],
  ["k-da-reroll","set-19-kda-reroll","K/DA RE/ROLL","B","2026-12-14T18:52:32.552Z"],
  ["hyperpop-reroll","set-19-hyperpop-reroll","Hyperpop Reroll","A","2026-12-14T19:01:45.770Z"],
  ["emo-slayers","set-19-slayer-viego","Slayer Viego","B","2026-12-14T19:02:01.545Z"],
  ["pentakill","set-19-pentakayle","PentaKayle","B","2026-12-14T19:01:45.813Z","Cấp 8 có Ấn Pentakill trên Locke"],
  ["heartsteel-flex","set-19-heartsteel","Heartsteel","B","2026-12-14T18:52:33.620Z","Nhánh Ấn Heartsteel trên Leona, có Neeko và Dr. Mundo"],
  ["rb-jazz-mel-locke-duo","set-19-backstage-access","Backstage Access","A","2026-12-14T19:01:45.713Z"],
  ["alistar-aurora","set-19-backstage-access","Backstage Access","A","2026-12-14T19:01:45.713Z"],
  ["draven-viego","set-19-draven-viego","DIEGO","B","2026-12-14T19:01:45.820Z"],
  ["renata-bodyguards","set-19-renata-guards","Renata Guards","C","2026-12-14T18:52:39.737Z","Cấp 7 có Ấn Vệ Sĩ"],
  ["encore-ezreal","set-19-lucian-ez","Encore Ezreal","C","2026-12-14T19:02:00.590Z"],
  ["bardxophone","set-19-sad-sax","Sad Sax","C","2026-12-14T19:02:00.616Z"],
  ["ionic-spark","set-19-ionic-spark","Ionic Spark","B","2026-12-14T19:02:01.553Z","Nhánh K’Sante thay Leona, vị trí và đồ Gwen khác bàn TFT Flow"],
  ["rock","set-19-rock-idol","Rock Idol","C","2026-12-14T18:52:48.604Z"],
  ["lifeguard-on-duty-renekton","set-19-lifeguard-on-duty-renekton","Lifeguard on Duty Renekton","X","2026-12-14T19:02:00.758Z"],
  ["punch-line-sett","set-19-punch-line-sett","Punch Line Sett","X","2026-12-14T19:02:01.514Z"],
  ["axe-crescendo-olaf","set-19-axe-crescendo-olaf","Axe Crescendo Olaf","X","2026-12-14T19:02:00.610Z"],
  ["gu-feng","set-19-gu-feng","BEAST Gu Feng","X","2026-12-14T19:02:00.800Z"],
  ["dancin-n-prancin-lillia","set-19-dancin-n-prancin-lillia","Dancin N Prancin Lillia","X","2026-12-14T19:02:00.619Z"],
  ["hes-electric-kennen","set-19-hes-electric-kennen","He's Electric Kennen","X","2026-12-14T19:02:00.701Z"],
  ["bite-marks-elise","set-19-bite-marks-elise","Bite Marks Elise","X","2026-12-14T19:02:01.511Z"],
  ["tibbers-i-cant-see-the-stage","set-19-tibbers-i-cant-see-the-stage-annie","Tibbers, I Can't See the Stage Annie","X","2026-12-14T19:02:01.439Z"],
  ["kda-flex-duo","set-19-foxtrot-ahri","Foxtrot Ahri","B","2026-12-14T18:52:29.355Z"],
  ["jazz-kayle","set-19-jazz-pentakill","Swiftstriker Kayle","A","2026-12-14T23:08:43.945Z"],
  ["trickshot-draven","set-19-draven-kaisa","Draven Kai'Sa","B","2026-12-14T18:52:30.634Z"],
  ["classic-vladimir","set-19-vlad-romance","Goth Vladdies","B","2026-12-14T19:01:45.770Z"],
  ["malzahar-reroll-3","set-19-malzahar-prodigy","Malzahar Prodigy","B","2026-12-14T19:02:00.438Z","Nhánh Amumu"],
  ["senna-reroll-4","set-19-senna-steel","Senna Steel","C","2026-12-14T19:02:00.396Z","Biến thể Heartsteel"],
  ["illbeats-ashe","set-19-ashe-reroll","Ashe Strikers","C","2026-12-14T18:52:25.434Z","Nhánh Tốc Kích"],
  ["juggernaut-graves","set-19-graves-juggs","ReneGraves","B","2026-12-14T18:52:22.388Z","Nhánh Ngoại Đạo"],
  ["malou-ahri","set-19-ahri-yuumi","Ahri Yuumi","C","2026-12-14T18:52:31.273Z","Nhánh Ahri–Yuumi"],
  ["data-vayne-rock-jazz","set-19-jazz-vayne","Jazz Vayne","B","2026-12-14T18:51:47.253Z","Nhánh có Rell"],
  ["academy-vayne-graves","set-19-vayne-graves","Vayne Graves","A","2026-12-14T18:51:47.255Z"],
  ["academy-vayne-juggernauts","set-19-ad-juggs-vayne","AD Juggs (Vayne)","A","2026-12-14T19:02:00.550Z"],
  ["academy-samira-qiyana","set-19-samira-qiyana","Renegade Reroll","A","2026-12-14T19:01:45.762Z"],
  ["academy-ashe-lulu","set-19-ashe-lulu","Ashe Lulu","A","2026-12-14T18:52:23.107Z"],
  ["academy-ahri-kda","set-19-firestarter","FIRE/STARTER","C","2026-12-14T19:01:45.816Z"],
  ["academy-true-damage-cashout","set-19-gu-damage","True Damage Cashout","C","2026-12-14T19:02:00.691Z"],
  ["academy-kayn-katarina","set-19-kaynarina","Kaynarina","C","2026-12-14T19:02:00.681Z"],
  ["academy-karthus-juggernaut","set-19-jugg-karthus","Karthus Juggs","C","2026-12-14T19:02:00.610Z"],
];
window.PLAYBOOK.tierReviews ||= {};
for (const [id,slug,title,tier,updated,variant] of academyReviews) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind:"academy", name:"TFT Academy", patch:"19.1c", tier, updated, title, variant,
    url:"https://tftacademy.com/tierlist/comps/" + slug,
  });
}

for (const [id,slug,title,tier,updated,variant] of [
  ["academy-senna-amumu","senna-reroll-4","Senna Reroll","B","2026-12-06"],
  ["academy-samira-qiyana","renegade-reroll","Renegade Reroll","B","2026-12-08"],
  ["academy-karthus-juggernaut","karthus-reroll","Karthus Reroll","C","2026-12-06","Nhánh Gragas và 3 K/DA"],
  ["edm-jax","jax-seraphine-reroll","Jax Seraphine Reroll","B","2026-12-06","Cách xếp và bộ đồ từ TFT Flow"],
  ["juggernaut-ashe-2","juggernaut-ashe-2","Juggernaut Ashe","C","2026-12-06"],
]) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind:"flow", name:"TFT Flow", patch:"19.1b", tier, updated, title, variant,
    url:"https://tftflow.com/composition/set19/" + slug,
  });
}

window.PLAYBOOK.tierReviews["renata-bodyguards"].push({
  kind:"flow", name:"TFT Flow", patch:"19.1b", tier:"B", updated:"2026-12-05",
  title:"Renata Bodyguards", url:"https://tftflow.com/composition/set19/renata-bodyguards",
});
window.PLAYBOOK.tierReviews["renata-bodyguards"].push({
  kind:"lum", name:"LUM.GG", patch:"19.1b", tier:"B", updated:"2026-12-06",
  title:"Jax Bodyguard", url:"https://lum.gg/tft/team/jax-bodyguard",
});

window.PLAYBOOK.tierReviews["tibbers-i-cant-see-the-stage"].push({
  kind:"opgg", name:"OP.GG", patch:"19.1c", tier:"B", updated:"2026-12-09T09:06:28Z",
  title:"Annie Ionic Spark", variant:"7 Ionic Spark · Bạch Kim trở lên · yêu cầu lõi Annie",
  url:"https://op.gg/tft/meta-trends/comps?deckId=87233e6359a3ceeb8fc7b331f4bb05d9&region=global&runId=20261209T090628Z&tier=PLATINUM%2B&version=set19-v44&window=72",
});

window.PLAYBOOK.tierReviews["punch-line-sett"].push({
  kind:"opgg", name:"OP.GG", patch:"19.1c", tier:"A", updated:"2026-12-09T11:07:05Z",
  title:"Heartsteel Sett", variant:"7 Heartsteel + Leona · Bạch Kim trở lên · yêu cầu lõi Cú Chốt",
  url:"https://op.gg/tft/meta-trends/comps?deckId=19c43bdfd1320ff6316d916db15712a3&region=global&runId=20261209T110705Z&tier=PLATINUM%2B&version=set19-v44&window=72",
});

// Dated changes confirmed in the TFT Flow 19.1c changelog.
for (const [id,title,tier] of [
  ["choreographer-ahri","Choreographer Ahri","A"],
  ["hes-electric-kennen","He's Electric Kennen","C"],
  ["lifeguard-on-duty-renekton","Lifeguard on Duty Renekton","B"],
  ["malzahar-reroll-3","Malzahar Reroll","B"],
  ["academy-senna-amumu","Senna Reroll","B"],
]) {
  const slug = id === "academy-senna-amumu" ? "senna-reroll-4" : id;
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind:"flow", name:"TFT Flow", patch:"19.1c", tier, updated:"2026-12-09", title,
    url:"https://tftflow.com/composition/set19/" + slug,
  });
}

// OP.GG's default "Average placement tiers" and its optional "OP Score" give
// different grades. Use the default badge and the update time of the ranked slice.
for (const [id,deck,title,tier,updated = "2026-12-10T07:03:08.448Z"] of [
  ["ashe-lulu-juggernauts","c24e8c1a24b4d60060ebe6b568c87c3a","Juggernaut Ashe","S","2026-12-10T07:14:13.428Z"],
  ["classical-jhin","6c1e36df25bbe645af06b1c4532b4e13","Classical Jhin","A"],
  ["edm-jax","c387c44930c6586cd02366c296a9a43c","Bodyguard Jax","B"],
  ["ionic-jazz","414a4880cd13089247dd214ccedafd71","Jazz Jinx","B"],
  ["rb-jazz-mel-locke-duo","4a67b55fa08c4f3dadf8007cde02eb16","Arcanist Aurora","B"],
]) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind:"opgg", name:"OP.GG", patch:"19.1c", tier, title, updated,
    scope:"Hạng trung bình · Bạch Kim+ toàn cầu",
    url:"https://op.gg/tft/meta-trends/comps?deckId=" + deck +
      "&region=global&tier=PLATINUM%2B&window=72&version=set19-v44&runId=20261210T051046Z",
  });
}

for (const [id,slug,title,tier,variant] of [
  ["ashe-lulu-juggernauts","ashe-reroll","Ashe Reroll","S"],
  ["classical-jhin","classical-jhin","Classical Jhin","A"],
  ["edm-jax","jax-reroll","Jax Reroll","S"],
  ["ionic-jazz","jazz-jinx","Jazz Jinx","B"],
  ["rb-jazz-mel-locke-duo","rock-aurora","Rock Aurora","A"],
  ["k-da-reroll","seraphine-reroll","Seraphine Reroll","S","Akali K/DA thay Kai’Sa"],
]) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind:"tftninja", name:"TFT Ninja · Bạc+", patch:"19.1c", tier, title, variant,
    updated:"2026-12-10T06:54:13.304Z", url:"https://tft.ninja/comps?e=live#" + slug,
  });
}

// The 19.1c Mobalytics roundup gives a calendar date for its editorial grades.
for (const [id,slug,title,tier,variant] of [
  ["ashe-lulu-juggernauts","pop-and-volley-3N108JDdlk0GTPcFsKurUhRxpFd","Pop and Volley","A"],
  ["classical-jhin","classical-3M8wzd1wz8ZwGZpvIgdARAg6FTZ","Classical Carnage","S"],
  ["k-da-reroll","k-da-3M95xmCFeWuHZ2lPVRLkMsP3mRX","K/DA Rising Stars","S","Akali K/DA thay Kai’Sa"],
]) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind:"mobalytics", name:"Mobalytics", patch:"19.1c", tier, title, variant,
    updated:"2026-12-09", url:"https://mobalytics.gg/tft/comps-guide/" + slug,
  });
}

window.PLAYBOOK.extra.push(
  {"id":"senna-reroll-4","url":"https://tftflow.com/composition/set19/senna-reroll-4","tier":"D","ceiling":null,"conditions":[{"name":"Silvermere Dawn","kind":"artifact"},{"name":"Gold Collector","kind":"artifact"},{"name":"Champ Delivery+","kind":"augment"},{"name":"Heroic Grab Bag","kind":"augment"},{"name":"Heroic Grab Bag+","kind":"augment"},{"name":"Heroic Grab Bag++","kind":"augment"},{"name":"Patience Is A Virtue","kind":"augment"},{"name":"Prismatic Ticket","kind":"augment"},{"name":"Rolling For Days","kind":"augment"},{"name":"Team Building","kind":"augment"}],"title":"Senna Reroll","pace":"reroll3","paceLabel":"3","core":["Infinity Edge","Last Whisper","Gargoyle Stoneplate"],"roster":[{"unit":"da_braum19","position":3,"items":["DA_Crownguard","DA_GargoyleStoneplate","DA_WarmogsArmor"],"role":"Primary Carry"},{"unit":"da_galio19","position":16,"items":[],"role":""},{"unit":"da_akali_truedamage19","position":17,"items":[],"role":""},{"unit":"da_illaoi19","position":18,"items":[],"role":""},{"unit":"da_ekko19","position":19,"items":[],"role":"Secondary Carry"},{"unit":"da_senna19","position":21,"items":["DA_Deathblade","DA_InfinityEdge","DA_BlueBuff"],"role":"Primary Carry"},{"unit":"da_lucian19","position":22,"items":["DA_SpearOfShojin","DA_LastWhisper","DA_RedBuff"],"role":"Secondary Carry"},{"unit":"da_ezreal19","position":27,"items":[],"role":""}],"family":"flow","credit":"Bàn Illbeats của TFT Flow. Chọn nhánh Illbeats ở trang nguồn. Các điều kiện của bàn Amumu được ghi trên bàn đó."},
  {"id":"academy-swiftstriker-graves","tier":"A","family":"academy","pace":"fast8","emblems":{"Graves":"Swiftstriker"},"conditions":[{"kind":"emblem","name":"Swiftstriker Emblem"}],"roster":[
    {"unit":"da_locke19","position":2,"star":2,"items":[]},
    {"unit":"da_pyke19","position":7,"star":2,"items":["DA_ThiefsGloves"]},
    {"unit":"da_zac19","position":1,"star":1,"items":["DA_ProtectorsVow","DA_WarmogsArmor","DA_Evenshroud"]},
    {"unit":"da_kayle19","position":21,"star":2,"items":["DA_RedBuff"]},
    {"unit":"da_olaf19","position":6,"star":2,"items":[]},
    {"unit":"da_yorick19","position":5,"star":2,"items":[]},
    {"unit":"da_graves19","position":15,"star":1,"items":["DA_HandOfJustice","DA_Swiftstriker19_Emblem","DA_EdgeOfNight"]},
    {"unit":"da_taric19","position":16,"star":2,"items":[]}
  ]},
  {"id":"academy-vayne-graves","tier":"A","family":"academy","pace":"fast8","conditions":[{"kind":"augment","name":"Gilded Steel"},{"kind":"augment","name":"Focused Fire"}],"roster":[
    {"unit":"da_gnar19","position":21,"star":2,"items":[]},
    {"unit":"da_vayne19","position":27,"star":2,"items":["DA_GuinsoosRageblade","DA_KrakensFury","DA_LastWhisper"]},
    {"unit":"da_taric19","position":12,"star":2,"items":[]},
    {"unit":"da_zac19","position":5,"star":2,"items":["DA_ProtectorsVow","DA_GargoyleStoneplate","DA_SunfireCape"]},
    {"unit":"da_yorick19","position":4,"star":2,"items":[]},
    {"unit":"da_graves19","position":19,"star":2,"items":["DA_SteraksGage","DA_HandOfJustice","DA_StrikersFlail"]},
    {"unit":"da_pyke19","position":18,"star":2,"items":[]},
    {"unit":"da_olaf19","position":10,"star":2,"items":[]}
  ]},
  {"id":"academy-vayne-juggernauts","tier":"A","family":"academy","pace":"fast8","conditions":[{"kind":"augment","name":"Boxing Lessons"},{"kind":"augment","name":"Hold the Line"}],"roster":[
    {"unit":"da_gnar19","position":21,"star":2,"items":[]},
    {"unit":"da_olaf19","position":0,"star":2,"items":[]},
    {"unit":"da_braum19","position":1,"star":2,"items":[]},
    {"unit":"da_draven19","position":25,"star":2,"items":["DA_LastWhisper"]},
    {"unit":"da_yorick19","position":3,"star":2,"items":[]},
    {"unit":"da_vayne19","position":26,"star":2,"items":["DA_GuinsoosRageblade","DA_InfinityEdge","DA_KrakensFury"]},
    {"unit":"da_zac19","position":4,"star":2,"items":["DA_ProtectorsVow","DA_GargoyleStoneplate","DA_Crownguard"]},
    {"unit":"da_pyke19","position":23,"star":2,"items":[]},
    {"unit":"da_twistedfate19","position":27,"star":2,"items":[]}
  ]},
  {"id":"academy-ashe-lulu","tier":"B","family":"academy","pace":"reroll2","reroll":["Ashe|Lulu|Annie"],"conditions":[{"kind":"augment","name":"Death by a Thousand Cuts"},{"kind":"augment","name":"Trade Sector"}],"roster":[
    {"unit":"da_taric19","position":8,"star":2,"items":[]},
    {"unit":"da_ziggs19","position":27,"star":2,"items":[]},
    {"unit":"da_annie19","position":3,"star":3,"items":["DA_GargoyleStoneplate","DA_Crownguard","DA_GargoyleStoneplate"]},
    {"unit":"da_ashe19","position":21,"star":3,"items":["DA_Deathblade","DA_LastWhisper","DA_InfinityEdge"]},
    {"unit":"da_lulu19","position":22,"star":3,"items":["DA_SpearOfShojin","DA_ArchangelsStaff","DA_BlueBuff"]},
    {"unit":"da_syndra19","position":14,"star":2,"items":[]}
  ]},
  {"id":"academy-ahri-kda","tier":"C","family":"academy","pace":"fast8","emblems":{"Garen":"K/DA"},"conditions":[{"kind":"emblem","name":"K/DA Emblem"},{"kind":"augment","name":"K/DA Crown"},{"kind":"augment","name":"Caster Apprentice"}],"roster":[
    {"unit":"da_lillia19","position":10,"star":1,"items":[]},
    {"unit":"da_neeko19","position":22,"star":2,"items":[]},
    {"unit":"da_gragas19","position":9,"star":1,"items":[]},
    {"unit":"da_evelynn19","position":26,"star":3,"items":["DA_JeweledGauntlet","DA_RabadonsDeathcap"]},
    {"unit":"da_kaisa19","position":27,"star":3,"items":["DA_GuinsoosRageblade","DA_KrakensFury"]},
    {"unit":"da_garen19","position":11,"star":1,"items":["DA_KDA19_Emblem"]},
    {"unit":"da_19_ahri","position":21,"star":1,"items":["DA_SpearOfShojin","DA_JeweledGauntlet","DA_VoidStaff"]},
    {"unit":"da_leona19","position":3,"star":1,"items":["DA_WarmogsArmor","DA_ProtectorsVow","DA_GargoyleStoneplate"]},
    {"unit":"da_akalikda19","position":14,"star":1,"items":["DA_EdgeOfNight","DA_RedBuff","DA_InfinityEdge"]}
  ]},
  {"id":"academy-true-damage-cashout","tier":"C","family":"academy","pace":"fast8","conditions":[{"kind":"augment","name":"Pain into Passion"},{"kind":"augment","name":"Upward Mobility"}],"roster":[
    {"unit":"da_kennen19","position":6,"star":2,"items":[]},
    {"unit":"da_qiyana19","position":13,"star":2,"items":[]},
    {"unit":"da_ekko19","position":5,"star":2,"items":[]},
    {"unit":"da_yone19","position":2,"star":2,"items":["DA_ThiefsGloves"]},
    {"unit":"da_yasuo19","position":0,"star":2,"items":["DA_InfinityEdge","DA_SteraksGage","DA_Bloodthirster"]},
    {"unit":"da_yorick19","position":1,"star":2,"items":["DA_Evenshroud","DA_ProtectorsVow","DA_SpiritVisage"]},
    {"unit":"da_akali_truedamage19","position":4,"star":1,"items":["DA_JeweledGauntlet","DA_HandOfJustice"]},
    {"unit":"da_pyke19","position":3,"star":2,"items":["DA_EdgeOfNight","DA_HandOfJustice"]}
  ]},
  {"id":"academy-kayn-katarina","tier":"C","family":"academy","pace":"reroll1","reroll":["Kayn|Katarina|Sett","Elise"],"conditions":[{"kind":"augment","name":"Early Learnings"},{"kind":"augment","name":"Missed Connections"}],"roster":[
    {"unit":"da_elise19","position":20,"star":3,"items":[]},
    {"unit":"da_katarina19","position":14,"star":3,"items":["DA_EdgeOfNight","DA_JeweledGauntlet","DA_HandOfJustice"]},
    {"unit":"da_kayn19","position":0,"star":3,"items":["DA_InfinityEdge","DA_SteraksGage","DA_HandOfJustice"]},
    {"unit":"da_sett19","position":7,"star":3,"items":["DA_GargoyleStoneplate","DA_SunfireCape","DA_Evenshroud"]},
    {"unit":"da_camille19","position":23,"star":1,"items":[]},
    {"unit":"da_nasus19","position":18,"star":1,"items":[]},
    {"unit":"da_briar19","position":21,"star":1,"items":[]},
    {"unit":"da_ksante19","position":19,"star":1,"items":[]}
  ]},
  {"id":"academy-xayah-flex","tier":"B","family":"academy","pace":"fast8","conditions":[{"kind":"augment","name":"Epic Rolldown"},{"kind":"augment","name":"Carve a Path"},{"kind":"augment","name":"Swordsmith"}],"roster":[
    {"unit":"da_illaoi19","position":3,"star":2,"items":[]},
    {"unit":"da_lucian19","position":22,"star":2,"items":["DA_LastWhisper"]},
    {"unit":"da_galio19","position":4,"star":2,"items":[]},
    {"unit":"da_yone19","position":27,"star":2,"items":[]},
    {"unit":"da_wukong19","position":2,"star":1,"items":["DA_WarmogsArmor","DA_ProtectorsVow","DA_GargoyleStoneplate"]},
    {"unit":"da_xayah19","position":21,"star":2,"items":["DA_BlueBuff","DA_InfinityEdge","DA_StrikersFlail"]},
    {"unit":"da_yuumi19","position":24,"star":2,"items":["DA_Morellonomicon","DA_SpearOfShojin","DA_VoidStaff"]},
    {"unit":"da_rell19","position":5,"star":2,"items":[]},
    {"unit":"da_smeech19","position":26,"star":2,"items":[]}
  ]},
);

window.PLAYBOOK.guides.push(...`
academy-senna-amumu~Senna · Amumu True Damage~AD~Senna|Amumu|Yasuo~Có nhiều Senna/Amumu hoặc bàn True Damage lên sao sớm. Chuẩn bị Shojin và Vô Cực Kiếm cho Senna.~Giữ Kennen, Qiyana và Senna, thêm Lillia cầm đồ tank. Dùng Mặt A với bàn thắng. Chỉ chọn Mặt B khi chủ động đi chuỗi thua và còn đủ máu.~Cấp 7 ở 4-1, roll lấy Senna 2★ và tank 2★. Nếu đang thua nặng, có thể lên 7 ở 3-5 để nâng bàn, nhận hũ rồi về Mặt A. Giữ vàng roll Senna và Amumu 3★ khi đủ bản.~Cấp 8 bày 5 True Damage với Yasuo và Akali. Dùng Qiyana đến khi kiếm đủ 320 Hào Nhoáng mở Akali True Damage. Cấp 9 thêm K’Sante để kích Vệ Sĩ hoặc Rell khi cần thêm chống chịu.~Cho Amumu đứng một mình hàng đầu, chừa trống các ô kề cạnh để nhận thêm kháng từ Emo. Yasuo cần cấp 7 và tổng 6★ từ các tướng True Damage hoặc Đồ Tể khác nhau. Khi có Tạo Tác Chùy Bạch Ngân, Senna dùng hai Shojin theo TFT Flow.~true-damage|emo-slayers|bardxophone
academy-swiftstriker-graves~Graves · Ấn Tốc Kích~AD~Graves|Zac|Kayle~Có Ấn Tốc Kích, đồ cận chiến cho Graves và đồ chống chịu cho Zac.~Chơi Beach Pop với Taric, Zoe và Renekton. Cho tướng cận chiến đã 2★ cầm hộ đồ Graves.~Cấp 7 mở Zac và Kayle. Cấp 8 roll Graves và Zac 2★, gắn Ấn Tốc Kích cho Graves để cùng Kayle và Locke bật mốc 3.~Cấp 9 thêm Zeri để lên 4 Tốc Kích. Dùng Swain thế Pyke để giữ Rock trong lúc chờ đạt điều kiện 85 vàng.~Đặt Zac lên trước chịu đòn. Graves đứng hàng ba phía gần nhạc cụ Beach Pop, có thể đổi cánh theo tuyến trước đối thủ.~juggernaut-graves|rock|academy-vayne-graves~Cần Ấn Tốc Kích cho Graves.
academy-vayne-graves~Vayne · Graves Dũng Sĩ~AD~Vayne|Graves|Zac~Có đồ tốc đánh cho Vayne, thêm đồ cận chiến cho Graves và chống chịu cho Zac.~Dùng Gnar với Olaf, Taric và Karthus. Gnar giữ đồ Vayne, ưu tiên bàn lên sao để giữ máu.~Cấp 7 hoàn thành nhiệm vụ Vayne và Zac. Cấp 8 tìm Vayne 2★, Graves 2★ và Zac 2★. Bàn này có 4 Dũng Sĩ, 3 Beach Pop, 3 Rock và 2 Xạ Thuật Sư.~Lên 9 thêm Twisted Fate nếu giữ Graves. Chọn bàn Flex 4 Xạ nếu đồ đánh xa nhiều hơn đồ đấu sĩ.~Nếu chưa đạt 85 vàng để mở Pyke, dùng Swain tạm để giữ 3 Rock. Đặt Graves sau Zac và gần nhạc cụ Beach Pop.~rock|beach-pop|illbeats-draven
academy-vayne-juggernauts~Vayne · 4 Xạ Thuật Sư Dũng Sĩ~AD~Vayne|Zac|Twisted Fate~Có hai bộ đồ đánh xa và đội Dũng Sĩ đã nâng. Hợp khi thiếu đồ cận chiến cho Graves.~Gnar giữ đồ với Olaf và Taric. Ghép đồ chống chịu để giữ chuỗi.~Cấp 7 mở Vayne và Zac, lên 8 roll hai quân này lên 2★. Giữ Gnar đến lúc đủ nhóm Xạ Thuật Sư.~Cấp 9 dùng Vayne, Gnar, Draven và Twisted Fate để kích 4 Xạ Thuật Sư. Zac cầm đồ tank, Draven hoặc Twisted Fate nhận đồ dư.~Cần mở Pyke để giữ 3 Rock trong bàn mẫu. Nếu đội yếu ở cấp 8, dùng vàng nâng tướng đang bày trước khi lên 9.~academy-vayne-graves|rock-trickshot|illbeats-draven
academy-samira-qiyana~Qiyana · Evelynn Ngoại Đạo~Hỗn hợp~Qiyana|Evelynn|Gragas~Có nhiều Qiyana, mở Evelynn sớm và đủ đồ cho hai chủ lực cận chiến cùng một bộ đồ tank.~Bày 3 tướng K/DA hoặc Ngoại Đạo khác nhau, ví dụ Lillia, Neeko và Qiyana, để mở Evelynn. Giữ Kennen, Qiyana, Ekko cho 3 True Damage. Chọn Mặt A khi bàn giữ được chuỗi thắng.~Lên 6 ở 3-2, roll Qiyana, Evelynn và Gragas lên 2★. Ưu tiên Qiyana 3★ ở cấp 6. Lên 7 để tìm Evelynn và Gragas 3★ nếu còn nhiều bản cần mua.~Cấp 8 chốt 4 Ngoại Đạo, 3 True Damage và 2 Vệ Sĩ. Cấp 9 thêm Pyke để lên 5 Ngoại Đạo khi đã kết thúc giao tranh với 85 vàng.~Cho Gragas đón đòn. Qiyana ưu tiên Áo Choàng Bóng Tối cùng hai Bàn Tay Công Lý. Evelynn dùng Nanh Nashor và đồ chí mạng phép. Nếu gặp Tạo Tác Chùy Bạch Ngân, dùng với Bùa Xanh và Áo Choàng Bóng Tối. Giữ máu bằng khung 2★ rồi chốt Qiyana và Gragas 3★ trước khi tính đường mở Pyke.~special-qiyana-rng|not-solo-evelynn|true-damage
academy-ashe-lulu~Ashe · Lulu Tốc Kích reroll~Hỗn hợp~Ashe|Lulu|Annie~Gặp nhiều Ashe, Lulu và Annie, đã có khung Beach Pop/Hyperpop. Ưu tiên đồ chống chịu cho Annie và đồ AD cho Ashe trước, rồi hoàn thiện mana/AP của Lulu.~Có thể mở Kobuko hoặc Ashe từ vòng quái đầu nếu đủ điều kiện. Trang bị hai món trên một quân Beach Pop để mở Ashe; dùng Ziggs và Kobuko tích lượt tung chiêu để mở Lulu.~Ở cấp 6 bày khung 3 Beach Pop, 2 Hyperpop và 2 Tốc Kích. Nâng hai chủ lực lên 2★ rồi roll phần vàng trên 50 khi đang giữ được máu.~Hoàn thành các chủ lực 3★ rồi lên cấp thêm Dũng Sĩ. Cấp 7 mở Zac bằng năm quân Beach Pop hoặc Dũng Sĩ khác nhau; cấp 8 thêm Yorick. Lõi trang bị giúp đủ ba món cho cả Ashe, Annie và Lulu.~Annie giữ đồ tank và lên 3★ khi có đủ bản. Nếu Ashe bị tranh mạnh, giữ Lulu và khung đã nâng rồi tìm đường xoay.~illbeats-ashe|hyperpop-reroll|beach-pop
academy-ahri-kda~Ahri · Akali K/DA dọc~AP~Ahri|Akali (K/DA)|Leona~Có dàn K/DA lên sao sớm và bộ đồ mana, SMPT cho Ahri. Ấn K/DA giúp bàn chạm mốc lớn.~Giữ Lillia, Neeko, Gragas để bật K/DA. Neeko cầm đồ phép tạm, mua Evelynn khi mở được.~Cấp 8 roll Ahri 2★ và Leona 2★. Đếm tổng sao K/DA để mở Akali. Đuổi Evelynn hoặc Kai’Sa 3★ khi đã có nhiều bản và đồ phù hợp.~Lên 9 dùng Garen để nối Biên Đạo với Ahri. Mẫu này gắn Ấn K/DA lên Garen và cho Akali cầm đồ sát thương cận chiến.~Nếu đã mở Akali True Damage, dùng chủ lực thứ hai theo quân đang lên sao. Chỉ dồn vàng vào các mốc 3★ khả thi.~kda-flex-duo|k-da-reroll|choreographer-ahri
academy-true-damage-cashout~Yasuo · Akali True Damage nổ hũ~AD~Yasuo|Akali True Damage|Yorick~Có 3 True Damage sớm, đồ đấu sĩ và đủ máu để tích Hào Nhoáng.~Kennen, Qiyana và Ekko làm nền. Khi bàn mạnh, dùng mặt A lấy chuỗi thắng. Chọn mặt B nếu cần tích qua chuỗi thua.~Cấp 7 nuôi tổng sao True Damage hoặc Đồ Tể để mở Yasuo. Lấy hũ khi cần vàng để nâng hàng trước và chủ lực.~Cấp 8 giữ 5 True Damage với Yasuo và Akali, thêm Yone, Yorick, Pyke. Yorick giữ đồ tank, Pyke dùng đồ đấu sĩ dư.~Akali cần tích đủ Hào Nhoáng và Pyke cần 85 vàng cuối giao tranh. Giữ Senna hoặc quân 2★ trong lúc chờ điều kiện.~true-damage|cn-true-heartsteel|emo-slayers
academy-kayn-katarina~Kayn · Katarina reroll~Hỗn hợp~Kayn|Katarina|Sett~Có nhiều bản Kayn, Katarina hoặc Sett đầu trận. Có đồ đánh gần và hồi phục.~Chơi Kayn, Katarina, Sett và Elise. Giữ vàng mua bản sao và lên bàn bằng quân 2★.~Có thể roll bớt ở cấp 4 vòng 3-1 khi nhiều đôi. Sau đó roll ở cấp 5 để tìm Kayn, Katarina và Sett 3★.~Khi đã xong chủ lực, lên cấp bổ sung Camille, Nasus, Briar và K’Sante theo các ô còn thiếu.~Nếu Elise lên 3★ trước, có thể dùng Elise cầm đồ tank. Đưa hai đấu sĩ lệch cánh khi đối thủ có sát thương diện rộng.~punch-line-sett|emo-slayers|heartsteel-flex
academy-karthus-juggernaut~Karthus · Annie Dũng Sĩ~AP~Karthus|Annie|Seraphine~Có nhiều Karthus và Annie, đồ AP và chống chịu. Nhánh chính dùng Seraphine.~Roll 4 lần trước chợ 2-4 để mở Seraphine. Có thể dùng Zoe cầm đồ đến khi Karthus 2★.~Cấp 6 vòng 3-2 bày Karthus, Annie, Seraphine, Gragas, Olaf và Taric. Roll Karthus và Annie 2★ rồi dùng vàng dư tìm bản 3★. Giữ Seraphine nếu ra đều.~Cấp 7 thêm Yorick để mở Zac. Cấp 8 thêm Zac và thay Taric bằng Braum khi có Braum 2★, hoặc giữ Taric nếu sắp lên 3★. Cấp 9 thêm Graves nếu đang dùng Taric để bật 3 Beach Pop.~Karthus ưu tiên Shojin, Găng Bảo Thạch và Diệt Khổng Lồ. Annie chống chịu. Seraphine dùng Trượng Hư Vô và Quỷ Thư, có thể cầm Đá Hắc Hóa. Lỡ hạn Seraphine thì chuyển sang nhánh Zoe.~good-collab-karthus|axe-crescendo-olaf|malzahar-reroll-3
academy-xayah-flex~Xayah · Ngộ Không Jazz~Hỗn hợp~Xayah|Ngộ Không|Yuumi~Có khung giữ máu tốt với đồ AD, tìm Xayah sớm để mở Ngộ Không trước khi roll lớn.~Dùng khởi đầu AD đã nâng với nhiều kiếm. Samira giữ Shojin và Vô Cực; Nasus và Renata giúp tích mở Thresh nếu cần xoay Jhin về sau.~Lên 6 ở 3-2, lên 7 ở 3-5 nếu kinh tế cho phép. Bày Xayah ngay khi mua được để đồng minh tích đủ 25.000 sát thương mở Ngộ Không.~Roll cấp 8 lấy Xayah 2★ và Ngộ Không 2★. Lên 9 thêm Kayn vào ô còn trống để kích Đồ Tể và đủ 9 hệ. Khi mua được Smeech, thay Kayn bằng Smeech để kích 3 Jazz.~Yuumi dùng đồ hiệu ứng. Nếu đã mở Thresh, có thể đổi Yuumi sang Jhin và Illaoi sang Thresh để bật Cổ Điển. Không ép 4 Cổ Phong khi chưa mở Janna và Lee Sin; khung 2 Cổ Phong với Ngộ Không vẫn chơi được.~gu-feng|cn-gu-feng-jazz|classical-jhin
`.trim().split("\n"));

// Current Flow boards; updated is the article timestamp, not the fetch time (15/12/2026).
for (const {id,...review} of [{"id":"beach-pop","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Beach Pop","updated":"2026-11-30T04:56:23+00:00","url":"https://tftflow.com/composition/set19/beach-pop"},{"id":"zeri-fast-9","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"A","title":"Zeri Fast 9","updated":"2026-12-07T18:49:11+00:00","url":"https://tftflow.com/composition/set19/zeri-fast-9"},{"id":"punch-line-sett","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Punch Line Sett","updated":"2026-12-03T09:32:31+00:00","url":"https://tftflow.com/composition/set19/punch-line-sett"},{"id":"choreographer-ahri","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"A","title":"Choreographer Ahri","updated":"2026-12-03T08:46:51+00:00","url":"https://tftflow.com/composition/set19/choreographer-ahri"},{"id":"renata-bodyguards","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"C","title":"Renata Bodyguards","updated":"2026-12-13T15:38:01+00:00","url":"https://tftflow.com/composition/set19/renata-bodyguards"},{"id":"dancin-n-prancin-lillia","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Dancin' n' Prancin' Lillia","updated":"2026-12-07T02:39:05+00:00","url":"https://tftflow.com/composition/set19/dancin-n-prancin-lillia"},{"id":"k-da-reroll","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"K/DA Reroll","updated":"2026-12-05T22:44:25+00:00","url":"https://tftflow.com/composition/set19/k-da-reroll"},{"id":"bite-marks-elise","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Bite Marks Elise","updated":"2026-12-02T05:21:57+00:00","url":"https://tftflow.com/composition/set19/bite-marks-elise"},{"id":"classical-jhin","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"A","title":"Classical Jhin","updated":"2026-12-07T03:04:20+00:00","url":"https://tftflow.com/composition/set19/classical-jhin"},{"id":"ionic-jazz","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Ionic Jazz","updated":"2026-12-05T13:50:21+00:00","url":"https://tftflow.com/composition/set19/ionic-jazz"},{"id":"draven-viego","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Draven Viego","updated":"2026-11-25T20:37:47+00:00","url":"https://tftflow.com/composition/set19/draven-viego"},{"id":"emo-slayers","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Emo Slayers","updated":"2026-12-02T19:15:43+00:00","url":"https://tftflow.com/composition/set19/emo-slayers"},{"id":"illbeats-draven","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Illbeats Draven","updated":"2026-11-29T21:22:12+00:00","url":"https://tftflow.com/composition/set19/illbeats-draven"},{"id":"encore-ezreal","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"C","title":"Encore Ezreal","updated":"2026-11-25T17:47:45+00:00","url":"https://tftflow.com/composition/set19/encore-ezreal"},{"id":"axe-crescendo-olaf","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Axe Crescendo Olaf","updated":"2026-11-30T20:08:56+00:00","url":"https://tftflow.com/composition/set19/axe-crescendo-olaf"},{"id":"alistar-aurora","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Alistar Aurora","updated":"2026-11-29T23:03:11+00:00","url":"https://tftflow.com/composition/set19/alistar-aurora"},{"id":"malzahar-reroll-3","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Malzahar Reroll","updated":"2026-12-09T06:37:34+00:00","url":"https://tftflow.com/composition/set19/malzahar-reroll-3"},{"id":"hyperpop-reroll","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Hyperpop Reroll","updated":"2026-12-07T03:16:26+00:00","url":"https://tftflow.com/composition/set19/hyperpop-reroll"},{"id":"hes-electric-kennen","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"C","title":"He's Electric Kennen","updated":"2026-12-09T09:12:32+00:00","url":"https://tftflow.com/composition/set19/hes-electric-kennen"},{"id":"ionic-spark","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"C","title":"Ionic Spark","updated":"2026-12-14T10:03:34+00:00","url":"https://tftflow.com/composition/set19/ionic-spark"},{"id":"gu-feng","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Gu Feng","updated":"2026-12-05T02:26:36+00:00","url":"https://tftflow.com/composition/set19/gu-feng"},{"id":"rock","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Rock","updated":"2026-12-03T10:04:08+00:00","url":"https://tftflow.com/composition/set19/rock"},{"id":"trickshot-draven","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Trickshot Draven","updated":"2026-11-27T21:12:19+00:00","url":"https://tftflow.com/composition/set19/trickshot-draven"},{"id":"lifeguard-on-duty-renekton","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Lifeguard on Duty Renekton","updated":"2026-12-09T06:33:16+00:00","url":"https://tftflow.com/composition/set19/lifeguard-on-duty-renekton"},{"id":"jazz-kayle","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Jazz Kayle","updated":"2026-11-29T20:08:47+00:00","url":"https://tftflow.com/composition/set19/jazz-kayle"},{"id":"pentakill","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"C","title":"Pentakill","updated":"2026-11-24T21:29:54+00:00","url":"https://tftflow.com/composition/set19/pentakill"},{"id":"tibbers-i-cant-see-the-stage","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"C","title":"Tibbers! I Can't See the Stage","updated":"2026-11-24T17:17:43+00:00","url":"https://tftflow.com/composition/set19/tibbers-i-cant-see-the-stage"},{"id":"academy-senna-amumu","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Senna Reroll","updated":"2026-12-07T02:59:21+00:00","url":"https://tftflow.com/composition/set19/senna-reroll-4"},{"id":"academy-samira-qiyana","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Renegade Reroll","updated":"2026-12-10T23:59:23+00:00","url":"https://tftflow.com/composition/set19/renegade-reroll"},{"id":"academy-karthus-juggernaut","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"C","title":"Karthus Reroll","updated":"2026-12-06T00:58:10+00:00","url":"https://tftflow.com/composition/set19/karthus-reroll"},{"id":"edm-jax","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"A","title":"Jax Seraphine Reroll","updated":"2026-12-11T17:18:29+00:00","url":"https://tftflow.com/composition/set19/jax-seraphine-reroll"},{"id":"juggernaut-ashe-2","kind":"flow","name":"TFT Flow","patch":"19.1c","tier":"B","title":"Juggernaut Ashe","updated":"2026-12-12T11:34:54+00:00","url":"https://tftflow.com/composition/set19/juggernaut-ashe-2"}]) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push(review);
}

// Additional distinct 19.1c frames; existing Mel/Yuumi IDs are reused.
window.PLAYBOOK.extra.push(
  {"id":"academy-classic-rock","tier":"B","family":"academy","pace":"fast8","url":"https://tftacademy.com/tierlist/comps/set-19-classic-rock","roster":[
    {"unit":"da_varus19","position":21,"star":1,"items":[]},
    {"unit":"da_samira19","position":23,"star":1,"items":[]},
    {"unit":"da_jhin19","position":27,"star":1,"items":["DA_Deathblade","DA_InfinityEdge","DA_LastWhisper"]},
    {"unit":"da_thresh19","position":4,"star":1,"items":["DA_SpiritVisage","DA_Crownguard","DA_GargoyleStoneplate"]},
    {"unit":"da_vayne19","position":26,"star":1,"items":["DA_GuinsoosRageblade","DA_KrakensFury","DA_KrakensFury"]},
    {"unit":"da_pyke19","position":24,"star":1,"items":[]},
    {"unit":"da_vladimir19","position":18,"star":1,"items":["DA_VoidStaff","DA_Morellonomicon","DA_AdaptiveHelm"]},
    {"unit":"da_swain19","position":16,"star":1,"items":[]}
  ]},
  {"id":"academy-kayle-juggernauts","tier":"C","family":"academy","pace":"fast8","url":"https://tftacademy.com/tierlist/comps/set-19-ap-juggs-kayle","roster":[
    {"unit":"da_jax19","position":20,"star":2,"items":[]},
    {"unit":"da_braum19","position":2,"star":2,"items":[]},
    {"unit":"da_yorick19","position":0,"star":2,"items":[]},
    {"unit":"da_kayle19","position":27,"star":2,"items":["DA_GuinsoosRageblade","DA_HextechGunblade","DA_ArchangelsStaff"]},
    {"unit":"da_zac19","position":5,"star":2,"items":["DA_SunfireCape","DA_IonicSpark","DA_ProtectorsVow"]},
    {"unit":"da_vi19","position":4,"star":2,"items":["DA_ThiefsGloves"]},
    {"unit":"da_annie19","position":1,"star":2,"items":[]},
    {"unit":"da_olaf19","position":3,"star":2,"items":[]}
  ]}
);
for (const [id,slug,title,tier,updated] of [
  ["academy-classic-rock","set-19-classic-rock","Classic Rock","B","2026-12-14T19:01:45.807Z"],
  ["academy-kayle-juggernauts","set-19-ap-juggs-kayle","AP Juggs (Kayle)","C","2026-12-14T18:52:35.898Z"],
  ["cn-mel-arcanist","set-19-r-and-b-arcanist","R&B Arcanist","B","2026-12-14T19:02:00.523Z"],
  ["juggernatu-is-back","set-19-ap-juggs-yuumi","AP Juggs (Yuumi)","C","2026-12-14T18:52:37.182Z"],
  ["not-solo-evelynn","set-19-kda-eve-kaisa","K/DA Kai'Sa","B","2026-12-14T19:02:00.566Z"]
]) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({kind:"academy",name:"TFT Academy",patch:"19.1c",title,tier,updated,url:"https://tftacademy.com/tierlist/comps/"+slug});
}
window.PLAYBOOK.guides.push(...`
academy-classic-rock~Jhin · Vayne Cổ Điển Rock~AD~Jhin|Vayne|Thresh~Có hai bộ AD cho Jhin và Vayne, cùng tank Cổ Điển đã nâng. Không cần Ấn để dùng bàn mẫu.~Samira giữ đồ Jhin. Dùng Nasus và Renata giữ máu, tích quân Cổ Điển để mở Thresh.~Cấp 7 đạt tổng 5 sao trên các tướng Rock hoặc Xạ Thuật Sư khác nhau để mở Vayne. Tích tiền kết thúc một giao tranh với 85 vàng để mở Pyke rồi mới roll lớn.~Cấp 8 dùng Varus, Samira, Jhin, Thresh, Vayne, Pyke, Vladimir và Swain. Ưu tiên Jhin, Vayne và Thresh 2★. Bàn bật 4 Cổ Điển, 4 Rock, 2 Xạ Thuật Sư và 2 Encore.~Thresh đứng đón đòn, Swain đứng lệch phía sau. Tách Jhin và Vayne sang hai cánh khi gặp sát thương diện rộng. Chưa mở Pyke thì dùng một tank 2★, chấp nhận giảm từ 4 xuống 3 Rock.~classical-jhin|academy-vayne-graves|rock
academy-kayle-juggernauts~Kayle · 6 Dũng Sĩ~AP~Kayle|Zac|Vi~Có Cuồng Đao và đồ AP, mở Kayle/Zac đúng nhịp. Dàn Dũng Sĩ đã lên sao để kéo dài giao tranh.~Dùng Annie, Olaf và quân Pentakill hoặc Beach Pop đã nâng. Ziggs hay Zoe giữ đồ AP, tank 2★ cầm đồ Zac.~Cấp 7 bày bốn quân Pentakill hoặc Tốc Kích khác nhau mở Kayle; bày năm quân Beach Pop hoặc Dũng Sĩ khác nhau mở Zac. Giữ Dũng Sĩ đã nâng để thay dần khi tìm được các quân đắt tiền.~Cấp 8 dùng Jax, Braum, Yorick, Kayle, Zac, Vi, Annie và Olaf. Roll Kayle cùng Zac 2★ và hoàn thiện 6 Dũng Sĩ. Cấp 9 thêm Zeri theo nguồn để có 3 Tốc Kích, hoặc Vladimir nếu cần thêm Pháp Sư.~Kayle cầm Cuồng Đao, Kiếm Súng và Quyền Trượng Thiên Thần; Zac dùng đồ giảm hồi máu, giảm kháng phép và Lời Thề. Vi nhận đồ AD dư. Vi là tướng 5 vàng: chưa tìm được thì dùng tank 2★ tạm, chấp nhận chưa đủ 6 Dũng Sĩ.~jazz-kayle|pentakill|juggernatu-is-back
`.trim().split("\n"));

// Retain the dated reference for the existing natural Heartsteel frame.
// Academy's new B grade is stored above as the Leona-emblem variant.
window.PLAYBOOK.tierReviews["heartsteel-flex"].push({
  kind:"academy",name:"TFT Academy",patch:"19.1c",tier:"C",updated:"2026-12-10T21:06:29.622Z",
  title:"Heartsteel · bản ghi trước 14/12",scope:"Đánh giá cũ; B mới dành cho nhánh Ấn Heartsteel trên Leona",
  url:"https://tftacademy.com/tierlist/comps/set-19-heartsteel",
});


// Academy’s 4 Xạ Thuật Sư board keeps the same Draven/Kai’Sa reroll core.
const academyDravenKaiSa19_2b = {
  kind:"academy",name:"TFT Academy",patch:"19.2b",tier:"S",updated:"2026-12-25T04:02:57.214Z",
  title:"Draven Kai’Sa",variant:"4 Xạ Thuật Sư với Twisted Fate",
  url:"https://tftacademy.com/tierlist/comps/set-19-draven-kaisa"
};
(window.PLAYBOOK.tierReviews["illbeats-draven"] ||= []).push(academyDravenKaiSa19_2b);
window.PLAYBOOK.flowBoards ||= {};
window.PLAYBOOK.flowBoards["illbeats-draven"] = {boards:[
  {
    key:"illbeats",label:"Draven · Kai’Sa Illbeats",carries:"Draven|Kai'Sa|Braum",
    board:"Braum@3:Crownguard,GargoyleStoneplate,WarmogsArmor|Swain@8|Olaf@12|Illaoi@13|Draven@21:InfinityEdge,StrikersFlail,BlueBuff|Kai'Sa@22:GuinsoosRageblade,LastWhisper,RedBuff|Yuumi@25|Vayne@27"
  },
  {
    key:"twisted-fate",label:"4 Xạ Thuật Sư · Twisted Fate",carries:"Draven|Kai'Sa|Braum",
    tier:academyDravenKaiSa19_2b.tier,tierReview:academyDravenKaiSa19_2b,
    stars:{Braum:3,Draven:3,"Kai'Sa":3,"Twisted Fate":1},
    board:"Illaoi@1|Swain@2|Olaf@3|Braum@4:GargoyleStoneplate,Crownguard,ProtectorsVow|Vayne@21|Kai'Sa@25:GuinsoosRageblade,KrakensFury,LastWhisper|Draven@26:InfinityEdge,SpearOfShojin,Deathblade|Twisted Fate@27",
    signal:"Dùng chung khung reroll Draven và Braum. Đổi Yuumi sang Twisted Fate để bật 4 Xạ Thuật Sư khi có đủ Vayne và hai chủ lực.",
    late:"Giữ Draven và Braum 3★ làm mục tiêu chính. Tìm Kai’Sa 3★ nếu đã có nhiều bản. Ở cấp 8 thêm Vayne và Twisted Fate để đủ 4 Xạ Thuật Sư. Dồn đồ chống chịu cho Braum rồi mới chia đồ đánh xa cho Kai’Sa."
  }
]};

// Set 19 Live tier reviews. Keep source edit dates for substantive guide changes.
const live19_2TierSources = {
  academy:["TFT Academy","19.2b","https://tftacademy.com/tierlist/comps/"],
  casita:["La Casita","19.2b","https://lacasitadeltft.com/en/tierlist/comps/19/"],
  flow:["TFT Flow","19.2","https://tftflow.com/composition/set19/"],
  tftflex:["TFT Flex","19.2","https://tftflex.com/en/meta/set-19/"]
};
for (const [id,kind,slug,title,tier,updated,variant] of [
  ["academy-samira-qiyana","academy","set-19-samira-qiyana","Renegade Reroll","S","2026-12-23T15:24:52.600Z"],
  ["edm-jax","academy","set-19-jaxdd","JAXDD","A","2026-12-23T07:43:36.568Z"],
  ["rb-jazz-mel-locke-duo","academy","set-19-backstage-access","Backstage Access","A","2026-12-20T09:23:24.046Z"],
  ["alistar-aurora","academy","set-19-backstage-access","Backstage Access","A","2026-12-20T09:23:24.046Z","Khung Backstage Access của Academy có Mel và Pyke"],
  ["malou-ahri","academy","set-19-ahri-yuumi","Ahri Yuumi","A","2026-12-20T09:23:24.046Z"],
  ["academy-ashe-lulu","academy","set-19-ashe-lulu","Ashe Lulu","B","2026-12-25T04:02:57.492Z"],
  ["academy-vayne-graves","academy","set-19-vayne-graves","Vayne Graves","A","2026-12-20T09:23:24.361Z"],
  ["ionic-jazz","academy","set-19-ionic-spazz","Jazz Jinx Yuumi","B","2026-12-23T07:43:36.678Z"],
  ["ionic-spark","academy","set-19-ionic-spark","Ionic Spark","B","2026-12-20T09:23:24.156Z","Khung dùng K’Sante thay Leona"],
  ["classical-jhin","academy","set-19-jhin-flex","Jazz Jhin","B","2026-12-20T09:23:24.155Z","Bàn cấp 8, thêm Smeech để đủ khung cấp 9"],
  ["heartsteel-flex","academy","set-19-heartsteel","Heartsteel Aphelios","B","2026-12-23T15:31:06.830Z"],
  ["zeri-fast-9","academy","set-19-goth-baddie","Goth Baddie","B","2026-12-20T09:23:24.285Z"],
  ["beach-pop","academy","set-19-beach-rock","Beach Beats","B","2026-12-20T09:23:24.416Z","Nhánh Beach Pop có Zoe và Taliyah cùng Illaoi–Yuumi"],
  ["k-da-reroll","academy","set-19-kda-reroll","K/DA RE/ROLL","C","2026-12-23T15:23:54.459Z"],
  ["malzahar-reroll-3","academy","set-19-malzahar-prodigy","Malzahar Prodigy","B","2026-12-20T09:23:24.397Z","Nhánh có Amumu"],
  ["academy-xayah-flex","academy","set-19-xayah-flex","Xayah Flex","B","2026-12-23T07:43:36.644Z"],
  ["academy-senna-amumu","academy","set-19-sad-senna","Sad Senna","B","2026-12-20T09:23:24.390Z"],
  ["emo-slayers","academy","set-19-slayer-viego","Slayer Viego","B","2026-12-20T09:23:24.393Z"],
  ["im-a-dj","academy","set-19-sona-max-cap","Sona Max Cap","B","2026-12-23T21:21:43.074Z","Bàn Sona có ba Rakan và khung riêng"],
  ["hyperpop-reroll","academy","set-19-hyperpop-reroll","Hyperpop Reroll","C","2026-12-20T09:23:24.352Z","Bàn 7 tướng, thêm Garen ở cấp 8"],
  ["bardxophone","academy","set-19-sad-sax","Sad Sax","B","2026-12-20T09:23:24.415Z"],
  ["pentakill","academy","set-19-chordekaiser","Chordekaiser","C","2026-12-20T09:23:24.345Z","Mordekaiser Biên Đạo với Nidalee ở cấp 8"],
  ["academy-true-damage-cashout","academy","set-19-gu-damage","True Damage Cashout","C","2026-12-20T09:23:24.390Z"],
  ["encore-ezreal","academy","set-19-lucian-ez","Encore Ezreal","C","2026-12-20T09:23:24.378Z"],
  ["academy-ahri-kda","academy","set-19-firestarter","FIRE/STARTER","C","2026-12-20T09:23:24.386Z"],
  ["academy-kayn-katarina","academy","set-19-kaynarina","Kaynarina","C","2026-12-20T09:23:24.431Z"],
  ["rock","academy","set-19-rock-idol","Rock Idol","C","2026-12-20T09:23:24.377Z","Bàn Rock có Ấn Rock cho Nunu ở cấp 9"],
  ["academy-karthus-juggernaut","academy","set-19-jugg-karthus","Karthus Juggs","C","2026-12-20T09:23:24.326Z"],
  ["juggernatu-is-back","academy","set-19-ap-juggs-yuumi","AP Juggs","C","2026-12-23T07:43:36.678Z"],
  ["kda-flex-duo","academy","set-19-foxtrot-ahri","Foxtrot Ahri","C","2026-12-23T07:43:36.673Z","Bàn cấp 9 có Viego thay Dr. Mundo"],
  ["gu-feng","academy","set-19-gu-feng","BEAST Gu Feng","X","2026-12-20T09:23:24.156Z","Nhánh tình huống Cổ Phong"],
  ["aphelios-choreographer","academy","set-19-max-cap-aphelios","Max Cap Aphelios","B","2026-12-23T07:43:36.678Z","Bàn cấp 9 có Rell thay Ahri"],
  ["not-solo-evelynn","academy","set-19-kda-eve-kaisa","100% Chance of Slay","X","2026-12-24T01:05:56.993Z","Cần lõi 100% Chance of Slay"],
  ["hes-electric-kennen","academy","set-19-hes-electric-kennen","He's Electric Kennen","X","2026-12-20T09:23:24.211Z","Nhánh True Damage của lõi Kennen"],
  ["lifeguard-on-duty-renekton","academy","set-19-lifeguard-on-duty-renekton","Lifeguard on Duty Renekton","X","2026-12-20T09:23:24.413Z","Đội hình cần lõi anh hùng"],
  ["dancin-n-prancin-lillia","academy","set-19-dancin-n-prancin-lillia","Dancin N Prancin Lillia","X","2026-12-20T09:23:24.415Z","Đội hình cần lõi anh hùng"],
  ["axe-crescendo-olaf","academy","set-19-axe-crescendo-olaf","Axe Crescendo Olaf","X","2026-12-20T09:23:24.404Z","Đội hình cần lõi anh hùng"],
  ["punch-line-sett","academy","set-19-punch-line-sett","Punch Line Sett","X","2026-12-20T09:23:24.434Z","Đội hình cần lõi anh hùng"],
  ["bite-marks-elise","academy","set-19-bite-marks-elise","Bite Marks Elise","X","2026-12-20T09:23:24.386Z","Đội hình cần lõi anh hùng"],
  ["tibbers-i-cant-see-the-stage","academy","set-19-tibbers-i-cant-see-the-stage-annie","Tibbers, I Can't See the Stage Annie","X","2026-12-20T09:23:24.264Z","Đội hình cần lõi anh hùng"],
  ["pentakill","academy","set-19-pentakayle","PentaKayle","B","2026-12-20T09:23:24.046Z","Bàn cấp 8 có Ấn Pentakill trên Locke"],
  ["illbeats-ashe","academy","set-19-ashe-reroll","Ashe Strikers","C","2026-12-23T07:43:36.725Z","Nhánh Ashe Tốc Kích đã rời bảng meta TFT Academy"],
  ["draven-viego","academy","set-19-draven-viego","DIEGO","B","2026-12-20T09:23:24.035Z"],
  ["academy-vayne-juggernauts","academy","set-19-ad-juggs-vayne","Trickshot Juggs","A","2026-12-20T09:23:24.160Z"],
  ["classic-vladimir","academy","set-19-vlad-romance","Goth Vladdies","B","2026-12-20T09:23:24.378Z"],
  ["academy-swiftstriker-graves","academy","set-19-swiftstriker-graves","Swiftstriker Graves","B","2026-12-20T09:23:24.431Z"],
  ["ahri-lv8","academy","set-19-ahri-alune","Ahri Alune","B","2026-12-20T09:23:24.376Z"],
  ["data-vayne-rock-jazz","academy","set-19-jazz-vayne","Jazz Vayne","B","2026-12-20T09:23:24.185Z","Nhánh có Rell và Yone"],
  ["juggernaut-graves","academy","set-19-graves-juggs","ReneGraves","C","2026-12-20T09:23:24.164Z","Nhánh Ngoại Đạo có Samira, Evelynn và Aurora"],
  ["jazz-kayle","academy","set-19-jazz-pentakill","Swiftstriker Kayle","A","2026-12-20T09:23:24.037Z","Bàn cấp 8 chưa có Smeech; cấp 9 có thể thêm Smeech"],
  ["academy-samira-qiyana","casita","qiyana-special-rng-v1","RNG Qiyana Reroll","S","2026-12-20T11:45:16.275Z"],
  ["academy-vayne-graves","casita","graves-vayne","An expensive composition","S","2026-12-20T19:03:31.302Z"],
  ["jazz-kayle","casita","too-fast-kayle","Too fast Kayle","S","2026-12-20T19:03:35.861Z","Bàn có Rell thay Smeech"],
  ["ashe-lulu-juggernauts","casita","campfire-ashe","Campfire Ashe","A","2026-12-20T11:46:14.805Z","Thêm Taliyah cấp 9"],
  ["heartsteel-flex","casita","max-heartsteel","Max Heartsteel","A","2026-12-20T11:46:50.515Z","Nhánh Nunu cầm Ấn Heartsteel thay Ezreal"],
  ["bardxophone","casita","bardxophone","Bardxophone","B","2026-12-20T11:45:33.400Z"],
  ["pentakill","casita","legendary-nidalee-flex","Nidakaiser","B","2026-12-20T11:45:48.238Z","Mordekaiser Biên Đạo cấp 9 có Rell"],
  ["hyperpop-reroll","casita","ziggy-ziggs-seraphine","Ziggy-Ziggs Seraphine","C","2026-12-20T11:45:42.781Z","Bàn 8 tướng chưa có Nunu"],
  ["edm-jax","casita","edm-jax","JAXD","A","2026-12-18T22:55:19.770Z","Bàn cấp 9 thêm Zeri"],
  ["ahri-lv8","casita","ahri-alune","Ahri Alune","A","2026-12-16T12:14:17.560Z"],
  ["classical-jhin","casita","jazz-jhin-flex","Jazz Jhin Flex","A","2026-12-02T01:48:08.127Z"],
  ["im-a-dj","casita","im-a-dj","I'm a DJ!","A","2026-12-17T21:35:41.010Z","Bàn Sona có ba Rakan và khung riêng"],
  ["ionic-jazz","casita","jinx-jazz","Jazz Jinx","A","2026-12-17T22:19:53.288Z"],
  ["academy-classic-rock","casita","yummi-like-jhin","Classic Rock Jhin","B","2026-12-20T19:06:23.447Z"],
  ["kda-flex-duo","casita","kda-flex-duo","Jazz Ahri","B","2026-12-20T19:06:23.447Z","Bàn có Viego thay Dr. Mundo"],
  ["classic-vladimir","casita","classic-vladimir","Jazz Vlad Max Cap","B","2026-12-17T19:42:44.734Z"],
  ["renata-bodyguards","casita","bodyguard-jax","Renata Guards","C","2026-12-16T23:12:58.445Z","Khung cấp 7 có Tibbers"],
  ["illbeats-draven","casita","max-cap-draaaaven","Trick Shot Draven","A","2026-12-16T10:12:02.402Z","Nhánh 4 Xạ Thuật Sư cấp 9 có Yorick"],
  ["classical-jhin","flow","classical-jhin","Classical Jhin","B","2026-12-16T11:57:11+00:00"],
  ["heartsteel-flex","flow","heartsteel","Heartsteel","C","2026-12-16T12:29:23+00:00","Bàn cấp 9 kèm Mundo"],
  ["ionic-jazz","flow","ionic-jazz","Ionic Jazz","B","2026-12-05T13:50:21+00:00"],
  ["ionic-spark","flow","ionic-spark","Ionic Spark","B","2026-12-16T12:03:06+00:00"],
  ["academy-vayne-graves","flow","juggernaut-trickshots","Juggernaut Trickshots","A","2026-12-17T03:34:38+00:00","Cấp 9 thêm Twisted Fate vào khung Vayne Graves"],
  ["pentakill","flow","rb-pentakill","R&B Pentakill","B","2026-12-18T10:10:25+00:00","Bàn R&B Pentakill có Nidalee, Mel và Rell"],
  ["academy-samira-qiyana","flow","renegade-reroll","Renegade Reroll","A","2026-12-16T11:07:56+00:00"],
  ["rock","flow","rock","Rock","C","2026-12-18T17:09:46+00:00"],
  ["academy-senna-amumu","flow","senna-reroll-4","Senna Reroll","B","2026-12-07T02:59:21+00:00"],
  ["im-a-dj","flow","sona-max-cap","Sona Max Cap","A","2026-12-08T17:03:37+00:00"],
  ["zeri-fast-9","flow","zeri-fast-9","Zeri Fast 9","B","2026-12-16T12:08:03+00:00"],
  ["trickshot-draven","tftflex","draven-viego-kaisa-reroll","Draven và Kai’Sa","A","2026-12-20T06:09:04.011Z"],
  ["juggernatu-is-back","tftflex","juggernaut-ap-20261201","Dũng Sĩ AP","B","2026-12-19T12:17:27.444Z"],
  ["academy-ashe-lulu","tftflex","ashe-beach-pop-20261201","Ashe và Lulu","B","2026-12-20T14:22:06.431Z"],
  ["classical-jhin","tftflex","classical-jhin","Jhin Cổ Điển","B","2026-12-20T15:09:10.948Z"],
  ["zeri-fast-9","tftflex","zeri-fast-9-exodia","Zeri Fast 9","B","2026-12-20T08:12:42.512Z"],
  ["ionic-spark","tftflex","ionic-sparks-20261124","Jinx và Gwen Ionic Spark","C","2026-12-20T12:23:39.808Z"],
  ["academy-vayne-graves","tftflex","graves-beach-pop-20261124","Graves và Vayne","A","2026-12-20T04:02:36.722Z"],
]) {
  const [name,patch,base] = live19_2TierSources[kind];
  (window.PLAYBOOK.tierReviews[id] ||= []).push({kind,name,patch,title,tier,updated,variant,url:base + slug});
}

const mordekaiserNidaleeReview = window.PLAYBOOK.tierReviews.pentakill.find(review =>
  review.kind === "casita" && review.patch === "19.2b" && review.title === "Nidakaiser");
window.PLAYBOOK.flowBoards.pentakill.boards.push({
  key:"nidalee-rb",label:"Mordekaiser · Nidalee Biên Đạo",damage:"Hỗn hợp",
  carries:"Mordekaiser|Nidalee|Mel|Rell",tier:"B",tierReview:mordekaiserNidaleeReview,
  board:"Garen@0|Viego@1|Olaf@2|Yorick@3|Mordekaiser@20:Bloodthirster,GuinsoosRageblade,TitansResolve|Karthus@21|Nidalee@26:ThiefsGloves|Mel@27:VoidStaff,Morellonomicon,BlueBuff",
  signal:"Hợp khi có Cuồng Đao sớm, khung Pentakill đã lên sao và đủ vàng tìm tướng 5 vàng. Khung cấp 9 từ TFT Flow và La Casita.",
  early:"Dùng Gnar giữ Cuồng Đao, Viego cầm đồ cận chiến và tank đã nâng sao giữ máu. Giữ đủ các tướng Pentakill để nâng mốc sao.",
  mid:"Ở cấp 8, hoàn thành tổng 9 sao trên các quân Pentakill khác nhau để mở Mordekaiser. Ưu tiên Mordekaiser và hàng trước đủ mạnh rồi mới tính lên 9.",
  late:"Thêm Rell khi lên 9. Chuyển đồ chống chịu sang Rell nếu đã lên 2★. Mel cầm đồ giảm hồi máu và kháng phép, Nidalee nhận đồ phép dư hoặc Găng Đạo Tặc.",
  levelNine:{add:"Rell@4:Crownguard,GargoyleStoneplate,SpiritVisage",
    note:"Rell nhận đồ chống chịu. Ưu tiên Cuồng Đao và một món hồi phục cho Mordekaiser."}
});
