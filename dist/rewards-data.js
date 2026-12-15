"use strict";

const TFT_REWARD_SOURCE = "https://tftflow.com/tables/set19/";
const TFT_REWARD_LOCALIZATION = "https://www.littlebuddybot.com/vi/trait-tables/";
const TFT_REWARD_RIOT = "https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/";

const TFT_REWARD_TABLES = {
  "true-damage": {
    title: "True Damage", art: "Senna", unit: "Hào Nhoáng",
    headline: "Đổi Hào Nhoáng lấy một gói quà sau mỗi 4 giao tranh người chơi.",
    mechanics: [
      ["Mặt A · Thắng", "Mốc 3 / 5 cho 15 / 20 Hào Nhoáng khi thắng và 2 / 4 mỗi lần tướng True Damage hạ gục."],
      ["Mặt B · Thua", "Mỗi trận thua cho 20 Hào Nhoáng + 4 theo từng trận thua liên tiếp ở Mặt B. Trận thắng trừ 20% số đang có."],
      ["Chọn nhận quà hoặc tích tiếp", "Tìm mốc cao nhất đã đạt để xem các gói có thể nhận. Mỗi dòng là một gói quà."]
    ],
    rows: [
      [0, [[50, "Nam Châm Ma Thuật"], [50, "Búa Rèn"]]],
      [30, [[33.33, "2 vàng"], [33.33, "Tướng 2 vàng ngẫu nhiên"], [33.33, "Qiyana"]]],
      [60, [[33.33, "Tướng 2 vàng + tướng 3 vàng ngẫu nhiên"], [33.33, "5 vàng"], [33.33, "Máy Sao Chép Tướng Cỡ Nhỏ"]]],
      [100, [[25, "1 mảnh trang bị"], [25, "9 vàng"], [25, "3 tướng 3 vàng ngẫu nhiên"], [25, "3 vàng + 2 tướng True Damage 3 vàng"]]],
      [150, [[25, "6 vàng + 2 tướng 3 vàng ngẫu nhiên"], [25, "5 vàng + Máy Sao Chép Tướng Cỡ Nhỏ"], [25, "4 vàng + 1 mảnh trang bị"], [25, "Ekko + Qiyana + 1 mảnh ngẫu nhiên"]]],
      [225, [[25, "2 vàng + 1 Ấn"], [25, "4 vàng + tướng 4 vàng ngẫu nhiên + 1 mảnh"], [25, "2 mảnh ngẫu nhiên"], [25, "12 vàng + 1 mảnh ngẫu nhiên"]]],
      [300, [[25, "10 vàng + 2 mảnh khác nhau"], [25, "1 vàng + 2 tướng 4 vàng ngẫu nhiên + 1 mảnh"], [25, "10 vàng + 1 trang bị hoàn chỉnh + Búa Rèn"], [25, "2 vàng + Ấn True Damage + 1 mảnh"]]],
      [400, [[20, "8 vàng + 4 mảnh khác nhau"], [20, "2 tướng 4 vàng ngẫu nhiên + Rương Trang Bị May Mắn + 1 trang bị hoàn chỉnh ngẫu nhiên"], [20, "15 vàng + Xẻng Vàng + Chảo Vàng"], [20, "Ấn True Damage + 2 mảnh khác nhau + 2 tướng 5 vàng khác nhau"], [20, "4 vàng + Gói Trang Bị Tạo Tác + 1 trang bị hoàn chỉnh"]]],
      [500, [[25, "55 vàng + Rương Trang Bị Ánh Sáng May Mắn"], [25, "10 vàng + Vương Miện Chiến Thuật + Rương Trang Bị Ánh Sáng May Mắn"], [25, "2 tướng 5 vàng ngẫu nhiên + Rương Trang Bị Ánh Sáng May Mắn + 1 Trang Bị Ánh Sáng + Búa Rèn"], [25, "8 vàng + 2 Gói Trang Bị Hoàn Chỉnh + Rương Trang Bị Ánh Sáng May Mắn"]]],
      [600, [[25, "25 vàng + Vương Miện Chiến Thuật + Rương Trang Bị May Mắn + Rương Trang Bị Ánh Sáng May Mắn + Nam Châm Ma Thuật"], [25, "10 vàng + tướng 5 vàng 2★ ngẫu nhiên + Rương Trang Bị Ánh Sáng May Mắn + 3 trang bị hoàn chỉnh khác nhau + Nam Châm Ma Thuật"], [25, "20 vàng + Yasuo 2★ + Yone 2★ + Móng Vuốt Sterak Ánh Sáng + Bàn Tay Công Lý + Áo Choàng Thủy Ngân + 2 Nam Châm Ma Thuật"], [25, "30 vàng + Akali True Damage 2★ + Vô Cực Kiếm Ánh Sáng + 2 Gói Trang Bị Hoàn Chỉnh + Nam Châm Ma Thuật"]]],
      [800, [[33.33, "50 vàng + Nunu & Willump 2★ + Găng Đấu Sĩ + Bùa Thăng Hoa + 2 Vương Miện Chiến Thuật + 2 Rương Trang Bị Ánh Sáng May Mắn"], [33.33, "30 vàng + tướng 5 vàng 2★ ngẫu nhiên + 5 Trang Bị Ánh Sáng khác nhau + Nam Châm Hoàng Kim + 5 Nam Châm Ma Thuật"], [33.33, "45 vàng + Vi 2★ + Akali True Damage 2★ + Vô Cực Kiếm Ánh Sáng + Bàn Tay Công Lý Ánh Sáng + Áo Choàng Bóng Tối Ánh Sáng + Vương Miện Chiến Thuật"]]],
      [1000, [[50, "100 vàng + 8 Máy Sao Chép Tướng + 3 Trang Bị Ánh Sáng khác nhau + 1 trang bị Chiến Thuật"], [50, "Tướng 5 vàng 3★ ngẫu nhiên + 1 trang bị Chiến Thuật + Bùa Xanh Ánh Sáng"]]]
    ]
  },
  hyperpop: {
    title: "Hyperpop", art: "Ziggs", unit: "Phấn Khích",
    headline: "Nhận quà tự động khi tổng Phấn Khích chạm từng mốc.",
    mechanics: [
      ["Sao tướng", "Mỗi tướng Hyperpop khác nhau tạo 3 / 6 / 12 / 40 Phấn Khích theo cấp sao 1★ / 2★ / 3★ / 4★."],
      ["Hạ gục", "Mỗi lần tướng Hyperpop tham gia hạ gục cộng 1 Phấn Khích trước khi nhân hệ số."],
      ["Hệ số tộc hệ", "Mốc 2 / 3 / 4 / 5 Hyperpop nhân ×1 / ×1,5 / ×2,5 / ×3 tổng Phấn Khích trong giao tranh."]
    ],
    rows: [
      [5, "1 vàng"],
      [15, "Máy Sao Chép Tướng Tí Hon"],
      [50, "2 vàng"],
      [100, "3 vàng"],
      [200, "Máy Sao Chép Tướng Tí Hon + 1 vàng"],
      [350, ["Elise 2★","Sett 2★","Zoe 2★","Yunara 2★","2 Renekton","2 Illaoi","2 Lucian","2 Karthus"].map(name => [12.5, name])],
      [450, "2 vàng + 2 Nam Châm Ma Thuật"],
      [600, "Máy Sao Chép Tướng Cỡ Nhỏ"],
      [750, "1 mảnh trang bị"],
      [900, "9 vàng"],
      [1050, ["Ahri","Garen","Xayah","Locke","Shyvana"].map(name => [20, name])],
      [1300, "3 vàng + Gói Trang Bị Thành Phần"],
      [1600, ["Ahri","Garen","Xayah","Locke","Shyvana"].map(name => [20, name + " + tướng 5 vàng ngẫu nhiên"])],
      [2050, "2 mảnh trang bị giống nhau"],
      [2400, ["Pháp Sư","Biên Đạo","Hát Chính","Hitmaker","Tốc Kích"].map(name => [20, "Ấn " + name])],
      [2650, "2 tướng 5 vàng ngẫu nhiên"],
      [2900, "Gói Trang Bị Tạo Tác"],
      [3300, "50 vàng"],
      [3750, "80 vàng + 2 Vương Miện Chiến Thuật + nâng các trang bị có bản Ánh Sáng thành Trang Bị Ánh Sáng"]
    ]
  },
  collab: {
    title: "Collab", art: "Evelynn",
    headline: "Mỗi 7 lần tướng Collab nhận Cảm Hứng sẽ cho một hộp quà ở lượt chuẩn bị tiếp theo.",
    mechanics: [
      ["Nhận Cảm Hứng", "Tướng Collab gây hoặc nhận sát thương 8 lần trong giao tranh người chơi. Mỗi tướng kích tối đa một lần mỗi trận."],
      ["Mốc 3 / 5", "Khi nhận Cảm Hứng, tướng Collab nhận 12% / 22% SMCK và SMPT tương ứng mốc đang bật."],
      ["Quà theo giai đoạn", "Mỗi gói lấy tướng từ bộ Collab của trận. Tiến độ phát hộp cộng dồn qua các giao tranh."],
      ["Giới hạn bản sao", "Tướng 4–5 vàng đã sở hữu ít nhất 5 bản sao bị loại khỏi nhóm quà. Bày nhiều bản sao của cùng một tướng vẫn chỉ góp tối đa một lần Cảm Hứng mỗi giao tranh. Đối chiếu LoLCHESS, 15/12/2026."]
    ],
    rows: [
      ["Giai đoạn 2", [[18,"Tướng Collab 1 vàng"],[40,"2 tướng Collab 1 vàng"],[32,"Tướng Collab 2 vàng"],[10,"Tướng Collab 3 vàng"]]],
      ["Giai đoạn 3", [[18,"2 tướng Collab 1 vàng"],[26,"Tướng Collab 2 vàng"],[30,"Tướng Collab 2 vàng + tướng Collab 1 vàng"],[25,"Tướng Collab 3 vàng"],[1,"Tướng Collab 4 vàng"]]],
      ["Giai đoạn 4", [[49,"Tướng Collab 2 vàng + tướng Collab 1 vàng"],[35,"Tướng Collab 3 vàng"],[10,"2 tướng Collab 2 vàng"],[1,"Tướng Collab 3 vàng + tướng Collab 1 vàng"],[4,"Tướng Collab 4 vàng"],[1,"Tướng Collab 5 vàng"]]],
      ["Giai đoạn 5+", [[29,"2 tướng Collab 2 vàng"],[39,"Tướng Collab 3 vàng + tướng Collab 1 vàng"],[28,"Tướng Collab 4 vàng"],[1,"Tướng Collab 3 vàng + tướng Collab 2 vàng"],[1,"Tướng Collab 4 vàng + tướng Collab 1 vàng"],[2,"Tướng Collab 5 vàng"]]]
    ]
  },
  "8-bit": {
    title: "8-Bit", art: "Miss Fortune", unit: "Điểm Cao",
    headline: "Đưa Miss Fortune ra sân để tích Điểm Cao và nhận quà ở từng mốc.",
    mechanics: [
      ["Tích điểm", "Sát thương gây ra trong giao tranh người chơi cộng điểm khi Miss Fortune có mặt trên bàn."],
      ["Ưu tiên Miss Fortune", "Sát thương chính Miss Fortune gây ra được tính gấp 3 lần."]
    ],
    rows: [
      [50000, "4 vàng"],
      [80000, "4 vàng + Máy Sao Chép Tướng Cỡ Nhỏ"],
      [125000, "Tướng 5 vàng ngẫu nhiên + tướng 4 vàng ngẫu nhiên"],
      [175000, "Găng Đạo Tặc"],
      [275000, "1 trang bị hoàn chỉnh + 2 Búa Rèn"],
      [500000, "Gói Trang Bị Tạo Tác"],
      [700000, "Ngọn Giáo Shojin Ánh Sáng + Vô Cực Kiếm Ánh Sáng + Kiếm Tử Thần Ánh Sáng + Nam Châm Hoàng Kim"],
      [1000000, "9 Máy Sao Chép Tướng"]
    ]
  },
  "ionic-spark": {
    title: "Ionic Spark", art: "Gwen", patch: true,
    headline: "Khi bật 7 Ionic Spark, mỗi 2 giao tranh người chơi cho 5 vàng và một Bùa.",
    mechanics: [
      ["Mốc 3 / 5", "Hiệu ứng quà trong giao tranh kích mỗi 4 giây. Mốc 3 hồi máu, mốc 5 thêm quà tăng SMCK hoặc SMPT. Riot công bố tăng mức này từ 22% lên 25% ở 19.1c."],
      ["Mốc 7", "Mỗi lượt phát quà có 5 vàng cùng một trong bốn Bùa với xác suất bằng nhau."]
    ],
    rows: [
      ["Mốc 7", [[25,"5 vàng + Bùa +12% Tốc Độ Đánh"],[25,"5 vàng + Bùa +15% Sức Mạnh Phép Thuật"],[25,"5 vàng + Bùa +15% Máu tối đa"],[25,"5 vàng + Bùa +15% Sức Mạnh Công Kích"]]]
    ]
  },
  heartsteel: {
    title: "Heartsteel", art: "Aphelios", source: "heartsteel-prismatic-tour",
    headline: "Tra phần thưởng lõi và mục tiêu mở mốc 7 Kim Cương.",
    mechanics: [
      ["Điều kiện", "Nhận nhiệm vụ từ lõi Nhạc Hội Muôn Màu Heartsteel. Chỉ tính đóng góp của tướng Heartsteel trong giao tranh người chơi khi bật mốc 7."],
      ["Thưởng mở khóa", "Xe lưu diễn lao vào giao tranh, hất tung, làm choáng và gây sát thương. Tướng Heartsteel được cường hóa trong thời gian còn lại của giao tranh."]
    ],
    rows: [
      ["Lõi ở 2-1", "Kayn + Sett + Ezreal + Rương Trang Bị May Mắn + 7 vàng + nhiệm vụ Kim Cương"],
      ["Lõi ở 3-2 / 4-2", "Ezreal + Sett + K’Sante + Gậy Quá Khổ + Cung Gỗ + Giáp Lưới + 2 vàng + nhiệm vụ Kim Cương · yêu cầu mốc 3"],
      ["Nhiệm vụ bản 19.1b", "Gây 175.000 sát thương vật lý + gây 100.000 sát thương phép + giảm trừ 150.000 sát thương + hồi 32.000 máu"],
      ["Thay đổi 19.1c", "Gây 125.000 sát thương vật lý + gây 75.000 sát thương phép + giảm trừ 130.000 sát thương + hồi 32.000 máu"]
    ],
    patch: true
  },
  illbeats: {
    title: "Illbeats", art: "Draven", patch: true,
    headline: "Phân bổ Decibel vào ô Vàng để có cơ hội rơi vàng khi hạ gục.",
    mechanics: [
      ["Mốc Illbeats", "Mốc 2 / 3 / 4 lần lượt có 10 / 15 / 18 Decibel ở 19.1b. Riot công bố tăng mốc 3 lên 16 ở 19.1c."],
      ["Hệ số mốc 4", "Chỉ số bản phối tăng 65% ở 19.1b hoặc 50% theo thông báo 19.1c. Tướng ngoài hệ hưởng nửa hiệu ứng."],
      ["Khi hạ gục", "Cơ hội vàng của tướng Illbeats theo tỉ lệ trên bộ trộn. Tướng ngoài hệ có nửa cơ hội. Chỉ tính giao tranh người chơi."]
    ],
    rows: [
      ["Giai đoạn 1–3", "1 vàng mỗi lần rơi"],
      ["Giai đoạn 4–5", "2 vàng mỗi lần rơi"],
      ["Giai đoạn 6", "3 vàng mỗi lần rơi"],
      ["Giai đoạn 7", "4 vàng mỗi lần rơi"],
      ["Giai đoạn 8–9", "6 vàng mỗi lần rơi"]
    ]
  },
  "gu-feng": {
    title: "Cổ Phong", art: "Xayah", trait: "Gu Feng",
    headline: "Mốc 4 Cổ Phong mở quyền chọn một trong hai cuộn giấy.",
    mechanics: [
      ["Cuộn trang bị", "Trang bị trên tướng Cổ Phong và đổi thành một món phù hợp ngẫu nhiên mỗi giao tranh."],
      ["Cuộn Thú", "Mở cấp 11 và nhận kinh nghiệm qua chiến thắng. Thua hai giao tranh liên tiếp trước cấp 11 sẽ bị loại."]
    ],
    rows: [
      ["Ngay khi chọn Cuộn Thú", "Nhận điểm kinh nghiệm bằng 20% máu hiện tại"],
      ["Mỗi trận thắng", "Thêm 4 kinh nghiệm"],
      ["Từ cấp 10 lên cấp 11", "Cần thắng thêm 5 giao tranh"]
    ]
  },
  "trait-ladder": {
    title: "Thứ Hạng Tộc Hệ", art: "Galio", augment: "da_traitladder3", unit: "hệ đang kích hoạt",
    headline: "Lõi Kim Cương cho một Ấn ngẫu nhiên rồi phát quà khi bày đủ số hệ thường trong giao tranh người chơi.",
    mechanics: [
      ["Mốc nhận quà", "Các mốc lần lượt là 2 đến 9, sau đó 13 và 14."],
      ["Quà mốc 9 và 13", "Dùng số liệu công bố trong bản vá 19.1 của Riot. Một số bảng cộng đồng vẫn hiển thị lượng vàng và số tướng cũ."]
    ],
    rows: [
      [2, "1 vàng + Búa Rèn"],
      [3, "3 vàng"],
      [4, "5 vàng"],
      [5, "1 mảnh trang bị ngẫu nhiên"],
      [6, [[50,"7 vàng"],[50,"2 tướng 3 vàng ngẫu nhiên"]]],
      [7, "2 vàng + Gói Trang Bị Thành Phần"],
      [8, [[42.86,"Gói Trang Bị Hoàn Chỉnh"],[57.14,"2 mảnh trang bị khác nhau"]]],
      [9, "20 vàng + 3 tướng 5 vàng ngẫu nhiên + Rương Trang Bị May Mắn"],
      [13, "30 vàng + Găng Đạo Tặc Ánh Sáng + Máy Sao Chép Tướng + Nam Châm Ma Thuật"],
      [14, "10 vàng + Nâng Cấp Tuyệt Phẩm"]
    ]
  },
  "twisted-fate": {
    title: "Twisted Fate", art: "Twisted Fate",
    headline: "Có Twisted Fate trên sân và đã làm mới cửa hàng trong vòng này, hệ thống xét bộ bài từ cửa hàng khi bắt đầu giao tranh người chơi.",
    mechanics: [
      ["Bộ bài thường", "Bộ Ba, Tứ Quý và Ngũ Quý xét tướng cùng giá. Ngũ Quý có bảng quà riêng cho lần đầu trong trận."],
      ["Bộ bài đặc biệt", "Tổ hợp đặc biệt có ưu tiên cao nhất sẽ thay thế phần thưởng thường."]
    ],
    rows: [
      ["Đơn hoặc Đôi", "1 vàng khi Twisted Fate 1★ hoặc 2★ / 100 vàng khi Twisted Fate 3★ hoặc 4★"],
      ["Bộ Ba · 3 tướng cùng giá", [[75,"Tướng 3 vàng ngẫu nhiên"],[20,"Tướng 4 vàng ngẫu nhiên"],[5,"Tướng 5 vàng ngẫu nhiên"]]],
      ["Tứ Quý · 4 tướng cùng giá · 19.1b", [[33.33,"2 tướng 4 vàng khác nhau"],[33.33,"8 vàng"],[33.33,"1 mảnh trang bị"]]],
      ["Tứ Quý · thay đổi 19.1c", [[33.33,"Tướng 4 vàng + tướng 3 vàng ngẫu nhiên"],[33.33,"6 vàng"],[33.33,"1 mảnh trang bị"]]],
      ["Ngũ Quý · Lần đầu", [[33.33,"12 vàng + Gói Trang Bị Hoàn Chỉnh"],[33.33,"5 vàng + 2 Twisted Fate + Gói Trang Bị Thành Phần · bỏ khỏi kho quà khi có 3–5 bản Twisted Fate"],[33.33,"10 vàng + Rương Trang Bị May Mắn"]]],
      ["Ngũ Quý · Những lần sau", [[33.33,"4 tướng ngẫu nhiên, mỗi giá 1 / 2 / 3 / 4 vàng một tướng"],[33.33,"12 vàng"],[33.33,"6 vàng + tướng 5 vàng ngẫu nhiên"]]],
      ["Ngũ Quý Hoàn Hảo · 5 bản sao cùng tướng", "Tướng đó 3★ + trang bị hoàn chỉnh ngẫu nhiên"],
      ["Toàn Một Lũ Hề · 5 Twisted Fate", "Twisted Fate 4★"],
      ["Vào Sinh Ra Tử · ít nhất 4 Graves", "Graves 2★ + Ấn Beach Pop + Búa Rèn + Khế Ước Vĩnh Cửu"],
      ["BỐN! · đúng 4 Jhin", "4 Kiếm B.F. + 4 lượt làm mới + 4 vàng"],
      ["Số 7 May Mắn · 3 tướng 7 vàng liền nhau", "40 vàng · Baron Nashor, Sona, Smeech hoặc Rakan, tính cả trùng tướng"],
      ["Sảnh Rồng · 5 tướng khác nhau", "Vương Miện Chiến Thuật · chọn từ Ashe, Viego, Qiyana, Ngộ Không, Elise, Baron Nashor, Swain và Mel"],
      ["Đã Nhóm Lửa · đủ Evelynn, Ahri, Akali K/DA, Kai’Sa", "Rìu Hỏa Ngục + Búa Rèn"]
    ],
    patch: true
  }
};
