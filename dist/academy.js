"use strict";

// TFT Academy Set 19 tier list and linked variants, checked on 08/12/2026.
const academyReviews = [
  ["edm-jax","set-19-jaxdd","JAXDD","A","2026-12-06T13:57:42.438Z"],
  ["academy-senna-amumu","set-19-sad-senna","Sad Senna","B","2026-12-06T22:37:42.937Z"],
  ["academy-swiftstriker-graves","set-19-swiftstriker-graves","Swiftstriker Graves","A","2026-12-07T15:12:05.165Z"],
  ["ahri-lv8","set-19-ahri-alune","Ahri Alune","A","2026-12-06T15:21:10.086Z"],
  ["choreographer-ahri","set-19-ahri-alune","Ahri Alune","A","2026-12-06T15:21:10.086Z"],
  ["im-a-dj","set-19-sona-max-cap","Sona Max Cap","X","2026-12-06T15:23:23.004Z"],
  ["zeri-fast-9","set-19-goth-baddie","Goth Baddie","A","2026-12-06T15:21:10.075Z"],
  ["ionic-jazz","set-19-ionic-spazz","Jazz Jinx Yuumi","B","2026-12-06T23:48:06.248Z"],
  ["classical-jhin","set-19-jhin-flex","Jazz Jhin","A","2026-12-06T15:23:09.711Z"],
  ["beach-pop","set-19-beach-rock","Beach Beats","A","2026-12-06T15:23:13.986Z"],
  ["k-da-reroll","set-19-kda-reroll","K/DA RE/ROLL","A","2026-12-06T15:23:08.760Z"],
  ["hyperpop-reroll","set-19-hyperpop-reroll","Hyperpop Reroll","A","2026-12-06T15:23:08.993Z"],
  ["emo-slayers","set-19-slayer-viego","Slayer Viego","B","2026-12-06T15:23:15.289Z"],
  ["pentakill","set-19-pentakayle","PentaKayle","B","2026-12-06T15:21:10.101Z"],
  ["heartsteel-flex","set-19-heartsteel","Heartsteel","C","2026-12-05T22:15:05.376Z"],
  ["rb-jazz-mel-locke-duo","set-19-backstage-access","Backstage Access","A","2026-12-06T13:35:29.366Z"],
  ["alistar-aurora","set-19-backstage-access","Backstage Access","A","2026-12-06T13:35:29.366Z"],
  ["draven-viego","set-19-draven-viego","DIEGO","B","2026-12-06T15:23:12.003Z"],
  ["renata-bodyguards","set-19-renata-guards","Renata Guards","B","2026-12-06T08:23:30.704Z","Cấp 7 có Ấn Vệ Sĩ"],
  ["encore-ezreal","set-19-lucian-ez","Encore Ezreal","B","2026-12-06T15:23:09.070Z"],
  ["bardxophone","set-19-sad-sax","Sad Sax","C","2026-12-06T15:23:17.556Z"],
  ["ionic-spark","set-19-ionic-spark","Ionic Spark","C","2026-12-06T15:23:15.286Z"],
  ["rock","set-19-rock-idol","Rock Idol","C","2026-12-06T15:23:15.289Z"],
  ["lifeguard-on-duty-renekton","set-19-lifeguard-on-duty-renekton","Lifeguard on Duty Renekton","X","2026-12-06T15:23:17.556Z"],
  ["punch-line-sett","set-19-punch-line-sett","Punch Line Sett","X","2026-12-07T15:25:05.776Z"],
  ["axe-crescendo-olaf","set-19-axe-crescendo-olaf","Axe Crescendo Olaf","X","2026-12-07T15:26:02.125Z"],
  ["gu-feng","set-19-gu-feng","Gu Feng","X","2026-12-06T15:23:18.197Z"],
  ["dancin-n-prancin-lillia","set-19-dancin-n-prancin-lillia","Dancin N Prancin Lillia","X","2026-12-06T15:23:18.438Z"],
  ["hes-electric-kennen","set-19-hes-electric-kennen","He's Electric Kennen","X","2026-12-07T15:25:21.235Z"],
  ["bite-marks-elise","set-19-bite-marks-elise","Bite Marks Elise","X","2026-12-05T22:15:13.948Z"],
  ["tibbers-i-cant-see-the-stage","set-19-tibbers-i-cant-see-the-stage-annie","Tibbers, I Can't See the Stage Annie","X","2026-12-05T22:15:06.038Z"],
  ["kda-flex-duo","set-19-foxtrot-ahri","Foxtrot Ahri","B","2026-12-06T15:21:10.063Z"],
  ["jazz-kayle","set-19-jazz-pentakill","Lucky Kayle","A","2026-12-06T15:23:11.990Z"],
  ["trickshot-draven","set-19-draven-kaisa","Draven Kai'Sa","B","2026-12-05T22:15:06.022Z"],
  ["classic-vladimir","set-19-vlad-romance","Goth Vladdies","B","2026-12-06T15:21:10.077Z"],
  ["malzahar-reroll-3","set-19-malzahar-prodigy","Malzahar Prodigy","B","2026-12-06T15:23:13.991Z","Nhánh Amumu"],
  ["senna-reroll-4","set-19-senna-steel","Senna Steel","C","2026-12-06T15:23:15.289Z","Biến thể Heartsteel"],
  ["illbeats-ashe","set-19-ashe-reroll","Ashe Strikers","C","2026-12-06T15:23:15.281Z","Nhánh Tốc Kích"],
  ["juggernaut-graves","set-19-graves-juggs","ReneGraves","B","2026-12-06T15:21:10.088Z","Nhánh Ngoại Đạo"],
  ["malou-ahri","set-19-ahri-yuumi","Ahri Yuumi","C","2026-12-06T15:21:10.080Z","Nhánh Ahri–Yuumi"],
  ["data-vayne-rock-jazz","set-19-jazz-vayne","Jazz Vayne","A","2026-12-06T15:21:10.077Z","Nhánh có Rell"],
  ["academy-vayne-graves","set-19-vayne-graves","Vayne Graves","A","2026-12-06T15:23:06.471Z"],
  ["academy-vayne-juggernauts","set-19-ad-juggs-vayne","AD Juggs (Vayne)","A","2026-12-06T15:21:10.033Z"],
  ["academy-samira-qiyana","set-19-samira-qiyana","Renegade Reroll","A","2026-12-06T11:08:34.804Z"],
  ["academy-ashe-lulu","set-19-ashe-lulu","Ashe Lulu","C","2026-12-06T15:23:20.715Z"],
  ["academy-ahri-kda","set-19-firestarter","FIRE/STARTER","C","2026-12-06T15:23:08.759Z"],
  ["academy-true-damage-cashout","set-19-gu-damage","True Damage Cashout","C","2026-12-06T15:23:13.348Z"],
  ["academy-kayn-katarina","set-19-kaynarina","Kaynarina","C","2026-12-06T15:23:20.716Z"],
  ["academy-karthus-juggernaut","set-19-jugg-karthus","Karthus Juggs","C","2026-12-06T15:23:23.004Z"],
];
window.PLAYBOOK.tierReviews ||= {};
for (const [id,slug,title,tier,updated,variant] of academyReviews) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind:"academy", name:"TFT Academy", patch:"19.1b", tier, updated, title, variant,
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

