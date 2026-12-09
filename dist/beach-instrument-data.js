// Set 19 client IDs and localized names are from the MetaTFT Vietnamese lookup.
// Individual effects cross-checked with TFTraits game values and TFTClimb.
// https://data.metatft.com/lookups/TFTSet19_latest_vi_vn.json
// https://www.tftraits.com/traits/beach-pop/
// https://www.tftclimb.com/en/cheatsheet/tft-beach-pop-instruments
// Maracas and Pan Flute use in-game renders from the TFT Flow Beach Pop guide.
// https://tftflow.com/composition/set19/beach-pop
// The other four instruments use the corresponding TFTClimb illustrations.
window.TFT_BEACH_INSTRUMENTS = {
  tft19_maracas: {
    name: "Lục Lạc",
    image: "assets/instruments/tft19_maracas.webp",
    breakpoint: 3,
    description: "Có 4% tỉ lệ nhận vàng mỗi lần hạ gục.",
  },
  tft19_rainstick: {
    name: "Gậy Mưa",
    image: "assets/instruments/tft19_rainstick.webp",
    breakpoint: 3,
    description: "Mỗi 5 giây, hồi 15% Năng Lượng trong 3 giây. Lượng hồi tăng thêm 5 điểm phần trăm mỗi lần kích hoạt.",
  },
  tft19_bongos: {
    name: "Bongos",
    image: "assets/instruments/tft19_bongos.webp",
    breakpoint: 3,
    description: "Cứ 8 giây, hất tung kẻ địch trong 1 giây.",
  },
  tft19_ukelele: {
    name: "Đàn Ukulele",
    image: "assets/instruments/tft19_ukelele.webp",
    breakpoint: 5,
    description: "Hồi 20% Máu tối đa trong 4 giây cho đồng minh trong phạm vi 2 ô.",
  },
  tft19_panflute: {
    name: "Sáo Pan",
    image: "assets/instruments/tft19_panflute.webp",
    breakpoint: 5,
    description: "Cấp 1 trang bị khi bắt đầu giao tranh và thêm 1 trang bị mỗi 5 giây.",
  },
  tft19_steeldrum: {
    name: "Trống Thép",
    image: "assets/instruments/tft19_steeldrum.webp",
    breakpoint: 5,
    description: "Cấp 200 Giáp và 200 Kháng Phép khi bắt đầu giao tranh. Chỉ số giảm dần trong 15 giây.",
  },
};
