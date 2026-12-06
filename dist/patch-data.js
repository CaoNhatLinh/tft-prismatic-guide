"use strict";

const livePatch = {
  version: "19.1b",
  date: "06/12/2026",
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
    "Nội tại Thresh áp dụng Mê Hoặc đúng lên mục tiêu.",
    "Locke và Briar bỏ qua mục tiêu không thể bị chỉ định bằng đòn đánh. Locke gây đúng sát thương kỹ năng khi đứng trong tầm.",
    "Tượng Quỷ nhận hiệu ứng của lõi Deathbringer ngay cả khi người chơi bật Rock trước lúc chọn lõi.",
    "Sửa hiệu ứng đòn cường hóa của Vayne, hoạt ảnh ma sương khi bị choáng và hiệu ứng đồ họa trên một số sân đấu.",
  ]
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
