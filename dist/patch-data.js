"use strict";

const livePatch = {
  version: "19.1b",
  date: "08/12/2026",
  source: "https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/",
  balance: [
    ["Kayle", "Sát thương phép cộng thêm mỗi kiếm ở 1★/2★ tăng từ 42/63% lên 45/68% SMPT.", "pentakill"],
    ["Yone", "Tỉ lệ nhát chém vào mục tiêu chính tăng từ 50% lên 60%. Hệ số nhát nhỏ tăng từ 40/60% lên 42/63% và cú kết liễu tăng từ 185/280% lên 200/300% ở 1★/2★.", "heartsteel-flex"],
    ["Ahri", "Mỗi ngọn lửa hồ ly ở 1★/2★ giảm từ 28/42% xuống 27/40% SMPT.", "choreographer-ahri"],
    ["Seraphine", "Hệ số sát thương kỹ năng ở 3★ giảm từ 1.240% xuống 1.160% SMPT.", "hyperpop-reroll"],
    ["Sona", "Năng lượng tối đa tăng từ 220 lên 240. Năng lượng hồi mỗi nhịp nội tại 3 giây giảm từ 30 xuống 22.", "im-a-dj"],
    ["Collab", "Phần thưởng ở giai đoạn 3–5 giảm giá trị. Ở giai đoạn 3–4, xác suất nhận tướng 3 vàng cũng giảm.", "good-collab-karthus"],
  ],
  fixes: [
    "Bản sửa lỗi 07/12 xử lý giật hình do ghi log và trao bù phần thưởng trong bộ theo dõi Ionic Spark.",
    "Smeech dùng sát thương vòng theo giá trị dự kiến và hiển thị đúng trên mô tả. Nunu thôi gây sát thương lên nhạc cụ của Baron.",
    "Nhiệm vụ mở Lee Sin tính cả giao tranh với đội hình bóng. Sửa thứ hạng khi bị loại bởi nhiệm vụ Cổ Phong và lỗi tướng bất tử trong Cặp Đôi Hoàn Hảo.",
    "Nội tại Thresh áp dụng Mê Hoặc đúng lên mục tiêu.",
    "Locke và Briar bỏ qua mục tiêu không thể bị chỉ định bằng đòn đánh. Locke gây đúng sát thương kỹ năng khi đứng trong tầm.",
    "Tượng Quỷ nhận hiệu ứng của lõi Deathbringer ngay cả khi người chơi bật Rock trước lúc chọn lõi.",
    "Sửa hiệu ứng đòn cường hóa của Vayne, hoạt ảnh ma sương khi bị choáng và hiệu ứng đồ họa trên một số sân đấu.",
  ]
};

