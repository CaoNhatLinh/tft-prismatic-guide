"use strict";

// La Casita published snapshot r1308, checked 15/12/2026. Source publication time, never fetch time.
// Main-tier eligibility requires the same roster and a compatible playstyle.
for (const {id,...review} of [
  {"id":"im-a-dj","kind":"casita","name":"La Casita","title":"I'm a DJ!","tier":"S","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/im-a-dj","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":"Nguồn ghi nhịp Fast 9; khác nhịp của bàn đang xem"},
  {"id":"academy-vayne-graves","kind":"casita","name":"La Casita","title":"An expensive composition","tier":"S","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/graves-vayne","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"classical-jhin","kind":"casita","name":"La Casita","title":"Jazz Jhin Flex","tier":"A","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/jazz-jhin-flex","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"academy-samira-qiyana","kind":"casita","name":"La Casita","title":"Qiyana K/DA and RNG","tier":"A","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/qiyana-special-rng-v1","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"academy-vayne-juggernauts","kind":"casita","name":"La Casita","title":"Juggernaut Vayne","tier":"A","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/full-rock-music-idol","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"classic-vladimir","kind":"casita","name":"La Casita","title":"Jazz Vlad Max Cap","tier":"A","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/classic-vladimir","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"ionic-jazz","kind":"casita","name":"La Casita","title":"Jazz Jinx","tier":"A","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/jinx-jazz","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"rb-jazz-mel-locke-duo","kind":"casita","name":"La Casita","title":"ALiocke","tier":"A","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/rb-jazz-mel-locke-duo","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"ahri-lv8","kind":"casita","name":"La Casita","title":"Ahri Alune","tier":"B","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/ahri-alune","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"academy-classic-rock","kind":"casita","name":"La Casita","title":"Classic Rock Jhin","tier":"B","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/yummi-like-jhin","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"ionic-spark","kind":"casita","name":"La Casita","title":"Full Ionic Spark","tier":"B","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/full-ionic-spark","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"juggernaut-graves","kind":"casita","name":"La Casita","title":"Juggernaut Graves","tier":"B","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/juggernaut-graves","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"full-tanky-malzahar","kind":"casita","name":"La Casita","title":"Full Tanky Malzahar","tier":"B","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/full-tanky-malzahar","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":"Nguồn ghi nhịp Fast 8; khác nhịp của bàn đang xem"},
  {"id":"academy-senna-amumu","kind":"casita","name":"La Casita","title":"Sad Senna","tier":"B","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/heartsteel-senna","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"bardxophone","kind":"casita","name":"La Casita","title":"Bardxophone","tier":"C","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/bardxophone","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"illbeats-ashe","kind":"casita","name":"La Casita","title":"Illbeats Ashe","tier":"C","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/illbeats-ashe","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"academy-kayn-katarina","kind":"casita","name":"La Casita","title":"Kaynarina","tier":"C","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/your-strongest-kayn","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"i-love-u-yunara","kind":"casita","name":"La Casita","title":"I LOVE U-NARA","tier":"D","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/i-love-u-yunara","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"camille","kind":"casita","name":"La Casita","title":"Good Collab Camille","tier":"D","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/camille","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"lifeguard-on-duty-renekton","kind":"casita","name":"La Casita","title":"Bombardino Crocodilo","tier":"X","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/ashcrocodile-reroll","scope":"Khớp bàn mẫu · Ấn bản r1308","variant":""},
  {"id":"edm-jax","kind":"casita","name":"La Casita","title":"JAXD","tier":"S","patch":"19.1c","updated":"2026-12-15T11:07:26.467911+00:00","url":"https://lacasitadeltft.com/en/tierlist/comps/19/edm-jax","scope":"Ấn bản r1308","variant":"Cấp 9 có Tibbers và Zeri thay Kennen; không thay tier bàn cấp 8"},
]) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push(review);
}

(window.PLAYBOOK.tierReviews["heartsteel-flex"] ||= []).push({
  kind:"lum", name:"LUM.GG", title:"Aphelios Heartsteel", tier:"C", patch:"19.2",
  updated:"2026-12-16", url:"https://lum.gg/tft/team/aphelios-heartsteel",
  scope:"Rank Bạch Kim+ · 39.476 ván · Hạng TB 4,88 · Top 4 42,5% · Top 1 9,4%"
});

