"use strict";

const livePatch = {
  version: "19.1c",
  released: "08/12/2026",
  date: "15/12/2026",
  source: "https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/",
  metaVersion: "19.1c",
  tierVersion: "19.2b",
  next: {
    version: "19.2",
    checked: "25/12/2026",
    note: "Bản cân bằng giữa kỳ ngày 18/12 của Riot giảm lá chắn Annie và sát thương đòn cường hóa Jax. R&B đã được tính lại vào điều kiện mở Smeech.",
    notes: "https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-2/",
    source: "https://support.riotgames.com/en-us/tft/events/patch-schedule-teamfight-tactics",
    changes: [
      {id:"da_varus19",type:"unit",direction:"buff",changes:[
        ["Năng lượng đầu / tối đa", "30 / 70", "30 / 65"],
      ],note:"Cần ít năng lượng hơn để tung chiêu. Có thể dùng Varus giữ đồ trong khung Encore đầu trận."},
      {id:"da_lillia19",type:"unit",direction:"buff",changes:[
        ["Hồi máu ở 1★ / 2★ / 3★ / 4★", "305 / 375 / 575 / 775% SMPT", "330 / 400 / 600 / 800% SMPT"],
      ]},
      {id:"da_neeko19",type:"unit",direction:"buff",changes:[
        ["Sát thương kỹ năng ở 1★ / 2★ / 3★ / 4★", "70 / 105 / 155 / 275% SMPT", "74 / 110 / 165 / 285% SMPT"],
      ]},
      {id:"da_ziggs19",type:"unit",direction:"nerf",changes:[
        ["Sát thương phép cộng thêm mỗi đòn đánh ở 1★ / 2★ / 3★", "37 / 56 / 84% SMPT", "33 / 50 / 75% SMPT"],
      ]},
      {id:"da_ashe19",type:"unit",direction:"adjust",changes:[
        ["Tỷ lệ áp dụng hiệu ứng đòn đánh mỗi mũi tên", "60%", "45%", "nerf"],
      ],note:"Lulu từng áp dụng hiệu ứng riêng của mình ở mức khoảng 33,3% mỗi mũi tên. Sau khi sửa, Lulu áp dụng đúng mức 45% trên cả ba mũi."},
      {id:"da_camille19",type:"unit",direction:"buff",changes:[
        ["Sát thương kỹ năng ở 1★ / 2★ / 3★ / 4★", "180 / 270 / 450 / 800% SMPT", "195 / 290 / 475 / 825% SMPT"],
      ]},
      {id:"da_gragas19",type:"unit",direction:"nerf",changes:[
        ["Hồi máu ở 1★ / 2★ / 3★ / 4★", "60 / 66 / 74 / 85% SMPT", "55 / 60 / 65 / 75% SMPT"],
      ],note:"Mô tả kỹ năng của Gragas 3★ cập nhật ngay khi gắn Ấn."},
      {id:"da_annie19",type:"unit",direction:"nerf",changes:[
        ["Lá chắn ở 1★ / 2★ / 3★ · 19.2b", "325 / 375 / 525% SMPT", "300 / 350 / 475% SMPT"],
      ],note:"Giảm chống chịu của Annie trong bài Ashe–Lulu và các bài reroll dùng Annie làm tank chính."},
      {id:"da_jax19",type:"unit",direction:"nerf",changes:[
        ["Sát thương tia EDM ở 1★ / 2★ / 3★", "50 / 75 / 115% SMPT", "42 / 63 / 100% SMPT"],
        ["Sát thương đòn cường hóa ở 1★ / 2★ / 3★ · 19.2b", "200 / 300 / 480% SMPT", "190 / 285 / 450% SMPT"],
      ]},
      {id:"da_lulu19",type:"unit",direction:"adjust",changes:[
        ["Sát thương cộng thêm từ kỹ năng Lulu", "Có thể tính sai hiệu suất đòn đánh", "Tính theo hệ số đòn đánh của đồng minh"],
      ],note:"Bản sửa cải thiện tương tác với Ashe và Graves."},
      {id:"da_renataglasc19",type:"unit",direction:"buff",changes:[
        ["Sát thương kỹ năng ở 1★ / 2★ / 3★ / 4★", "160 / 240 / 580 / 985% SMPT", "175 / 260 / 600 / 1.000% SMPT"],
      ]},
      {id:"da_seraphine19_indie",type:"unit",direction:"nerf",changes:[
        ["Sát thương kỹ năng ở 1★ / 2★ / 3★", "550 / 825 / 1.160% SMPT", "520 / 780 / 1.150% SMPT"],
      ],note:"Hai dạng Siêu Sao và Ngôi Sao Đang Lên được lưu đúng trong Công Cụ Xây Dựng Đội Hình."},
      {id:"da_tristana19",type:"unit",direction:"buff",changes:[
        ["Sát thương kỹ năng ở 1★ / 2★ / 3★ / 4★", "135 / 205 / 310 / 530% SMCK", "140 / 210 / 315 / 535% SMCK"],
      ]},
      {id:"da_briar19",type:"unit",direction:"buff",changes:[
        ["Sát thương đòn đánh cường hóa ở 1★ / 2★ / 3★", "80 / 120 / 190% SMCK", "83 / 125 / 210% SMCK"],
      ]},
      {id:"da_ekko19",type:"unit",direction:"buff",changes:[
        ["Tỷ lệ ghi nhận sát thương vào máu xám", "30%", "35%"],
      ]},
      {id:"da_evelynn19",type:"unit",direction:"nerf",changes:[
        ["Tỷ lệ bỏ qua kháng phép", "40%", "35%"],
      ],note:"Hiệu ứng hình ảnh khi ẩn thân phản ánh đúng lúc Evelynn miễn bị chọn làm mục tiêu đánh thường."},
      {id:"da_ksante19",type:"unit",direction:"buff",changes:[
        ["Lá chắn ở 1★ / 2★ / 3★ / 4★", "550 / 650 / 800 / 950% SMPT", "600 / 700 / 850 / 1.000% SMPT"],
      ]},
      {id:"da_braum19",type:"unit",direction:"adjust",changes:[
        ["Mô tả kỹ năng", "Thời lượng choáng hiển thị sai", "Hiện đúng 1 giây choáng"],
      ]},
      {id:"da_aurora19",type:"unit",direction:"adjust",changes:[
        ["Tầm nhảy tối đa khi tung chiêu", "10 ô", "4 ô", "nerf"],
        ["Tốc độ đạn đánh thường", "Mức cũ", "Bay nhanh hơn"],
      ]},
      {id:"da_garen19",type:"unit",direction:"nerf",changes:[
        ["Hồi máu ở 3★", "2.400% SMPT", "1.500% SMPT"],
        ["Sát thương kỹ năng ở 3★", "2.800% SMPT", "1.500% SMPT"],
      ]},
      {id:"da_graves19",type:"unit",direction:"adjust",changes:[
        ["Tỷ lệ áp dụng hiệu ứng đòn đánh", "60%", "40%", "nerf"],
      ],note:"Rìu Đại Mãng Xà mất bớt hiệu quả trên loạt đạn. Sửa lỗi Lulu cải thiện sức mạnh khi ghép hai tướng."},
      {id:"da_jinx19",type:"unit",direction:"buff",changes:[
        ["Sát thương mỗi tên lửa ở 1★ / 2★", "43 / 65% SMCK", "45 / 68% SMCK"],
      ]},
      {id:"da_kayle19",type:"unit",direction:"adjust",changes:[
        ["Thời lượng kỹ năng", "4 giây", "4,5 giây"],
      ],note:"Trước đây tốc độ đánh có thể khiến thời lượng thực tế dao động từ 4 đến 4,4 giây. Bản mới dùng thời lượng cố định."},
      {id:"da_leona19",type:"unit",direction:"nerf",changes:[
        ["Lá chắn ở 3★", "2.000% SMPT", "1.500% SMPT"],
      ]},
      {id:"da_shyvana19",type:"unit",direction:"nerf",changes:[
        ["Máu ở dạng Rồng 3★", "3.000", "2.000"],
      ]},
      {id:"da_thresh19",type:"unit",direction:"adjust",changes:[
        ["Hồi máu đầu kỹ năng ở 1★ / 2★", "320 / 440% SMPT", "340 / 475% SMPT", "buff"],
        ["Hồi máu đầu kỹ năng ở 3★", "2.000% SMPT", "1.500% SMPT", "nerf"],
      ]},
      {id:"da_yorick19",type:"unit",direction:"nerf",changes:[
        ["Hồi máu ở 3★", "2.000% SMPT", "1.500% SMPT"],
      ]},
      {id:"da_yuumi19",type:"unit",direction:"buff",changes:[
        ["Sát thương đĩa ở 1★ / 2★", "195 / 295% SMPT", "200 / 300% SMPT"],
        ["Tỷ lệ sát thương hất đổ lên mục tiêu chính", "40% sát thương", "45% sát thương"],
      ]},
      {id:"da_zac19",type:"unit",direction:"nerf",changes:[
        ["Hồi máu ở 3★", "2.500% SMPT", "1.500% SMPT"],
      ]},
      {id:"da_akalikda19",type:"unit",direction:"nerf",changes:[
        ["Sát thương nhận thêm của mục tiêu bị Akali đánh dấu", "10%", "8%"],
      ]},
      {id:"da_aphelios19",type:"unit",direction:"buff",changes:[
        ["Sức mạnh công kích cơ bản", "60", "65"],
        ["Sát thương kỹ năng ở 3★", "3.000% SMCK", "8.000% SMCK"],
      ]},
      {id:"da_drmundo19",type:"unit",direction:"buff",changes:[
        ["Giáp và kháng phép cơ bản", "60", "65"],
        ["Tỷ lệ hồi máu ngay khi dùng kỹ năng", "30%", "40%"],
        ["Hệ số máu của hồi máu kỹ năng", "10%", "12%"],
        ["Hệ số SMPT của hồi máu ở 1★ / 2★", "425 / 475% SMPT", "450 / 550% SMPT"],
      ],note:"Mô tả Hợp Đồng Thu Âm đã bỏ dòng hạn chế gắn trong giao tranh."},
      {id:"da_nidalee19",type:"unit",direction:"buff",changes:[
        ["Sát thương phóng lao ở 3★", "3.000% SMPT", "8.000% SMPT"],
        ["Sát thương vồ ở 3★", "2.000% SMPT", "4.000% SMPT"],
      ]},
      {id:"da_nunu19",type:"unit",direction:"buff",changes:[
        ["Số lần tung chiêu để kích Disco", "6", "5"],
      ]},
      {id:"da_pyke19",type:"unit",direction:"buff",changes:[
        ["Sát thương dấu X ở 3★", "4.000% SMCK", "8.000% SMCK"],
        ["Sát thương khi lướt ở 3★", "800% SMCK", "1.000% SMCK"],
        ["Sát thương lan ở 3★", "1.600% SMCK", "2.000% SMCK"],
      ]},
      {id:"da_twistedfate19",type:"unit",direction:"adjust",changes:[
        ["Sát thương lên mục tiêu chính ở 1★ / 2★", "110 / 165% SMPT", "125 / 190% SMPT", "buff"],
        ["Phần thưởng Ngũ Quý", "2 Twisted Fate + 1 Đe Thành Phần + 5 vàng", "1 Twisted Fate + 1 Đe Thành Phần + 12 vàng"],
      ]},
      {id:"da_vi19",type:"unit",direction:"adjust",changes:[
        ["Sát thương kỹ năng ở 3★", "1.500% SMCK", "8.000% SMCK", "buff"],
        ["Jax do Vi 3★ triệu hồi", "Có thể cầm đồ và gây sát thương Linh Thú", "Không nhận đồ hoặc gây sát thương Linh Thú"],
      ]},
      {id:"da_vladimir19",type:"unit",direction:"buff",changes:[
        ["Sát thương lần tung chiêu nhỏ ở 3★", "999% SMPT", "1.500% SMPT"],
      ],note:"Đèn chùm ở 3★ hiển thị đúng."},
      {id:"da_smeech19",type:"unit",direction:"buff",changes:[
        ["Sát thương cú vả đơn mục tiêu ở 1★ / 2★", "200 / 300% SMCK", "215 / 330% SMCK"],
        ["Lá chắn ở 1★ / 2★", "200 / 300% SMPT", "250 / 325% SMPT"],
      ],note:"Riot đã sửa lỗi R&B không được tính vào 9 hệ mở Smeech đầu bản 19.2. Smeech cũng đã tung chiêu được khi sang hỗ trợ đồng đội trong Cặp Đôi Hoàn Hảo."},
      {id:"da_sona19",type:"unit",direction:"adjust",changes:[
        ["Bản sao Sona 3★", "Có thể cầm đồ và gây sát thương Linh Thú", "Không nhận đồ hoặc gây sát thương Linh Thú"],
      ]},
      {name:"Arcanist",type:"trait",direction:"buff",changes:[
        ["SMPT cộng cho cả đội ở mốc 6", "30%", "35%"],
        ["SMPT cho tướng Pháp Sư ở mốc 6", "75%", "80%"],
      ]},
      {name:"Classical",type:"trait",direction:"adjust",changes:[
        ["Hồi máu ở mốc 4", "10%", "8%", "nerf"],
        ["Khuếch đại sát thương ở mốc 6", "35%", "38%", "buff"],
      ]},
      {name:"Heartsteel",type:"trait",direction:"buff",changes:[
        ["Hiệu ứng cường hóa ở mốc 7", "+120%", "+140%"],
      ]},
      {name:"Hitmaker",type:"trait",direction:"buff",changes:[
        ["SMCK của chủ lực ở mốc 4", "40%", "45%"],
      ]},
      {name:"Illbeats",type:"trait",direction:"adjust",changes:[
        ["Xác suất rơi vàng", "0–18%", "0–24%", "buff"],
        ["Vàng mỗi mạng ở giai đoạn 4", "2", "1", "nerf"],
        ["Vàng mỗi mạng từ giai đoạn 6", "3 / 4 / 6", "2", "nerf"],
      ]},
      {name:"Ionic Spark",type:"trait",direction:"adjust",changes:[
        ["Các đợt người hâm mộ ở mốc Kim Cương", "Hiệu quả cũ", "Mạnh dần trong giao tranh"],
        ["Nhắm mục tiêu của các đợt người hâm mộ", "Cách chọn cũ", "Chọn mục tiêu tốt hơn và bỏ qua 50% kháng phép"],
      ],note:"Các đợt người hâm mộ chạy lệch nhịp. Người hâm mộ lớn nhảy đúng khi hoàn tất ký tặng."},
      {name:"Jazz",type:"trait",direction:"adjust",changes:[
        ["Hiệu ứng riêng ở mốc 4", "Hiệu ứng mốc 4 cũ", "Tướng Jazz nhận thêm 50% hiệu ứng"],
      ],note:"Jazz có thêm hoạt ảnh ăn mừng riêng."},
      {name:"True Damage",type:"trait",direction:"buff",changes:[
        ["Tỷ lệ trừ Bling ở Mặt B", "20%", "10%"],
        ["Bling mỗi trận thua ở Mặt B", "20", "22"],
        ["Thắng ở Mặt B sau khi hoàn thành nhiệm vụ Kim Cương", "Bị trừ Bling", "Giữ nguyên Bling"],
      ],note:"Hiệu ứng hình ảnh kích hệ hiển thị đúng ở Mặt A."},
      {name:"Hyperpop",type:"trait",direction:"adjust",changes:[
        ["Nhận thưởng đầu giai đoạn chuẩn bị", "Có thể bị mất nếu vừa tắt hệ", "Vẫn nhận thưởng khi vừa tắt hệ"],
      ]},

      {id:"da_adaptivehelm",name:"Adaptive Helm",type:"item",direction:"buff",changes:[
        ["Giáp và kháng phép cộng thêm cho Đỡ Đòn và Đấu Sĩ","30","35"],
      ]},
      {id:"da_adaptivehelm_radiant",name:"Radiant Adaptive Helm",type:"item",direction:"buff",changes:[
        ["Giáp và kháng phép cộng thêm","80","85"],
      ]},
      {id:"da_dragonsclaw",name:"Dragon’s Claw",type:"item",direction:"buff",changes:[
        ["Máu tối đa cộng thêm","6%","9%"],
      ]},
      {id:"da_nashorstooth",name:"Nashor’s Tooth",type:"item",direction:"buff",changes:[
        ["Tốc độ đánh","10%","15%"],
      ]},
      {id:"da_steadfastheart",name:"Steadfast Heart",type:"item",direction:"buff",changes:[
        ["Máu","250","300"],
      ]},
      {id:"da_artifact_blightingjewel",name:"Blighting Jewel",type:"item",direction:"nerf",changes:[
        ["Kháng phép giảm trên mỗi lần kích hoạt","3","2"],
      ]},
      {id:"da_artifact_theindomitable",name:"Indomitable",type:"item",direction:"adjust",changes:[
        ["Mô tả giới hạn",null,"Ghi rõ mỗi tướng chỉ dùng được 1 bản."],
      ]},
      {id:"da_artifact_forbiddenidol",name:"Forbidden Idol",type:"item",direction:"buff",changes:[
        ["Tỷ lệ lá chắn chuyển thành máu tối đa","40%","50%"],
      ]},
      {id:"da_artifact_lichbane",name:"Lich Bane",type:"item",direction:"nerf",changes:[
        ["Sát thương phép cộng thêm theo giai đoạn","200 / 200 / 300 / 400 / 500 / 600 / 600 / 600","175 / 175 / 275 / 375 / 475 / 575 / 575 / 575"],
      ]},
      {id:"da_artifact_rapidfirecannon",name:"Rapid Firecannon",type:"item",direction:"buff",changes:[
        ["Khuếch đại sát thương","5%","8%"],
      ]},
      {id:"da_artifact_seekersarmguard",name:"Seeker’s Armguard",type:"item",direction:"buff",changes:[
        ["Giáp và kháng phép","10","15"],
        ["Hút máu toàn phần","20%","25%"],
      ]},
      {name:"Gold Subscription",type:"system",direction:"adjust",changes:[
        ["Nhận vàng từ kỳ ngộ","Chỉ ở các giai đoạn lẻ do lỗi","Mỗi giai đoạn"],
      ]},
      {name:"Superstar",type:"system",direction:"adjust",changes:[
        ["Số vòng để nhận tướng","2","3","nerf"],
        ["Vòng được tính","Chỉ giao tranh với người chơi","Mọi giao tranh"],
      ]},
      {name:"Kho Quà và máy bắn tướng",type:"mode",direction:"adjust",changes:[
        ["Lượng chiến lợi phẩm",null,"Giảm lượng quà trong chế độ Cặp Đôi Hoàn Hảo.","nerf"],
        ["Gói nhân bản 1","1 Nhân Bản Tướng lớn + 10 vàng","3 Nhân Bản Tướng nhỏ + 10 vàng"],
        ["Gói nhân bản 2","2 Nhân Bản Tướng nhỏ","1 Nhân Bản Tướng nhỏ + 2 Nhân Bản Tướng tí hon"],
        ["Hồi máy bắn tướng 1 vàng","3 vòng","2 vòng","buff"],
        ["Tỉ lệ ra tướng mở khóa không bị tranh",null,"Điều chỉnh mức giảm xác suất riêng cho Cặp Đôi Hoàn Hảo."],
        ["Hiệu ứng máy bắn",null,"Thấy quả cầu khi gửi tướng hoặc đồ. Cập nhật trạng thái khi rê chuột."],
      ]},
      {name:"Sửa lỗi Cặp Đôi Hoàn Hảo",type:"mode",direction:"adjust",changes:[
        ["Thăm dò",null,"Xem được thời gian hồi máy bắn của đồng đội và đối thủ."],
        ["Akali",null,"Mô tả Freestyle ghi đúng đổi cửa hàng."],
        ["Viện trợ",null,"Zeri, Rakan cùng phân thân tham chiến đúng. Smeech dùng được kỹ năng, Teemo 3★ tung chiêu khi viện trợ."],
      ]},
      {name:"Hold the Line",type:"fix",direction:"adjust",changes:[
        ["Cộng SMCK",null,"Tuyến sau nhận SMCK ngay cả khi hàng đầu có đồng minh không phải tướng."],
        ["Mô tả",null,"Bỏ khoảng trắng thừa."],
      ]},
      {name:"Mô tả lõi và hiệu ứng",type:"fix",direction:"adjust",changes:[
        ["Partial Ascension, Ascension và Mad Science",null,"Mô tả xác định đúng đối tượng là đồng minh."],
        ["Slightly Magic Roll và Magic Roll",null,"Ghi rõ hiệu ứng phóng to đồng minh còn cộng máu."],
        ["Spreading Roots, Cry Me A River, Flowing Tears, Cybernetic Uplink",null,"Sửa lỗi chữ trong mô tả."],
        ["Good FOURtune",null,"Khóa cửa hàng trước khi nhận lõi vẫn giữ lượt xuất hiện bảo đảm của tướng vừa mở."],
        ["Upward Mobility",null,"Nhận máu đúng khi đang ở 100 máu, giữ cách chia vạch thanh XP."],
      ]},
      {name:"Mô tả và hiệu ứng trang bị",type:"fix",direction:"adjust",changes:[
        ["Vương Miện Hoàng Gia Ánh Sáng",null,"Hiển thị lại đúng tên."],
        ["Mogul’s Mail và Seeker’s Armguard",null,"Cộng dồn được giữ qua hoạt ảnh ăn mừng."],
        ["Hợp đồng của Dr. Mundo",null,"Xóa dòng nói rằng không thể trang bị trong giao tranh."],
        ["Vuốt Rồng Ánh Sáng",null,"Hiển thị hiệu ứng như Vuốt Rồng thường."],
      ]},
      {name:"Hiệu ứng và mô tả tộc hệ",type:"fix",direction:"adjust",changes:[
        ["Ionic Spark Kim Cương",null,"Fan lớn ăn mừng sau khi ký tặng xong. Các tốp fan chạy lệch nhịp, chọn mục tiêu hợp lý hơn và bỏ qua 50% kháng phép."],
        ["Pentakill Kim Cương",null,"Nhặt được Lightbringer không còn làm số hạ gục bị tính hai lần."],
        ["K/DA",null,"Sửa lỗi chữ trong mô tả."],
        ["True Damage Mặt A",null,"Phát đúng hiệu ứng kích hoạt."],
      ]},
      {name:"Chọn ô, hoạt ảnh và Team Planner",type:"fix",direction:"adjust",changes:[
        ["Tướng lướt",null,"Giảm khả năng lao vào góc phải dưới khi hai ô bên cạnh đã có đồng minh."],
        ["Kayn, Taliyah, Vladimir và Locke",null,"Sửa lần lượt hoạt ảnh Sát Thủ Bóng Tối, sóng, đèn chùm 3★ và đường bay của đinh."],
        ["Dancing and Prancing",null,"Hiệu ứng xuất hiện đúng chỗ."],
        ["Gragas 3★ và Evelynn",null,"Mô tả Gragas cập nhật ngay khi gắn Ấn. Hiệu ứng ẩn mình của Evelynn khớp với khả năng bị chọn làm mục tiêu."],
        ["Seraphine",null,"Team Planner giữ đúng dạng Superstar và Rising Star."],
      ]},

      {name:"Hundred Percent Chance Of Slay",aliases:"100% Chance of Slay",type:"augment",direction:"adjust",changes:[
        ["Tướng nhận khi chọn lõi", "—", "1 Kai’Sa và 1 Evelynn"],
        ["Chí mạng mỗi đòn đánh của Kai’Sa mạnh nhất", "—", "+3% cho Kai’Sa và Evelynn mạnh nhất"],
        ["Khi Evelynn đạt 100% Tỷ Lệ Chí Mạng", "—", "Hành quyết kẻ địch dưới 12% Máu"],
      ],note:"Lõi mới."},
      {name:"Crests & Crowns",type:"augment",direction:"adjust",changes:[
        ["Cách nhận tướng từ lõi Ấn và Vương Miện", "Nhặt tướng từ quả cầu", "Tướng vào thẳng hàng chờ. Hàng chờ đầy thì tướng lên sân."],
      ]},
      {id:"da_19_truedamageprismatictour3",name:"True Damage Prismatic Tour",type:"augment",direction:"buff",changes:[
        ["Máu tối thiểu để gặp lõi", "50", "40"],
        ["Mẫu chuỗi được dùng cho nhiệm vụ", "Có mẫu 4 trận thua", "Bỏ mẫu 4 trận thua"],
      ]},
      {id:"da_19_ionicsparkprismatictour3",name:"Ionic Spark Prismatic Tour",type:"augment",direction:"adjust",changes:[
        ["Tướng trên ô ký tặng", "Không yêu cầu sao", "Cần tướng 2★", "nerf"],
        ["Sát thương mỗi đợt sóng", "595", "700", "buff"],
      ]},
      {id:"da_19_kdaprismatictourplus3",name:"K/DA Prismatic Tour+",type:"augment",direction:"adjust",changes:[
        ["Máy Sao Chép Tướng Cỡ Nhỏ", "Có", "Bỏ", "nerf"],
        ["Lượt đổi cửa hàng miễn phí", "6", "8", "buff"],
      ]},
      {id:"da_19_pentakillprismatictour3",name:"Pentakill Prismatic Tour",type:"augment",direction:"buff",changes:[
        ["Sát thương của quỷ", "10% Máu tối đa", "12% Máu tối đa"],
      ]},
      {id:"da_elise19_heroaugment1",name:"Bite Marks",type:"augment",direction:"buff",changes:[
        ["Hệ số sát thương lên tướng Đỡ Đòn", "30%", "40%"],
      ]},
      {id:"da_olaf19_heroaugment1",name:"Axe Crescendo",type:"augment",direction:"buff",changes:[
        ["Sát thương kỹ năng Olaf ở 1★ / 2★ / 3★ / 4★", "155 / 235 / 375 / 640", "165 / 250 / 400 / 680"],
      ]},
      {id:"da_swiftstriker19_deathbyathousandcuts2",name:"1000 Cuts · Death by a Thousand Cuts",type:"augment",direction:"nerf",changes:[
        ["Vàng ở mốc nhận thưởng", "12 vàng", "7 vàng"],
      ]},
      {id:"da_19_aimhigh2",name:"Aim High",type:"augment",direction:"buff",changes:[
        ["Vàng khi mua tướng vừa mở khóa", "0", "7 vàng"],
      ]},
      {id:"da_cheatcode1",name:"Cheat Code",type:"augment",direction:"adjust",changes:[
        ["Chuỗi thao tác từ giai đoạn 5", "Chuỗi cũ", "Ngắn hơn", "buff"],
        ["Vàng từ giai đoạn 6", "Mức cũ", "Giảm", "nerf"],
      ]},
      {id:"da_cheatcodegold2",name:"Cheat Code II",type:"augment",direction:"adjust",changes:[
        ["Chuỗi thao tác từ giai đoạn 5", "Chuỗi cũ", "Ngắn hơn", "buff"],
        ["Vàng ở giai đoạn 3 và 4", "Mức cũ", "Tăng", "buff"],
        ["Vàng từ giai đoạn 6", "Mức cũ", "Giảm", "nerf"],
      ]},
      {id:"da_cheatcodeprismatic3",name:"Cheat Code III",type:"augment",direction:"adjust",changes:[
        ["Chuỗi thao tác từ giai đoạn 5", "Chuỗi cũ", "Ngắn hơn", "buff"],
        ["Vàng từ giai đoạn 2 đến 5", "Mức cũ", "Tăng", "buff"],
        ["Vàng ở giai đoạn 6", "Mức cũ", "Giảm", "nerf"],
      ]},
      {id:"da_cloning3",name:"Cloning",type:"augment",direction:"adjust",changes:[
        ["Xác suất nhận tướng giá cao", "Phân bố cũ", "Tăng nhẹ"],
      ]},
      {id:"da_cognitiveoverload2",name:"Cognitive Overload",type:"augment",direction:"buff",changes:[
        ["Vàng nhận được", "7 vàng", "11 vàng"],
      ]},
      {id:"da_jazz19_digonthis2",name:"Dig on This",type:"augment",direction:"buff",changes:[
        ["Máu và khuếch đại sát thương Jazz nhận thêm từ hệ", "150%", "220%"],
      ]},
      {id:"da_dummify1",name:"Dummify",type:"augment",direction:"buff",changes:[
        ["Tỷ lệ Máu từ đồng minh chuyển cho Hình Nhân", "60%", "75%"],
      ]},
      {id:"da_epoch2",name:"Epoch",type:"augment",direction:"buff",changes:[
        ["Lượt đổi miễn phí mỗi lần nhận quà", "2", "3"],
      ]},
      {id:"da_epochplus2",name:"Epoch+",type:"augment",direction:"buff",changes:[
        ["Lượt đổi miễn phí mỗi lần nhận quà", "2", "3"],
      ]},
      {id:"da_18_fourcing2",name:"FOURcing",type:"augment",direction:"buff",changes:[
        ["Máu cộng cho cả đội mỗi món trên tướng được cấp", "100", "120"],
      ]},
      {id:"da_levelup3",name:"Level Up!",type:"augment",direction:"nerf",changes:[
        ["XP nhận ngay", "10", "8"],
        ["Mỗi vạch trên thanh XP", "Vạch cũ", "6 XP", "adjust"],
      ]},
      {id:"da_madscience3",name:"Mad Science",type:"augment",direction:"nerf",changes:[
        ["SMCK và SMPT của quân được phóng to", "20%", "16%"],
        ["Tốc Độ Đánh của quân bị thu nhỏ", "20%", "16%"],
      ]},
      {id:"da_makeshiftarmori1",name:"Makeshift Armor I",type:"augment",direction:"buff",changes:[
        ["Đối tượng được nhận giáp và kháng phép", "Tướng", "Cả đồng minh không phải tướng đủ điều kiện"],
      ]},
      {id:"da_makeshiftarmorii2",name:"Makeshift Armor II",type:"augment",direction:"buff",changes:[
        ["Giáp và Kháng Phép", "50", "55"],
        ["Đối tượng được nhận giáp và kháng phép", "Tướng", "Cả đồng minh không phải tướng đủ điều kiện"],
      ]},
      {id:"da_augment19_manager_managementtrackplus3",name:"Management Track+",type:"augment",direction:"buff",changes:[
        ["Vàng cần tích để nhận quà", "25", "20"],
      ]},
      {id:"da_truedamage19_painintopassion3",name:"Pain into Passion",type:"augment",direction:"adjust",changes:[
        ["Thời điểm trao vàng", "Cuối giao tranh", "Giai đoạn chuẩn bị kế tiếp"],
      ]},
      {id:"da_promisedprotection2",name:"Promised Protection",type:"augment",direction:"nerf",changes:[
        ["Năng Lượng nhận thêm từ mọi nguồn với Lời Thề Hộ Vệ", "20%", "15%"],
      ]},
      {id:"da_19_pyramidscheme3",name:"Pyramid Scheme",type:"augment",direction:"nerf",changes:[
        ["Vàng lấy từ người chơi chưa tham gia mô hình", "3 vàng", "1 vàng"],
      ]},
      {id:"da_randuinsomenaugment2",name:"Randuin’s Omen",type:"augment",direction:"buff",changes:[
        ["Giáp và Kháng Phép", "33", "40"],
      ]},
      {id:"da_augment19_heartsteel_smallsquad2",name:"Small Squad",type:"augment",direction:"buff",changes:[
        ["Mức tăng chỉ số Heartsteel khi bày ít hơn 3 tướng hệ này", "125%", "140%"],
      ]},
      {id:"da_submittothepit2",name:"Submit to the Pit",type:"augment",direction:"nerf",changes:[
        ["SMCK và SMPT nhận mỗi giây", "3%", "2,5%"],
      ]},
      {id:"da_kda19_starpower2",name:"Star Power",type:"augment",direction:"adjust",changes:[
        ["Trạng thái", "Có thể xuất hiện", "Tạm tắt, dự kiến làm lại ở 19.3"],
        ["Lõi loại trừ lẫn nhau", "—", "Weight the Worth"],
      ]},
      {id:"da_18_weighttheworth2",name:"Weight the Worth",type:"augment",direction:"adjust",changes:[
        ["Lõi loại trừ lẫn nhau", "—", "Double Trouble"],
      ]},
      {id:"da_bonusgift2",name:"Bonus Gifts",type:"augment",direction:"adjust",changes:[
        ["Mô tả xác suất xuất hiện quả cầu", "Mô tả cũ", "Nêu rõ vật phẩm rơi ngoài vòng PvE ít tạo quả cầu hơn"],
      ],note:"Chỉ sửa mô tả."},
      {id:"da_luckyglovesplus3",name:"Lucky Gloves+",type:"augment",direction:"adjust",changes:[
        ["Giao diện theo dõi tiến độ", "—", "Hiện bộ đếm vòng"],
      ]},
      {id:"da_itsmebaby2",name:"It’s Me Baby",type:"augment",direction:"adjust",changes:[
        ["Giao diện theo dõi tiến độ", "—", "Hiện tổng vàng đã tạo"],
      ]},
      {id:"da_pandorasbench1",name:"Pandora’s Bench",type:"augment",direction:"adjust",changes:[
        ["Xác suất nhận tướng nhiều sao", "Cách tính cũ", "Tính sát hơn theo số bản sao còn trong quỹ"],
        ["Quỹ không đủ bản sao cho mốc sao", "Vẫn có thể nhận ở mốc đó", "Không thể nhận tướng ở mốc sao đó"],
      ]},
      {id:"da_pandorasbox3",name:"Pandora’s Box · Supercombobulator",type:"augment",direction:"adjust",changes:[
        ["Tên lõi", "Pandora’s Box", "Supercombobulator"],
      ]},
      {id:"da_strangeduet1",name:"Strange Duet",type:"augment",direction:"adjust",changes:[
        ["Nhắc nhở khi có tối đa 1 cặp trong một vòng", "—", "Hiện thông báo"],
      ]},
      {id:"da_19_arcanistcirclet3",name:"Arcanist Circlet",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Swain", "Swain và Karthus"],
      ]},
      {id:"da_19_arcanistcrown3",name:"Arcanist Crown",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Swain", "Swain và Ziggs"],
      ]},
      {id:"da_19_oceansongcirclet3",name:"Beach Pop Circlet",type:"augment",direction:"adjust",changes:[
        ["Tướng được cấp", "Syndra", "Renekton"],
      ]},
      {id:"da_19_oceansongcrown3",name:"Beach Pop Crown",type:"augment",direction:"nerf",changes:[
        ["Trang bị được cấp", "Bùa Xanh", "Nước Mắt Nữ Thần"],
      ]},
      {id:"da_19_heartsteelcirclet3",name:"Heartsteel Circlet",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "K’Sante", "K’Sante và Ezreal"],
      ]},
      {id:"da_19_heartsteelcrown3",name:"Heartsteel Crown",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "K’Sante", "K’Sante và Kayn"],
      ]},
      {id:"da_19_hitmakercirclet3",name:"Hitmaker Circlet",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Senna", "Senna và Lucian"],
      ]},
      {id:"da_19_hitmakercrown3",name:"Hitmaker Crown",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Senna", "Senna và Lucian"],
      ]},
      {id:"da_19_illbeatscrown3",name:"Illbeats Crown",type:"augment",direction:"nerf",changes:[
        ["Trang bị được cấp", "Ngọn Giáo Shojin", "Kiếm B.F."],
      ]},
      {id:"da_19_ionicsparkcrown3",name:"Ionic Spark Crown",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Elise", "Elise và Annie"],
      ]},
      {id:"da_19_jazzcirclet3",name:"Jazz Circlet",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Bard", "Bard và Lucian 2★"],
      ]},
      {id:"da_19_jazzcrown3",name:"Jazz Crown",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Galio", "Galio và Lucian"],
      ]},
      {id:"da_19_kdacrown3",name:"K/DA Crown",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Neeko", "Neeko và Gragas"],
      ]},
      {id:"da_19_pentakillcirclet3",name:"Pentakill Circlet",type:"augment",direction:"adjust",changes:[
        ["Tướng được cấp", "Viego", "Karthus"],
      ]},
      {id:"da_19_renegadecrown3",name:"Renegade Crown",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "1 Qiyana", "2 Qiyana"],
      ]},
      {id:"da_19_swiftstrikercirclet3",name:"Swiftstriker Circlet",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Bard", "Bard và Yunara 2★"],
      ]},
      {id:"da_19_swiftstrikercrown3",name:"Swiftstriker Crown",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Bard", "Bard và Jax"],
      ]},
      {id:"da_19_truedamagecirclet3",name:"True Damage Circlet",type:"augment",direction:"buff",changes:[
        ["Tướng được cấp", "Ekko", "Ekko và Qiyana"],
      ]},
    ],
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
  {date:"25/12/2026",tag:"19.2b · Đội hình",title:"Jinx–Xayah Cổ Phong và tier mới cho Draven–Kai’Sa",
    text:"Thêm Jinx–Xayah 4 Cổ Phong, 5 Ionic Spark. Draven–Kai’Sa 4 Xạ Thuật Sư lên S theo TFT Academy. Ashe–Lulu reroll xuống B.",
    url:"https://tftacademy.com/tierlist/comps",source:"TFT Academy",comps:["jinx-xayah-gu-feng","illbeats-draven","academy-ashe-lulu"]},
  {date:"25/12/2026",tag:"19.2b · Bàn Flex",title:"Thêm nhánh Amumu và Viego–Garen",
    text:"Malzahar có bàn Amumu Phi Thường. Senna có bàn Amumu Cổ Phong. Draven–Viego thêm nhánh Garen Biên Đạo. Mordekaiser–Nidalee có bậc A cho bàn 9 thêm Rell.",
    url:"https://www.pivottft.com/patches/19-2b/",source:"PivotTFT · Báo cáo 19.2b",comps:["malzahar-amumu","senna-gu-feng","draven-viego-garen","pentakill"]},
  {date:"24/12/2026",tag:"19.2b · Đội hình",title:"Cập nhật tier và thêm Graves · Aurora Ngoại Đạo",
    text:"Cập nhật theo các bàn trùng của Mobalytics, TFT Academy và La Casita. Bàn Graves mới dùng Zac đỡ đòn, Aurora cầm đồ phép và Pyke hoàn thành 5 Ngoại Đạo. Aphelios Biên Đạo có lựa chọn Rell thay Ahri ở cấp 9.",
    url:"https://mobalytics.gg/tft/guides/best-tft-comps",source:"Mobalytics · Tier list 23/12",comps:["renegade-graves-aurora","rb-jazz-mel-locke-duo","jazz-kayle","aphelios-choreographer"]},
  {date:"24/12/2026",tag:"19.2b · Thống kê",title:"Làm mới số liệu Kim Cương+ và mẹo chơi",
    text:"DataTFT có 29 đối chiếu đội hình, 136 trang bị và hai mẹo mới về R&B mở Smeech và Giáp Lưới mở Alistar. Tạo Tác dùng mẫu người cầm 19.2b của TFT Ninja.",
    url:"https://www.datatft.com/comps?lang=vn",source:"DataTFT · Kim Cương+"},
  {date:"18/12/2026",tag:"19.2b · Riot",title:"Giảm lá chắn Annie và sát thương Jax",
    text:"Annie 3★ còn 475% SMPT lá chắn, Jax 3★ còn 450% SMPT ở đòn cường hóa. Riot cũng xác nhận R&B đã được tính lại để mở Smeech.",
    comps:["academy-ashe-lulu","edm-jax"],route:"#ban-va/thay-doi",url:livePatch.next.notes,source:"Ghi chú Riot"},
  {date:"16/12/2026",tag:"19.2 · Riot",title:"Riot công bố bản cân bằng 19.2",
    text:"Varus dễ tung kỹ năng hơn, Jazz 4 đổi cách chia sức mạnh và nhiều lõi Vòng Tròn, Vương Miện đổi tướng đi kèm. Bảng 19.2 có từng thay đổi theo nhóm.",
    route:"#ban-va/thay-doi",url:livePatch.next.notes,source:"Ghi chú Riot"},
  {date:"15/12/2026",tag:"Mẹo · DataTFT",title:"Đã bổ sung đủ 45 mục mẹo DataTFT Mùa 19 PC",
    text:"Thư viện có tìm kiếm theo tướng, trang bị và lõi, lọc chủ đề hoặc loại ghi chú. Mỗi mục giữ ngày nguồn sửa và link gốc. Phân biệt lỗi đã sửa, ghi nhận cần theo dõi và đối chiếu Cờ Vàng; đã điều chỉnh ghi chú Garen theo thay đổi Synthwave 19.1c.",
    url:"https://www.datatft.com/tip?lang=vn&season=19&platform=1",source:"Mẹo DataTFT"},
  {date:"15/12/2026",tag:"19.1c · La Casita",title:"Vayne–Graves lên S; Vladimir và Jinx Jazz lên A",
    text:"Ấn bản r1308 của La Casita có bàn mẫu khớp các hướng này, cùng bản 19.1c và mới hơn nguồn đã lưu. Ionic Spark lên B. Jax cấp 9 dùng Tibbers và Zeri được giữ như một nhánh tham khảo; không đổi tier A của bàn Jax cấp 8.",
    url:"https://lacasitadeltft.com/en/tierlist/comps/19",source:"La Casita · Ấn bản r1308",comps:["academy-vayne-graves","classic-vladimir","ionic-jazz","ionic-spark"]},
  {date:"15/12/2026",tag:"19.1c · Tạo Tác",title:"Làm mới dữ liệu người cầm cho 33 Tạo Tác",
    text:"Alt Builds dùng 411 cặp tướng–trang bị từ TFT Ninja 19.1c, mỗi cặp có ít nhất 500 ván và chênh lệch hạng tốt hơn. Đây là thống kê từng món; gợi ý ghép cùng đồ trên bàn được ghi riêng với bộ đồ có nguồn đầy đủ.",
    url:"https://tft.ninja/items",source:"TFT Ninja · mọi bậc rank"},
  {date:"15/12/2026",tag:"Nguồn · Google Sheets",title:"Đã kiểm tra cả ba tab của trang tính Raptor",
    text:"Sửa liên kết tới đúng 19 hàng đội hình và bổ sung ghi chú có nguồn cho sáu bài. Bảng cập nhật ngày 04/12 được giữ như hướng dẫn lịch sử; không dùng ngày kiểm tra hôm nay để thay tier 19.1c mới hơn. Tab Unit Holds ghi ngày 10/04, còn Coaching không phải dữ liệu đội hình.",
    url:"https://docs.google.com/spreadsheets/d/1TpYTJGaT2wCZmW0s3x1n8RYyLsVdE72qdilO5FklPms/edit?gid=0",source:"Raptor comps set19"},
  {date:"15/12/2026",tag:"19.2 · Lịch Riot",title:"Lịch phát hành bản 19.2",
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