window.PLAYBOOK.extra.push(
  {"id":"senna-reroll-4","url":"https://tftflow.com/composition/set19/senna-reroll-4","tier":"D","ceiling":null,"conditions":[{"name":"Silvermere Dawn","kind":"artifact"},{"name":"Gold Collector","kind":"artifact"},{"name":"Champ Delivery+","kind":"augment"},{"name":"Heroic Grab Bag","kind":"augment"},{"name":"Heroic Grab Bag+","kind":"augment"},{"name":"Heroic Grab Bag++","kind":"augment"},{"name":"Patience Is A Virtue","kind":"augment"},{"name":"Prismatic Ticket","kind":"augment"},{"name":"Rolling For Days","kind":"augment"},{"name":"Team Building","kind":"augment"}],"title":"Senna Reroll","pace":"reroll3","paceLabel":"3","core":["Infinity Edge","Last Whisper","Gargoyle Stoneplate"],"roster":[{"unit":"da_braum19","position":3,"items":["DA_Crownguard","DA_GargoyleStoneplate","DA_WarmogsArmor"],"role":"Primary Carry"},{"unit":"da_galio19","position":16,"items":[],"role":""},{"unit":"da_akali_truedamage19","position":17,"items":[],"role":""},{"unit":"da_illaoi19","position":18,"items":[],"role":""},{"unit":"da_ekko19","position":19,"items":[],"role":"Secondary Carry"},{"unit":"da_senna19","position":21,"items":["DA_Deathblade","DA_InfinityEdge","DA_BlueBuff"],"role":"Primary Carry"},{"unit":"da_lucian19","position":22,"items":["DA_SpearOfShojin","DA_LastWhisper","DA_RedBuff"],"role":"Secondary Carry"},{"unit":"da_ezreal19","position":27,"items":[],"role":""}],"family":"flow","credit":"Bàn Illbeats của TFT Flow. Chọn nhánh Illbeats ở trang nguồn. Các điều kiện của bàn Amumu được ghi trên bàn đó."},
  {"id":"academy-swiftstriker-graves","tier":"B","family":"academy","pace":"fast8","emblems":{"Graves":"Swiftstriker"},"conditions":[{"kind":"emblem","name":"Swiftstriker Emblem"}],"roster":[
    {"unit":"da_locke19","position":2,"star":2,"items":[]},
    {"unit":"da_pyke19","position":7,"star":2,"items":["DA_ThiefsGloves"]},
    {"unit":"da_zac19","position":1,"star":2,"items":["DA_ProtectorsVow","DA_WarmogsArmor","DA_Evenshroud"]},
    {"unit":"da_kayle19","position":21,"star":2,"items":["DA_RedBuff"]},
    {"unit":"da_olaf19","position":6,"star":2,"items":[]},
    {"unit":"da_yorick19","position":5,"star":2,"items":[]},
    {"unit":"da_graves19","position":15,"star":2,"items":["DA_HandOfJustice","DA_Swiftstriker19_Emblem","DA_EdgeOfNight"]},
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
  {"id":"academy-ashe-lulu","tier":"C","family":"academy","pace":"reroll2","reroll":["Ashe|Lulu|Annie"],"conditions":[{"kind":"augment","name":"Death by a Thousand Cuts"},{"kind":"augment","name":"Trade Sector"}],"roster":[
    {"unit":"da_annie19","position":3,"star":3,"items":["DA_GargoyleStoneplate","DA_Crownguard","DA_GargoyleStoneplate"]},
    {"unit":"da_ziggs19","position":27,"star":2,"items":[]},
    {"unit":"da_ashe19","position":21,"star":3,"items":["DA_Deathblade","DA_LastWhisper","DA_InfinityEdge"]},
    {"unit":"da_lulu19","position":22,"star":3,"items":["DA_SpearOfShojin","DA_ArchangelsStaff","DA_BlueBuff"]},
    {"unit":"da_taric19","position":8,"star":2,"items":[]},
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
);

window.PLAYBOOK.guides.push(...`
academy-senna-amumu~Senna · Amumu True Damage~AD~Senna|Amumu|Yasuo~Có nhiều Senna/Amumu hoặc bàn True Damage lên sao sớm. Chuẩn bị Shojin và Vô Cực Kiếm cho Senna.~Giữ Kennen, Qiyana và Senna, thêm Lillia cầm đồ tank. Dùng Mặt A với bàn thắng. Chỉ chọn Mặt B khi chủ động đi chuỗi thua và còn đủ máu.~Cấp 7 ở 4-1, roll lấy Senna 2★ và tank 2★. Nếu đang thua nặng, có thể lên 7 ở 3-5 để nâng bàn, nhận hũ rồi về Mặt A. Giữ vàng roll Senna và Amumu 3★ khi đủ bản.~Cấp 8 bày 5 True Damage với Yasuo và Akali. Dùng Qiyana đến khi kiếm đủ 320 Hào Nhoáng mở Akali True Damage. Cấp 9 thêm K’Sante để kích Vệ Sĩ hoặc Rell khi cần thêm chống chịu.~Cho Amumu đứng một mình hàng đầu, chừa trống các ô kề cạnh để nhận thêm kháng từ Emo. Yasuo cần cấp 7 và tổng 6★ từ các tướng True Damage hoặc Đồ Tể khác nhau.~true-damage|emo-slayers|bardxophone
academy-swiftstriker-graves~Graves · Ấn Tốc Kích~AD~Graves|Zac|Kayle~Có Ấn Tốc Kích, đồ cận chiến cho Graves và đồ chống chịu cho Zac.~Chơi Beach Pop với Taric, Zoe và Renekton. Cho tướng cận chiến đã 2★ cầm hộ đồ Graves.~Cấp 7 mở Zac và Kayle. Cấp 8 roll Graves và Zac 2★, gắn Ấn Tốc Kích cho Graves để cùng Kayle và Locke bật mốc 3.~Cấp 9 thêm Zeri để lên 4 Tốc Kích. Dùng Swain thế Pyke để giữ Rock trong lúc chờ đạt điều kiện 85 vàng.~Đặt Zac lên trước chịu đòn. Graves đứng hàng ba phía gần nhạc cụ Beach Pop, có thể đổi cánh theo tuyến trước đối thủ.~juggernaut-graves|rock|academy-vayne-graves~Cần Ấn Tốc Kích cho Graves.
academy-vayne-graves~Vayne · Graves Dũng Sĩ~AD~Vayne|Graves|Zac~Có đồ tốc đánh cho Vayne, thêm đồ cận chiến cho Graves và chống chịu cho Zac.~Dùng Gnar với Olaf, Taric và Karthus. Gnar giữ đồ Vayne, ưu tiên bàn lên sao để giữ máu.~Cấp 7 hoàn thành nhiệm vụ Vayne và Zac. Cấp 8 tìm Vayne 2★, Graves 2★ và Zac 2★. Bàn này có 4 Dũng Sĩ, 3 Beach Pop, 3 Rock và 2 Xạ Thuật Sư.~Lên 9 thêm Twisted Fate nếu giữ Graves. Chọn bàn Flex 4 Xạ nếu đồ đánh xa nhiều hơn đồ đấu sĩ.~Nếu chưa đạt 85 vàng để mở Pyke, dùng Swain tạm để giữ 3 Rock. Đặt Graves sau Zac và gần nhạc cụ Beach Pop.~rock|beach-pop|illbeats-draven
academy-vayne-juggernauts~Vayne · 4 Xạ Thuật Sư Dũng Sĩ~AD~Vayne|Zac|Twisted Fate~Có hai bộ đồ đánh xa và đội Dũng Sĩ đã nâng. Hợp khi thiếu đồ cận chiến cho Graves.~Gnar giữ đồ với Olaf và Taric. Ghép đồ chống chịu để giữ chuỗi.~Cấp 7 mở Vayne và Zac, lên 8 roll hai quân này lên 2★. Giữ Gnar đến lúc đủ nhóm Xạ Thuật Sư.~Cấp 9 dùng Vayne, Gnar, Draven và Twisted Fate để kích 4 Xạ Thuật Sư. Zac cầm đồ tank, Draven hoặc Twisted Fate nhận đồ dư.~Cần mở Pyke để giữ 3 Rock trong bàn mẫu. Nếu đội yếu ở cấp 8, dùng vàng nâng tướng đang bày trước khi lên 9.~academy-vayne-graves|rock-trickshot|illbeats-draven
academy-samira-qiyana~Qiyana · Evelynn Ngoại Đạo~Hỗn hợp~Qiyana|Evelynn|Gragas~Có nhiều Qiyana, mở Evelynn sớm và đủ đồ cho hai chủ lực cận chiến cùng một bộ đồ tank.~Bày 3 tướng K/DA hoặc Ngoại Đạo khác nhau, ví dụ Lillia, Neeko và Qiyana, để mở Evelynn. Giữ Kennen, Qiyana, Ekko cho 3 True Damage. Chọn Mặt A khi bàn giữ được chuỗi thắng.~Lên 6 ở 3-2, roll Qiyana, Evelynn và Gragas lên 2★. Ưu tiên Qiyana 3★ ở cấp 6. Lên 7 để tìm Evelynn và Gragas 3★ nếu còn nhiều bản cần mua.~Cấp 8 chốt 4 Ngoại Đạo, 3 True Damage và 2 Vệ Sĩ. Cấp 9 thêm Pyke để lên 5 Ngoại Đạo khi đã kết thúc giao tranh với 85 vàng.~Cho Gragas đón đòn. Qiyana ưu tiên Áo Choàng Bóng Tối cùng hai Bàn Tay Công Lý. Evelynn dùng Nanh Nashor và đồ chí mạng phép. Chỉ giữ hũ True Damage tới 400 Hào Nhoáng khi còn đủ máu.~special-qiyana-rng|not-solo-evelynn|true-damage
academy-ashe-lulu~Ashe · Lulu Tốc Kích reroll~Hỗn hợp~Ashe|Lulu|Annie~Gặp nhiều Ashe, Lulu và Annie. Có đồ mana cho Lulu và ít nhất một món AD cho Ashe.~Trang bị hai món trên một quân Beach Pop để mở Ashe. Dùng Ziggs và Kobuko tích lượt tung chiêu Hyperpop để mở Lulu.~Ở cấp 6 bày khung 3 Beach Pop, 2 Hyperpop và 2 Tốc Kích. Nâng hai chủ lực lên 2★ rồi roll phần vàng trên 50 khi đang giữ được máu.~Ưu tiên Ashe và Lulu 3★. Cấp 7 thêm Zac, cấp 8 thêm Yorick. Taliyah nhận đồ phép dư ở cấp 9 khi đã mở.~Annie giữ đồ tank và lên 3★ khi có đủ bản. Nếu Ashe bị tranh mạnh, giữ Lulu và khung đã nâng rồi tìm đường xoay.~illbeats-ashe|hyperpop-reroll|beach-pop
academy-ahri-kda~Ahri · Akali K/DA dọc~AP~Ahri|Akali (K/DA)|Leona~Có dàn K/DA lên sao sớm và bộ đồ mana, SMPT cho Ahri. Ấn K/DA giúp bàn chạm mốc lớn.~Giữ Lillia, Neeko, Gragas để bật K/DA. Neeko cầm đồ phép tạm, mua Evelynn khi mở được.~Cấp 8 roll Ahri 2★ và Leona 2★. Đếm tổng sao K/DA để mở Akali. Đuổi Evelynn hoặc Kai’Sa 3★ khi đã có nhiều bản và đồ phù hợp.~Lên 9 dùng Garen để nối Biên Đạo với Ahri. Mẫu này gắn Ấn K/DA lên Garen và cho Akali cầm đồ sát thương cận chiến.~Nếu đã mở Akali True Damage, dùng chủ lực thứ hai theo quân đang lên sao. Chỉ dồn vàng vào các mốc 3★ khả thi.~kda-flex-duo|k-da-reroll|choreographer-ahri
academy-true-damage-cashout~Yasuo · Akali True Damage nổ hũ~AD~Yasuo|Akali True Damage|Yorick~Có 3 True Damage sớm, đồ đấu sĩ và đủ máu để tích Hào Nhoáng.~Kennen, Qiyana và Ekko làm nền. Khi bàn mạnh, dùng mặt A lấy chuỗi thắng. Chọn mặt B nếu cần tích qua chuỗi thua.~Cấp 7 nuôi tổng sao True Damage hoặc Đồ Tể để mở Yasuo. Lấy hũ khi cần vàng để nâng hàng trước và chủ lực.~Cấp 8 giữ 5 True Damage với Yasuo và Akali, thêm Yone, Yorick, Pyke. Yorick giữ đồ tank, Pyke dùng đồ đấu sĩ dư.~Akali cần tích đủ Hào Nhoáng và Pyke cần 85 vàng cuối giao tranh. Giữ Senna hoặc quân 2★ trong lúc chờ điều kiện.~true-damage|cn-true-heartsteel|emo-slayers
academy-kayn-katarina~Kayn · Katarina reroll~Hỗn hợp~Kayn|Katarina|Sett~Có nhiều bản Kayn, Katarina hoặc Sett đầu trận. Có đồ đánh gần và hồi phục.~Chơi Kayn, Katarina, Sett và Elise. Giữ vàng mua bản sao và lên bàn bằng quân 2★.~Có thể roll bớt ở cấp 4 vòng 3-1 khi nhiều đôi. Sau đó roll ở cấp 5 để tìm Kayn, Katarina và Sett 3★.~Khi đã xong chủ lực, lên cấp bổ sung Camille, Nasus, Briar và K’Sante theo các ô còn thiếu.~Nếu Elise lên 3★ trước, có thể dùng Elise cầm đồ tank. Đưa hai đấu sĩ lệch cánh khi đối thủ có sát thương diện rộng.~punch-line-sett|emo-slayers|heartsteel-flex
academy-karthus-juggernaut~Karthus · Annie Dũng Sĩ~AP~Karthus|Annie|Seraphine~Có nhiều Karthus và Annie, đồ AP và chống chịu. Nhánh chính dùng Seraphine.~Roll 4 lần trước chợ 2-4 để mở Seraphine. Có thể dùng Zoe cầm đồ đến khi Karthus 2★.~Cấp 6 vòng 3-2 bày Karthus, Annie, Seraphine, Gragas, Olaf và Taric. Roll Karthus và Annie 2★ rồi dùng vàng dư tìm bản 3★. Giữ Seraphine nếu ra đều.~Cấp 7 thêm Yorick để mở Zac. Cấp 8 thêm Zac và thay Taric bằng Braum khi có Braum 2★, hoặc giữ Taric nếu sắp lên 3★. Cấp 9 thêm Graves nếu đang dùng Taric để bật 3 Beach Pop.~Karthus ưu tiên Shojin, Găng Bảo Thạch và Diệt Khổng Lồ. Annie chống chịu. Seraphine dùng Trượng Hư Vô và Quỷ Thư, có thể cầm Đá Hắc Hóa. Lỡ hạn Seraphine thì chuyển sang nhánh Zoe.~good-collab-karthus|axe-crescendo-olaf|malzahar-reroll-3
`.trim().split("\n"));
