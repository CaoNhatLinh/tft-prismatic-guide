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
