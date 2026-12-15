"use strict";

const livePatch = {
  version: "19.1c",
  released: "08/12/2026",
  date: "15/12/2026",
  source: "https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/",
  metaVersion: "19.1c",
  next: {
    version: "19.2",
    status: "scheduled",
    date: "15–16/12/2026",
    scheduledDate: "15/12/2026",
    scheduledTimezone: "Pacific (UTC−8)",
    note: "Riot đã công bố lịch 19.2 nhưng chưa có patch notes chính thức được xác nhận trong lần kiểm tra 15/12. Giờ Việt Nam đi trước Pacific 15 giờ; lịch ngày không xác định giờ mở từng máy chủ.",
    source: "https://support.riotgames.com/en-us/tft/events/patch-schedule-teamfight-tactics",
    preview: "https://www.tftiq.com/en/patches/19.2",
    cosmetics: "https://www.youtube.com/watch?v=uZVSrgOaaoM",
  },
  changes: [
    {id:"da_illaoi19",type:"unit",direction:"buff",changes:[
      ["Danh Vọng cơ bản mỗi lần tung chiêu", "2", "3"],
      ["Danh Vọng để đạt Bạch Kim", "185", "175"],
    ]},
    {id:"da_kaisa19",type:"unit",direction:"buff",changes:[
      ["Hệ số sát thương kỹ năng 1★ / 2★ / 3★", "33 / 50 / 80% SMCK", "35 / 53 / 85% SMCK"],
    ]},
    {id:"da_garen19",type:"unit",direction:"nerf",changes:[
      ["Tỷ lệ hồi máu và lá chắn chuyển thành lá chắn Synthwave", "50%", "40%"],
      ["Thời gian giữ lá chắn Synthwave", "6 giây", "4 giây"],
    ]},
    {id:"da_vayne19",type:"unit",direction:"nerf",changes:[
      ["Giảm sát thương khi nhào lộn", "50%", "40%"],
    ]},
    {id:"da_wukong19",type:"unit",direction:"buff",changes:[
      ["Hệ số hồi máu 1★ / 2★", "375 / 450% SMPT", "400 / 500% SMPT"],
    ]},
    {id:"da_yone19",type:"unit",direction:"buff",changes:[
      ["Sát thương đòn kết liễu 1★ / 2★", "200 / 300% SMCK hoặc SMPT", "235 / 350% SMCK hoặc SMPT"],
      ["Xuyên giáp khi là tướng được chọn của Heartsteel", "25%", "30%"],
    ]},
    {id:"da_akali_truedamage19",type:"unit",direction:"buff",changes:[
      ["Sát thương đơn mục tiêu 1★ / 2★", "520 / 780% SMPT", "550 / 835% SMPT"],
      ["Chống chịu khi tung chiêu", "25%", "30%"],
    ]},
    {id:"da_aphelios19",type:"unit",direction:"buff",changes:[
      ["Năng lượng đầu / tối đa", "40 / 180", "50 / 180"],
      ["Sát thương phi luân 1★ / 2★", "8 / 12% SMCK", "9 / 14% SMCK"],
    ]},
    {id:"da_gwen19",type:"unit",direction:"buff",changes:[
      ["Sát thương kỹ năng chia đều 1★ / 2★", "830 / 1.300% SMPT", "870 / 1.375% SMPT"],
    ]},
    {id:"da_leesin19",type:"unit",direction:"adjust",changes:[
      ["Máu cơ bản", "1.200", "1.300", "buff"],
      ["Sát thương cơ bản của kỹ năng 1★ / 2★", "175 / 280% SMCK", "200 / 320% SMCK", "buff"],
      ["Hệ số sát thương của đòn thứ ba", "250% sát thương cơ bản", "225% sát thương cơ bản", "nerf"],
    ]},
    {id:"da_mordekaiser19",type:"unit",direction:"buff",changes:[
      ["Máu cơ bản", "1.200", "1.250"],
      ["Sát thương cú nện 1★ / 2★", "300 / 480% SMPT", "315 / 500% SMPT"],
    ]},
    {id:"da_smeech19",type:"unit",direction:"nerf",changes:[
      ["Sát thương diện rộng 1★ / 2★", "315 / 475% SMCK", "225 / 350% SMCK"],
      ["Sát thương đơn mục tiêu 1★ / 2★", "215 / 325% SMCK", "200 / 300% SMCK"],
    ]},
    {id:"da_twistedfate19",type:"unit",direction:"nerf",changes:[
      ["Thưởng tứ quý trả tướng", "2 tướng 4 vàng", "1 tướng 4 vàng + 1 tướng 3 vàng"],
      ["Thưởng tứ quý trả vàng", "8 vàng", "6 vàng"],
    ]},
    {id:"da_zeri19",type:"unit",direction:"nerf",changes:[
      ["Xuyên giáp của kỹ năng", "40%", "35%"],
    ]},
    {name:"Illbeats",type:"trait",direction:"adjust",changes:[
      ["Decibel ở mốc 3", "15", "16", "buff"],
      ["Cường hóa hiệu ứng mốc 4", "65%", "50%", "nerf"],
    ]},
    {name:"Ionic Spark",type:"trait",direction:"buff",changes:[
      ["SMCK và SMPT ở mốc 5", "22%", "25%"],
    ]},
    {name:"K/DA",type:"trait",direction:"nerf",changes:[
      ["Giảm năng lượng cần dùng ở mốc tổng 3★", "10%", "8%"],
    ]},
    {name:"Pentakill",type:"trait",direction:"buff",changes:[
      ["SMCK và SMPT ở mốc 5", "30%", "35%"],
      ["SMCK và SMPT ở mốc 7", "35%", "40%"],
    ]},
    {id:"da_artifact_goldcollector",type:"item",direction:"nerf",changes:[
      ["Xác suất rơi 1 vàng khi hành quyết tướng", "33%", "25%"],
    ]},
    {id:"tft_emblem_changeme",type:"item",direction:"nerf",changes:[
      ["Năng lượng đã dùng để nhận 1% máu tối đa", "10", "15"],
    ]},
    {id:"da_renekton19_heroaugment2",type:"augment",direction:"nerf",changes:[
      ["SMCK Renekton nhận mỗi giây từ nội tại", "12%", "9%"],
    ]},
    {id:"da_19_heartsteelprismatictour3",type:"augment",direction:"adjust",changes:[
      ["Xếp hạng · Chặn sát thương", "150.000", "130.000", "buff"],
      ["Xếp hạng · Gây sát thương vật lý", "175.000", "125.000", "buff"],
      ["Xếp hạng · Gây sát thương phép", "100.000", "75.000", "buff"],
      ["Cặp Đôi Hoàn Hảo · Chặn sát thương", "300.000", "185.000", "buff"],
      ["Cặp Đôi Hoàn Hảo · Gây sát thương phép", "50.000", "100.000", "nerf"],
    ]},
  ],
  fixes: [
    "Sona ở đội hình bóng tung chiêu đúng. Thần Búa Tiến Công giữ hiệu lực khi nhạc cụ Beach Pop kích hoạt.",
    "Olaf bị hạ vẫn kích hoạt quỷ Pentakill của đối thủ. Tinh linh Bard chỉ có thể bán sau khi đáp xuống.",
    "Mỗi người chơi phải tự hoàn thành nhiệm vụ mở Aphelios trong Cặp Đôi Hoàn Hảo.",
    "Quyền Năng Khổng Lồ Ánh Sáng cộng đúng 30% máu khi đủ cộng dồn. Lá chắn Móng Vuốt Sterak Ánh Sáng giảm dần trong 6 giây.",
    "Sửa cách Pháo Xương Cá chọn mục tiêu và lỗi lệch ô khi K’Sante bị khiêu khích lúc tung chiêu. Lõi Mad Scientists chỉ áp dụng một trong hai hiệu ứng lên cùng một tướng.",
  ],
  previous: {
    version: "19.1b",
    changes: [
      ["Kayle", "Sát thương phép mỗi kiếm ở 1★ / 2★ tăng từ 42 / 63% lên 45 / 68% SMPT."],
      ["Yone", "Tỷ lệ nhát chém vào mục tiêu chính tăng từ 50% lên 60%. Hệ số nhát nhỏ ở 1★ / 2★ tăng từ 40 / 60% lên 42 / 63%. Bản 19.1c tăng tiếp hệ số kết liễu."],
      ["Ahri", "Sát thương mỗi ngọn lửa ở 1★ / 2★ giảm từ 28 / 42% xuống 27 / 40% SMPT."],
      ["Seraphine", "Hệ số sát thương kỹ năng 3★ giảm từ 1.240% xuống 1.160% SMPT."],
      ["Sona", "Năng lượng tối đa tăng từ 220 lên 240. Năng lượng hồi mỗi nhịp K/DA 3 giây giảm từ 30 xuống 22."],
      ["Collab", "Giảm giá trị quà ở giai đoạn 3, 4 và 5. Giảm thêm xác suất nhận tướng 3 vàng ở giai đoạn 3 và 4."],
    ],
    fixes: [
      "Bản sửa lỗi 07/12 xử lý giật hình do ghi log và trao bù phần thưởng trong bộ theo dõi Ionic Spark.",
      "Điều kiện mở Lee Sin tính cả giao tranh với đội hình bóng. Sửa tính thứ hạng khi bị loại bởi nhiệm vụ Cổ Phong và lỗi tướng bất tử trong Cặp Đôi Hoàn Hảo.",
      "Locke và Briar bỏ qua mục tiêu không thể bị chọn bằng đòn đánh. Locke gây đúng sát thương kỹ năng kể cả khi đứng sẵn trong tầm.",
    ],
  },
};