(window.PLAYBOOK.tierReviews["renata-bodyguards"] ||= []).push({
  kind:"tftcoach", name:"TFT Coach", title:"Bodyguard · Renata Glasc", tier:"B", patch:"19.2",
  updated:"2026-12-16", url:"https://tftcoach.com/comps/bodyguard-renata-glasc",
  scope:"Bạch Kim–Thách Đấu · 214 ván ngày 15–16/12 · Hạng TB 4,84 · Top 4 44% · Top 1 11%. Mẫu chung cho Renata và 6 Vệ Sĩ, ô cuối linh hoạt."
});

(window.PLAYBOOK.tierReviews["aphelios-choreographer"] ||= []).push({
  kind:"tftup", name:"tftup", title:"Quản Lý Aphelios", tier:"A", patch:"19.2",
  updated:"2026-12-17", url:"https://tftup.com/zh-CN/meta-comps-tier-list/manager-aphelios-a769e9ca2a4f",
  scope:"Xếp Hạng · Lục Bảo+ · Tham chiếu nhóm bàn Quản Lý, cùng khung 9 tướng"
});

// La Casita r1605 was published at 2026-12-23T17:27:37.922709Z.
// Use the tier movement for K/DA and the new guide's creation time for Aphelios.
(window.PLAYBOOK.tierReviews["k-da-reroll"] ||= []).push({
  kind:"casita", name:"La Casita", title:"K/DA Reroll", tier:"C", patch:"19.2b",
  updated:"2026-12-23T17:27:35.688Z", url:"https://lacasitadeltft.com/en/tierlist/comps/19/full-potencial-reroll-kda",
  scope:"La Casita hạ tier ngày 23/12. Bàn đủ 8 tướng, dùng Gragas chống chịu, Evelynn cầm đồ phép và Seraphine cầm đồ giảm hồi máu, kháng phép."
});
(window.PLAYBOOK.tierReviews["aphelios-choreographer"] ||= []).push({
  kind:"casita", name:"La Casita", title:"Fast 9 Aphelios", tier:"A", patch:"19.2b",
  updated:"2026-12-21T20:10:24.828Z", url:"https://lacasitadeltft.com/en/tierlist/comps/19/fast-9-aphelios",
  variant:"Bàn cấp 9 dùng Rell thay Ahri, giữ Nidalee và Twisted Fate.",
  scope:"Bài đăng ngày 21/12. Aphelios dùng Cuồng Đao, Vô Cực Kiếm và Chùy Đoản Côn. Garen cầm đồ chống chịu."
});

// Mobalytics dated its 19.2b tier list December 23. Individual review times are unavailable.
for (const [id,title,tier,slug,scope,variant] of [
  ["rb-jazz-mel-locke-duo","Backline Bangers","S","backline-bangers-3MjT1AfSoYJXMxD3oGdQYARCyii","Khớp 8 tướng, Fast 8. Alistar đỡ đòn, Aurora và Locke gây sát thương."],
  ["academy-vayne-graves","Wall of Sound","S","juggernaut-swiftstrike-3MPlhjCplqgL3vhp08oF7kdfMDc","Khớp bàn cấp 8. Cấp 9 thêm Twisted Fate."],
  ["jazz-kayle","Smeech Operator","S","jazz-3M94U1BZKbRJFwULtVLH0r1dmWQ","Khớp 9 tướng, ổn định ở cấp 8 rồi thêm Smeech khi mở."],
  ["edm-jax","SeraGuards","S","renata-glasc-bodyguard-3MHaNtMcoJlUgssgk9IEdSxCOOB","Khớp bàn Jax, Nasus và Seraphine. Roll cấp 6."],
  ["zeri-fast-9","Nine at the Disco","A","ad-fast-9-3MMhWYM8Qng0cq8ybEj4YAfHmIA","Khớp 9 tướng. Zeri cầm đồ AD, Dr. Mundo đỡ đòn."],
  ["classic-vladimir","Blood and Thunder","A","blood-and-thunder-3MtQ6ZKxERtGmGp2PPcJaF5DMhM","Khớp 9 tướng. Vladimir và Zeri gây sát thương, Rell làm tank chính."],
  ["ionic-jazz","Jazz Fusion","A","jazz-fusion-3McGknhoBOMTXefjVY7jnk67fCz","Khớp 9 tướng. Jinx và Mel gây sát thương, Shyvana đỡ đòn."],
  ["gu-feng","Gu Feng Groove","A","gu-feng-3MHHBaou1AhclRgdk6LORdhzlZl","Khớp 9 tướng. Cấp 9 tìm Xayah, Janna và Ngộ Không."],
  ["heartsteel-flex","Heartsteel Fan Club","A","heartsteel-3M8uF4U8l1AGAH7gvWpaiA04AtJ","Khớp bàn 7 Heartsteel cấp 8 trước khi thêm Dr. Mundo. K’Sante đỡ đòn, Aphelios và Yone cầm đồ sát thương."],
  ["renegade-graves-aurora","Renegade Radio","B","renegade-3MPjU93dw2rzDvd9HPoIDtA1W3v","Khớp 9 tướng. Fast 8 với 5 Ngoại Đạo, cấp 9 thêm Vi."],
  ["illbeats-draven","Draven n Bass","S","illbeats-reroll-3MG8UyKueBTQmipehVH1L2VBftB","Roll cấp 7 cho Draven, Kai’Sa và Braum 3★.","Bàn dùng Twisted Fate thay Yuumi để kích 4 Xạ Thuật Sư."],
]) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind:"mobalytics",name:"Mobalytics",title,tier,patch:"19.2b",updated:"2026-12-23",
    url:"https://mobalytics.gg/tft/comps-guide/" + slug,scope,...(variant ? {variant} : {}),
  });
}