const announcedPatch = {
  version: "19.1c",
  date: "08/12/2026",
  balance: [
    ["K/DA và Illbeats", "K/DA mốc 3★ giảm ưu đãi năng lượng từ 10% xuống 8%. Illbeats mốc 3 tăng từ 15 lên 16 decibel, còn thưởng cường hóa ở mốc 4 giảm từ 65% xuống 50%.", "illbeats-draven"],
    ["Ionic Spark và Pentakill", "5 Ionic Spark tăng SMCK/SMPT từ 22% lên 25%. SMCK/SMPT của Pentakill ở mốc 3/5/7 đổi từ 15/30/35% thành 15/35/40%.", "pentakill"],
    ["Illaoi và Kai’Sa", "Illaoi nhận 3 Danh Vọng mỗi lần tung chiêu thay vì 2 và cần 175 thay vì 185. Kỹ năng Kai’Sa tăng từ 33/50/80% lên 35/53/85% SMCK.", "trickshot-draven"],
    ["Garen và Vayne", "Lá chắn từ Synthwave của Garen giảm từ 50% xuống 40% lượng hồi máu và lá chắn đã nhận, thời gian từ 6 xuống 4 giây. Giảm sát thương của Vayne từ 50% xuống 40%.", "academy-vayne-juggernauts"],
    ["Ngộ Không và Yone", "Ngộ Không hồi 400/500% SMPT ở 1★/2★, từ 375/450%. Đòn kết liễu của Yone tăng từ 200/300% lên 235/350% SMCK hoặc SMPT, xuyên giáp từ Heartsteel tăng từ 25% lên 30%.", "gu-feng"],
    ["Akali True Damage, Gwen và Aphelios", "Akali tăng hệ số đơn mục tiêu từ 520/780% lên 550/835% SMPT, chống chịu khi dùng chiêu từ 25% lên 30%. Gwen tăng hệ số sát thương chia đều từ 830/1300% lên 870/1375% SMPT. Aphelios thêm 10 năng lượng đầu và sát thương Luân Xa tăng lên 9/14% SMCK.", "true-damage"],
    ["Lee Sin và Mordekaiser", "Lee Sin thêm 100 máu, sát thương cơ bản tăng lên 200/320% SMCK và hệ số đòn thứ ba giảm còn 225% sát thương cơ bản. Mordekaiser thêm 50 máu, sát thương nện tăng lên 315/500% SMPT.", "jazz-kayle"],
    ["Smeech, Twisted Fate và Zeri", "Sát thương diện rộng của Smeech giảm từ 315/475% xuống 225/350% SMCK và đơn mục tiêu giảm từ 215/325% xuống 200/300%. Hai mốc thưởng tứ quý của TF giảm từ 8 xuống 6 vàng và từ hai tướng 4 vàng xuống một tướng 4 vàng cùng một tướng 3 vàng. Xuyên giáp của kỹ năng Zeri giảm từ 40% xuống 35%.", "zeri-fast-9"],
    ["Lõi và nhiệm vụ", "Lõi Cứu Hộ Sẵn Sàng giảm SMCK mỗi giây từ 12% xuống 9%. Heartsteel Kim Cương trong xếp hạng thường yêu cầu chống chịu 130.000, gây 125.000 sát thương vật lý hoặc 75.000 sát thương phép theo nhiệm vụ được chọn. Cặp Đôi Hoàn Hảo đổi ngưỡng chống chịu từ 300.000 xuống 185.000 và sát thương phép từ 50.000 lên 100.000.", "heartsteel-flex"],
    ["Tạo tác và ấn", "Tỷ lệ rơi vàng của Đại Bác Hải Tặc giảm từ 33% xuống 25%. Ấn Phi Thường cần 15 thay vì 10 năng lượng đã dùng để cộng mỗi 1% máu.", "malzahar-reroll-3"],
  ],
  fixes: [
    "Sona của đội hình bóng tung chiêu đúng. Thần Búa Tiến Công không bị nhạc cụ Beach Pop làm mất hiệu lực.",
    "Olaf bị hạ vẫn kích hoạt quỷ Pentakill của đối thủ. Không bán được tinh linh Bard giữa lúc bay.",
    "Đồng đội Cặp Đôi Hoàn Hảo không còn mở hộ Aphelios.",
    "Quyền Năng Khổng Lồ Ánh Sáng cộng đúng 30% máu khi đủ cộng dồn. Móng Vuốt Sterak Ánh Sáng suy giảm trong 6 giây.",
    "Sửa chọn mục tiêu của Pháo Xương Cá, vị trí sau kỹ năng K’Sante và lỗi nhận cùng lúc cả hai hiệu ứng Mad Scientists.",
  ],
};

const dataTftSource = {
  comps: "https://www.datatft.com/comps?lang=vn",
  explorer: "https://www.datatft.com/explorer",
  items: "https://www.datatft.com/items?lang=vn",
  augments: "https://www.datatft.com/augment/tier?lang=vn",
  tips: "https://www.datatft.com/tip",
};

const dataTftTips = [
  ["Giữ 80 vàng khi dùng Đầu Tư", "Lõi kiểm tra số vàng ở lúc kết toán vòng. Nếu muốn nhận 3 lượt làm mới, tính giá mua tướng và XP trước khi tiêu xuống dưới 80 vàng."],
  ["Quà Tặng Thêm hợp bàn Collab", "Quả cầu trắng từ Collab có thể kích hoạt Quà Tặng Thêm. Tướng thưởng từ Ăn Trộm cũng rơi dưới dạng cầu, nên có thể dùng hai lõi cùng nhau."],
  ["Xếp Lee Sin theo mục tiêu muốn bắt", "Từ lần tung chiêu thứ hai, chuỗi đòn có Thiên Quyền để đánh dấu mục tiêu. Thiên Quyền sau đó gây thêm sát thương chuẩn lên mục tiêu đã đánh dấu. Đặt Lee Sin cùng phía tank cần xử lý."],
  ["Tính lại khi ghép đồ trùng", "Nhiều Chùy Đoản Côn đã cộng đúng khuếch đại sát thương. Phần trăm máu từ Áo Choàng Gai Ánh Sáng cộng với các nguồn tăng máu theo phần trăm."],
];