const dataTftSource = {
  comps: "https://www.datatft.com/comps?lang=vn",
  explorer: "https://www.datatft.com/explorer",
  items: "https://www.datatft.com/items?lang=vn",
  augments: "https://www.datatft.com/augment/tier?lang=vn",
  tips: "https://www.datatft.com/tip",
};

const patchNews = [
  {date:"15/12/2026",tag:"19.1c · La Casita",title:"Vayne–Graves lên S; Vladimir và Jinx Jazz lên A",
    text:"Ấn bản r1308 của La Casita có bàn mẫu khớp các hướng này, cùng bản 19.1c và mới hơn nguồn đã lưu. Ionic Spark lên B. Jax cấp 9 dùng Tibbers và Zeri được giữ như một nhánh tham khảo; không đổi tier A của bàn Jax cấp 8.",
    url:"https://lacasitadeltft.com/en/tierlist/comps/19",source:"La Casita · Ấn bản r1308",comps:["academy-vayne-graves","classic-vladimir","ionic-jazz","ionic-spark"]},
  {date:"15/12/2026",tag:"19.1c · Tạo Tác",title:"Làm mới dữ liệu người cầm cho 33 Tạo Tác",
    text:"Alt Builds dùng 411 cặp tướng–trang bị từ TFT Ninja 19.1c, mỗi cặp có ít nhất 500 ván và chênh lệch hạng tốt hơn. Đây là thống kê từng món; gợi ý ghép cùng đồ trên bàn được ghi riêng với bộ đồ có nguồn đầy đủ.",
    url:"https://tft.ninja/items",source:"TFT Ninja · mọi bậc rank"},
  {date:"15/12/2026",tag:"Nguồn · Google Sheets",title:"Đã kiểm tra cả ba tab của trang tính Raptor",
    text:"Sửa liên kết tới đúng 19 hàng đội hình và bổ sung ghi chú có nguồn cho sáu bài. Bảng cập nhật ngày 04/12 được giữ như hướng dẫn lịch sử; không dùng ngày kiểm tra hôm nay để thay tier 19.1c mới hơn. Tab Unit Holds ghi ngày 10/04, còn Coaching không phải dữ liệu đội hình.",
    url:"https://docs.google.com/spreadsheets/d/1TpYTJGaT2wCZmW0s3x1n8RYyLsVdE72qdilO5FklPms/edit?gid=0",source:"Raptor comps set19"},
  {date:"15/12/2026",tag:"19.2 · Lịch Riot",title:"19.2 đã có lịch, đang chờ xác nhận Live",
    text:"Lịch chính thức ghi ngày 15/12 theo giờ Pacific, tương ứng khoảng ngày 15–16/12 ở Việt Nam. Chưa có giờ mở máy chủ Việt Nam được xác nhận ở đây. Đội hình hiện tại vẫn dùng 19.1c.",
    url:livePatch.next.source,source:"Lịch Riot"},
  {date:"15/12/2026",tag:"19.1c · TFT Academy",title:"Ahri–Alune xuống B; các khung Dũng Sĩ phép xuống C",
    text:"Academy hạ Ahri–Alune từ A xuống B, Yuumi Dũng Sĩ và Kayle 6 Dũng Sĩ từ B xuống C. Jax–Seraphine hiện chọn A từ Academy vì bài này được sửa sau đánh giá S của TFT Flex.",
    url:"https://tftacademy.com/tierlist/comps/19",source:"TFT Academy",comps:["ahri-lv8","juggernatu-is-back","academy-kayle-juggernauts"]},
  {date:"13–14/12/2026",tag:"19.1c · TFT Flow",title:"Renata Vệ Sĩ và Ionic Spark được TFT Flow xếp C",
    text:"Renata có nhánh 6 Vệ Sĩ sớm nhờ Ấn trên Renata ở cấp 6. Khi đủ quân gốc và có món thứ ba, chuyển Ấn sang quân khác. Bàn Ionic Spark dùng Leona được ghi riêng với nhánh K’Sante của Academy.",
    url:"https://tftflow.com/change-log/set19",source:"Nhật ký TFT Flow",comps:["renata-bodyguards","ionic-spark"]},
  {date:"15/12/2026",tag:"19.1c · DataTFT",title:"Đã có thống kê trang bị mới của 19.1c",
    text:"Làm mới 136 trang bị từ mẫu 678.848 ván Kim Cương trở lên, cùng 17 đối chiếu đội hình. Tỷ lệ xuất hiện, hạng trung bình, Top 4, tỷ lệ thắng và tướng cầm đồ đều lấy từ mẫu mới. Tier lõi vẫn giữ mẫu 19.1 đã xác minh trước đó.",
    url:"https://www.datatft.com/items?lang=vn",source:"Trang bị DataTFT"},
  {date:"15/12/2026",tag:"19.1c · Hướng dẫn",title:"Ashe–Lulu ưu tiên đồ tank và Ashe trước",
    text:"Hoàn thiện đồ Annie và Ashe để giữ máu, rồi bổ sung mana/AP cho Lulu. Roll cấp 6 cho dàn 2★, giữ vàng trên 50 để tìm 3★; hoàn thành chủ lực rồi lên cấp thêm Dũng Sĩ.",
    url:"https://tftacademy.com/tierlist/comps/set-19-ashe-lulu",source:"Ashe–Lulu TFT Academy",comps:["academy-ashe-lulu"]},
];

const dataTftTips = [
  ["Giữ 80 vàng khi dùng Đầu Tư", "Lõi kiểm tra số vàng ở lúc kết toán vòng. Nếu muốn nhận 3 lượt làm mới, tính giá mua tướng và XP trước khi tiêu xuống dưới 80 vàng."],
  ["Quà Tặng Thêm hợp bàn Collab", "Quả cầu trắng từ Collab có thể kích hoạt Quà Tặng Thêm. Tướng thưởng từ Ăn Trộm cũng rơi dưới dạng cầu, nên có thể dùng hai lõi cùng nhau."],
  ["Xếp Lee Sin theo mục tiêu muốn bắt", "Từ lần tung chiêu thứ hai, chuỗi đòn có Thiên Quyền để đánh dấu mục tiêu. Thiên Quyền sau đó gây thêm sát thương chuẩn lên mục tiêu đã đánh dấu. Đặt Lee Sin cùng phía tank cần xử lý."],
  ["Tính lại khi ghép đồ trùng", "Nhiều Chùy Đoản Côn đã cộng đúng khuếch đại sát thương. Phần trăm máu từ Áo Choàng Gai Ánh Sáng cộng với các nguồn tăng máu theo phần trăm."],
];
