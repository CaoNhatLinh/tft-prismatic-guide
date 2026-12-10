"use strict";

// This snapshot was public at 07:01 UTC on December 10. TFTFlex was already
// publishing 19.1c guides while its public tier labels still belonged to 19.1.
window.PLAYBOOK.tftFlex = {
  url: "https://tftflex.com/vi/meta",
  guidePatch: "19.1c",
  patchUpdatedAt: "2026-12-10T03:10:43.696Z",
  tierPatch: "19.1",
  publicTierReleaseAt: "2026-12-10T13:28:05.261Z",
};

// Dates are the articles' dateModified values. Each grade is read from the
// named board inside the article, since list titles can refer to another board.
// Markers identify the guide's featured augment, item, or trait. Only the
// hero-specific and Double Trouble builds require their respective augment.
const tftFlexReviews = [
  ["k-da-reroll", "neeko-reroll-20261124", "Neeko K/DA reroll", "A", "2026-12-09T13:22:41.153Z"],
  ["academy-samira-qiyana", "qiyana-evelynn-reroll", "Qiyana và Evelynn", "A", "2026-12-10T04:13:15.796Z", "Nhánh K/DA với Lillia và Neeko"],
  ["choreographer-ahri", "ahri-bien-dao", "Alune và Ahri", "A", "2026-12-10T01:38:08.561Z"],
  ["hyperpop-reroll", "hyperpop-reroll-20261124", "Ziggs Hyperpop", "A", "2026-12-09T13:22:39.734Z"],
  ["academy-vayne-juggernauts", "vayne-rock", "Vayne Dũng Sĩ", "A", "2026-12-09T13:23:08.971Z", "4 Dũng Sĩ và 4 Xạ Thuật Sư", {kind:"trait", name:"Juggernaut", required:false}],
  ["academy-vayne-graves", "graves-beach-pop-20261124", "Graves và Vayne", "A", "2026-12-09T13:22:53.829Z", "Khung Zac, Yorick và Pyke"],
  ["rb-jazz-mel-locke-duo", "aurora-ionic-spark", "Locke và Aurora", "A", "2026-12-09T13:23:19.346Z"],
  ["classical-jhin", "jhin-co-dien", "Jhin Cổ Điển", "A", "2026-12-10T01:51:22.345Z"],
  ["edm-jax", "jax-reroll", "Jax và Seraphine", "A", "2026-12-09T13:23:39.302Z"],
  ["lifeguard-on-duty-renekton", "renekton-anh-hung-20261201", "Renekton Cứu Hộ Sẵn Sàng", "A", "2026-12-09T13:23:27.098Z", "", {kind:"augment", name:"Lifeguard on Duty", required:true}],
  ["trickshot-draven", "draven-viego-kaisa-reroll", "Draven và Kai’Sa", "A", "2026-12-10T03:22:00.622Z", "4 Xạ Thuật Sư, Kai’Sa có thể cầm Rìu Đại Mãng Xà", {kind:"artifact", name:"Titanic Hydra", required:false, holder:"Kai'Sa"}],
  ["draven-viego", "draven-viego-kaisa-reroll", "Draven và Viego", "B", "2026-12-10T03:22:00.622Z", "Nhánh Viego ở cuối bài"],
  ["double-trouble-flex", "malzahar-reroll-20261124", "Malzahar và Amumu", "A", "2026-12-09T13:22:46.806Z", "Hai Malzahar và hai Amumu", {kind:"augment", name:"Double Trouble", required:true}],
  ["jazz-kayle", "kayle-pentakill-20261124", "Kayle Jazz", "A", "2026-12-09T13:22:57.113Z"],
  ["zeri-fast-9", "zeri-fast-9-exodia", "Zeri cấp 9", "A", "2026-12-09T13:22:50.628Z"],
  ["im-a-dj", "fast-10-sona", "Sona cấp 10", "A", "2026-12-09T13:23:36.727Z"],
  ["academy-senna-amumu", "senna-reroll-20261201", "Senna và Amumu", "B", "2026-12-09T13:23:24.343Z"],
  ["ionic-spark", "ionic-sparks-20261124", "Jinx và Gwen Ionic Spark", "B", "2026-12-09T13:22:55.517Z"],
  ["academy-xayah-flex", "xayah-co-phong", "Xayah và Ngộ Không", "B", "2026-12-09T22:38:47.850Z", "Nhánh Jazz với Yuumi"],
  ["dancin-n-prancin-lillia", "lilia-nhay-mua-tung-tang", "Lillia Nhảy Múa Tung Tăng", "B", "2026-12-09T13:23:34.117Z", "", {kind:"augment", name:"Dancin' n' Prancin'", required:true}],
  ["academy-karthus-juggernaut", "karthus-reroll-20261201", "Karthus Dũng Sĩ", "B", "2026-12-09T13:23:23.182Z", "Khung Annie và Seraphine"],
  ["bardxophone", "bard-reroll-20261130", "Bard và Amumu", "B", "2026-12-09T13:23:22.229Z"],
  ["hes-electric-kennen", "kennen-anh-chang-sam-set-20261201", "Kennen Anh Chàng Sấm Sét", "B", "2026-12-09T13:23:28.085Z", "", {kind:"augment", name:"He's Electric", required:true}],
  ["ionic-jazz", "jinx-yuumi-jazz", "Jinx và Yuumi Jazz", "B", "2026-12-09T13:23:21.337Z", "", {kind:"emblem", name:"Jazz Emblem", required:false}],
  ["heartsteel-flex", "hearsteel-20261124", "Aphelios Heartsteel", "B", "2026-12-09T13:23:13.081Z", "Leona cầm Ấn Heartsteel", {kind:"trait", name:"Heartsteel", required:false}],
  ["renata-bodyguards", "renata-reroll-20261124", "Renata và Nasus", "C", "2026-12-09T13:22:44.430Z", "Tibbers và Leona"],
  ["tibbers-i-cant-see-the-stage", "annie-tibbers-toi-khong-the-nhin-thay-san-khau-20261201", "Annie và Tibbers", "C", "2026-12-09T13:23:35.139Z", "Nhánh ghép Lux", {kind:"augment", name:"Tibbers! I Can't See the Stage", required:true}],
  ["encore-ezreal", "ezreal-reroll-20261124", "Ezreal và Lucian", "C", "2026-12-09T13:22:42.677Z"],
  ["emo-slayers", "viego-reroll-20261124", "Viego và Briar", "C", "2026-12-09T13:22:45.562Z"],
  ["academy-true-damage-cashout", "true-damage-20261201", "True Damage xả hũ", "C", "2026-12-09T13:23:25.329Z", "Khung Yasuo, Yorick và Pyke", {kind:"emblem", name:"True Damage Emblem", required:false}],
  ["academy-kayn-katarina", "kayn-katarina-20261201", "Kayn và Katarina", "D", "2026-12-09T13:22:48.636Z", "Collab Katarina–Renekton hoặc Kayn–Nasus"],
  ["punch-line-sett", "sett-cu-chot-20261201", "Sett Cú Chốt", "D", "2026-12-09T13:23:32.253Z", "", {kind:"augment", name:"Punch Line", required:true}],
  ["bite-marks-elise", "elise-vet-can-20261201", "Elise Vết Cắn", "D", "2026-12-09T13:23:33.183Z", "", {kind:"augment", name:"Bite Marks", required:true}],
  ["axe-crescendo-olaf", "olaf-riu-khuc-tot-dinh-20261201", "Olaf Rìu Khúc Tột Đỉnh", "D", "2026-12-09T13:23:31.362Z", "", {kind:"augment", name:"Axe Crescendo", required:true}],
];

for (const [id, slug, title, tier, updated, variant, marker] of tftFlexReviews) {
  (window.PLAYBOOK.tierReviews[id] ||= []).push({
    kind: "tftflex", name: "TFTFlex", patch: window.PLAYBOOK.tftFlex.tierPatch,
    guidePatch: window.PLAYBOOK.tftFlex.guidePatch, title, tier, updated, variant,
    url: "https://tftflex.com/vi/meta/set-19/" + slug,
    conditions: marker ? [marker] : [],
  });
}