(window.PLAYBOOK.tierReviews["alistar-aurora"] ||= []).push({
  kind:"flow", name:"TFT Flow", title:"Alistar Aurora", tier:"B", patch:"19.2",
  updated:"2026-12-24T08:56:14Z", url:"https://tftflow.com/composition/set19/alistar-aurora",
  scope:"Khớp 9 tướng của bàn Rell. Alistar đỡ đòn, Aurora gây sát thương. Bard cầm Trượng Hư Vô và Quỷ Thư Morello."
});
(window.PLAYBOOK.tierReviews["choreographer-ahri"] ||= []).push({
  kind:"flow", name:"TFT Flow", title:"Choreographer Ahri", tier:"A", patch:"19.2",
  updated:"2026-12-24T08:58:47Z", url:"https://tftflow.com/composition/set19/choreographer-ahri",
  variant:"Bàn Jazz cấp 9 có Yuumi và Smeech. TFT Flow tách Alune thành một biến thể riêng.",
  scope:"Giữ Garen làm tank cho Ahri. Yuumi cầm Trượng Hư Vô, Quỷ Thư Morello và Ngọn Giáo Shojin."
});
(window.PLAYBOOK.tierReviews["ionic-spark"] ||= []).push({
  kind:"tftflex", name:"TFTFlex", title:"Ionic Sparks", tier:"B", patch:"19.2",
  updated:"2026-12-25T01:22:42.583Z", url:"https://tftflex.com/vi/meta/set-19/ionic-sparks-20261124",
  scope:"Khớp 9 tướng. Jinx cầm Cuồng Đao, Vô Cực Kiếm và Cung Xanh. Gwen hỗ trợ bằng Quỷ Thư Morello và Trượng Hư Vô, Shyvana cầm đồ chống chịu."
});

const mobalyticsNidaleePentakill = {
  kind:"mobalytics", name:"Mobalytics", title:"Mosh Pit Mayhem", tier:"A", patch:"19.2b",
  updated:"2026-12-23", url:"https://mobalytics.gg/tft/comps-guide/pentakill-3M903mMdDJkK3YVRKfQhdskxjzI",
  variant:"Mordekaiser và Nidalee, cấp 9 thêm Rell.",
  scope:"Khớp 9 tướng. Mordekaiser cầm Cuồng Đao và Huyết Kiếm. Mel mang Trượng Hư Vô, Quỷ Thư Morello và Bùa Xanh. Bàn mẫu của nguồn giao đồ chống chịu cho Yorick."
};
window.PLAYBOOK.tierReviews.pentakill.push(mobalyticsNidaleePentakill);
const nidaleePentakillBoard = window.PLAYBOOK.flowBoards.pentakill.boards.find(board => board.key === "nidalee-rb");
nidaleePentakillBoard.tier = mobalyticsNidaleePentakill.tier;
nidaleePentakillBoard.tierReview = mobalyticsNidaleePentakill;
