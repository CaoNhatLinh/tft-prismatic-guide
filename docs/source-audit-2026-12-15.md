# Rà nguồn ngày 15/12/2026

**Bổ sung sau lần rà URL ban đầu:** trang mẹo DataTFT đã hoạt động trở lại. Đã đối chiếu đủ 45 mục công khai Mùa 19 / TFT PC từ UI và response `findTips`, rồi cập nhật thư viện có nguồn. Lỗi 525 ở bảng phía dưới là kết quả truy cập của lần rà trước, không phải tình trạng ở lần bổ sung này.

Phạm vi: 64 liên kết đã lưu trong danh mục README và nguồn cộng đồng, cả ba tab của trang tính Raptor, rồi đối chiếu chi tiết các nguồn có dữ liệu phù hợp. 61 URL trả HTTP 200; ba URL lỗi được ghi ở bảng dưới. HTTP 200 chỉ xác nhận truy cập được, không xác nhận đúng mùa, patch hoặc có dữ liệu đọc được.

Website tiếp tục dùng **Mùa 19 / Live 19.1c**. Lịch Riot có 19.2 ngày 15/12 theo Pacific, nhưng chưa xác nhận patch notes 19.2 trong lần rà. Không đưa dữ liệu PBE, mùa 18 hoặc bảng gộp 19.1 vào nhãn thống kê 19.1c.

## Nguồn đã đối chiếu sâu

- **TFT Academy, TFT Flow, TFT Flex:** giữ các mốc sửa từng bài từ lần cập nhật cùng ngày; chỉ đánh giá cùng roster, nhịp chơi và điều kiện. Academy có 54 hướng dẫn công khai; Flow và Flex tiếp tục hiển thị 19.1c. Không dùng thời điểm tải trang để thay thời điểm sửa nguồn.
- **La Casita:** đọc 67 hướng dẫn kể cả biến thể trong ấn bản **r1308**, `publishedAt=2026-12-15T11:07:26.467911+00:00`. Đây là thời điểm phát hành snapshot của nguồn, không phải timestamp riêng của từng bài hay ngày tải. Đối chiếu đa tập ID tướng để giữ cả trường hợp trùng bản sao, chủ lực và nhịp chơi. Ghi 21 đối chiếu: 20 roster khớp và một biến thể Jax cấp 9. Sona, Malzahar khác nhịp và Renekton tier X không thay tier S–D của bàn đang xem. Chỉ dùng snapshot mới hơn khi khớp phạm vi.
- **TFT Ninja:** làm mới cả 33 trang Tạo Tác, kiểm tra patch bằng lựa chọn `#item-patch`. Giữ 411 cặp tướng–trang bị có ít nhất 500 ván và delta hạng âm. Dữ liệu 19.1c, xếp hạng mọi bậc; không đồng nhất mẫu này với DataTFT Kim Cương+. Thống kê một món không xác nhận toàn bộ bộ ba món; Alt Builds ghi rõ gợi ý ghép cùng đồ của bài.
- **DataTFT:** giữ snapshot 19.1c đã đối chiếu API và UI ngày 15/12: 136 trang bị / 678.848 ván Kim Cương+, 17 đối chiếu đội hình trên nền 592.656 người chơi, lọc 5 ngày. Không có mốc sửa tier từng bài để lấn nguồn có timestamp thật. Lõi vẫn là mẫu 19.1 ngày 08/12. Trang mẹo lỗi 525 nên không nhập mẹo mới từ trang đó.
- **Nguồn cộng đồng và Trung Quốc:** liên kết PBE và bài tháng 11 giữ làm lịch sử. Douyin/Bilibili trả HTML dạng shell, không đủ nội dung mới để xác nhận meta; không coi HTTP 200 là đã đọc video. Giữ các bản ghi Toongcha đã lưu cùng nguồn tác giả. TFT Analytics vẫn gộp 19.1, không đổi nhãn thành 19.1c.

## Trang tính Raptor

[Trang tính nguồn](https://docs.google.com/spreadsheets/d/1TpYTJGaT2wCZmW0s3x1n8RYyLsVdE72qdilO5FklPms/edit?gid=0) được đọc qua connector Google Sheets bằng các vùng hữu hạn. Metadata tệp ghi sửa lần cuối `2026-12-04T12:56:40.424Z`; không dùng ngày kiểm tra 15/12 làm ngày tác giả cập nhật.

| Tab | Vùng đọc | Kết quả áp dụng |
| --- | --- | --- |
| Tier List · gid 0 | A1:AH34 | 19 hàng bài, hàng 8–26; sửa link trỏ lệch và lưu tier lịch sử. Sáu ghi chú diễn giải xuất hiện ở đúng bài, có ngày và link hàng. |
| Unit Holds · gid 1743665620 | A1:V29 | Nội dung trả về chỉ có tiêu đề và mốc 10/04; không nhập thành hướng dẫn giữ đồ mới của Mùa 19. |
| Coaching · gid 1349282704 | A1:M29 | Thông tin dịch vụ, không phải dữ liệu meta; không sao chép thông tin liên hệ/thanh toán lên cẩm nang. |

Các ghi chú mới có nguồn: Vayne–Graves, Hyperpop, Neeko K/DA, Malzahar–Amumu, Graves và Jhin Cổ Điển. Không sao chép giả định cũ rằng phải có ba tướng K/DA: hệ đang tính theo tổng sao và có thể kích bằng hai tướng.

## Thay đổi có căn cứ

| Bàn | Tier trước lần rà này | Tier hiện tại | Căn cứ |
| --- | --- | --- | --- |
| Vayne–Graves | A | S | La Casita r1308, cùng roster và nhịp Fast 8 |
| Vladimir Cổ Điển | B | A | La Casita r1308, cùng bàn mẫu |
| Jinx Jazz | B | A | La Casita r1308, cùng bàn mẫu |
| Ionic Spark | C | B | La Casita r1308, cùng bàn mẫu; vẫn giữ tier C của Flow trong đối chiếu |

Jax cấp 8 tiếp tục **A từ Academy**. La Casita xếp S cho bàn cấp 9 thay Kennen bằng Tibbers và thêm Zeri: lưu như biến thể, không gán S cho bàn cấp 8. Không thêm bài trùng; danh mục vẫn 44 nhóm / 86 bàn. Không gộp Neeko reroll, Evelynn–Kai’Sa và Lillia lõi anh hùng.

## Tình trạng từng liên kết đã lưu

Bảng này ghi kết quả truy cập và giới hạn sử dụng của URL gốc. Các trang chi tiết La Casita và TFT Ninja được mở tiếp từ nguồn gốc, không tính gộp vào 64 URL ban đầu.

| Nguồn | Truy cập | Phạm vi sử dụng |
| --- | --- | --- |
| [Patch Notes](https://teamfighttactics.leagueoflegends.com/en-gb/news/tags/patch-notes/) | 200 | Nguồn chính thức về cơ chế, hình ảnh hoặc phiên bản; không phải tier bài. |
| [Tổng Quan ĐTCL Mùa 19: Nhạc Hội Muôn Màu](https://teamfighttactics.leagueoflegends.com/vi-vn/news/media/tft-set-19-prismatic-tour-overview/) | 200 | Nguồn chính thức về cơ chế, hình ảnh hoặc phiên bản; không phải tier bài. |
| [TFT Set 19 Prismatic Tour Overview](https://teamfighttactics.leagueoflegends.com/en-us/news/media/tft-set-19-prismatic-tour-overview/) | 200 | Nguồn chính thức về cơ chế, hình ảnh hoặc phiên bản; không phải tier bài. |
| [Riot Developer Portal](https://developer.riotgames.com/docs/tft) | 200 | Nguồn chính thức về cơ chế, hình ảnh hoặc phiên bản; không phải tier bài. |
| [ddragon.leagueoflegends.com](https://ddragon.leagueoflegends.com/api/versions.json) | 200 | Nguồn chính thức về cơ chế, hình ảnh hoặc phiên bản; không phải tier bài. |
| [Units - Set 19 TFT Info](https://beta.tft.tools/info/units) | 200 | Tra dữ liệu game; cần chốt mùa/patch trước khi nhập. |
| [Traits - Set 19 TFT Info](https://beta.tft.tools/info/traits) | 200 | Tra dữ liệu game; cần chốt mùa/patch trước khi nhập. |
| [Items - Set 19 TFT Info](https://beta.tft.tools/info/items) | 200 | Tra dữ liệu game; cần chốt mùa/patch trước khi nhập. |
| [Augments - Set 19 TFT Info](https://beta.tft.tools/info/augments) | 200 | Tra dữ liệu game; cần chốt mùa/patch trước khi nhập. |
| [TFT Units Stats - Best Units for Set 18 Patch 19.1d](https://tactics.tools/units) | 200 | Trang mặc định còn Mùa 18; loại khỏi đối chiếu Mùa 19. |
| [TFT Items Stats - Best Items for Set 18 Patch 19.1d](https://tactics.tools/items) | 200 | Trang mặc định còn Mùa 18; loại khỏi đối chiếu Mùa 19. |
| [TFT Set 18 Meta Trends](https://tactics.tools/trends) | 200 | Trang mặc định còn Mùa 18; loại khỏi đối chiếu Mùa 19. |
| [CommunityDragon - League of Legends, TFT, VALORANT, 2XKO and LoR files](https://explore.communitydragon.org/tft/) | 200 | Tra dữ liệu game; cần chốt mùa/patch trước khi nhập. |
| [raw.communitydragon.org](https://raw.communitydragon.org/pbe/cdragon/tft/en_us.json) | 200 | PBE; không ghi đè dữ liệu Live. |
| [raw.communitydragon.org](https://raw.communitydragon.org/pbe/cdragon/tft/vi_vn.json) | 200 | PBE; không ghi đè dữ liệu Live. |
| [communitydragon.org](https://communitydragon.org/docs/assets) | HTTP Error 404: Not Found | Không lấy dữ liệu mới; giữ bản đã xác minh và nguồn đối chiếu. |
| [Best TFT Meta Comps Tier List [Set 19]  /  TFT Flow](https://tftflow.com/tier-list/) | 200 | Nguồn Mùa 19; giữ mốc sửa, điều kiện và nhánh cụ thể. |
| [Set 19 Patch Changes  /  TFT Flow](https://tftflow.com/patch-changes/set19) | 200 | Nguồn Mùa 19; giữ mốc sửa, điều kiện và nhánh cụ thể. |
| [Line Selection Guide & Tool [Set 19]  /  TFT Flow](https://tftflow.com/line-selection/set19) | 200 | Nguồn Mùa 19; giữ mốc sửa, điều kiện và nhánh cụ thể. |
| [Set 19 Best Artifacts, Radiants, Augments, & Openers  /  TFT Flow](https://tftflow.com/conditions/set19) | 200 | Nguồn Mùa 19; giữ mốc sửa, điều kiện và nhánh cụ thể. |
| [TFT Items [Set 19] - Best Champion Builds & Comps  /  TFT Flow](https://tftflow.com/items/set19) | 200 | Nguồn Mùa 19; giữ mốc sửa, điều kiện và nhánh cụ thể. |
| [TFT Augments [Set 19] - Best Comps  /  TFT Flow](https://tftflow.com/augments/set19) | 200 | Nguồn Mùa 19; giữ mốc sửa, điều kiện và nhánh cụ thể. |
| [How to Unlock Every Champion in Set 19  /  TFT Flow](https://tftflow.com/how-to-unlock-every-champion-set19) | 200 | Nguồn Mùa 19; giữ mốc sửa, điều kiện và nhánh cụ thể. |
| [云顶大数据](https://www.datatft.com/?lang=vn) | 200 | Trang có JavaScript; dùng snapshot API/UI đúng patch, không suy tier từ ngày tải. |
| [云顶大数据](https://www.datatft.com/explorer) | 200 | Trang có JavaScript; dùng snapshot API/UI đúng patch, không suy tier từ ngày tải. |
| [云顶大数据](https://www.datatft.com/comps?lang=vn) | 200 | Trang có JavaScript; dùng snapshot API/UI đúng patch, không suy tier từ ngày tải. |
| [云顶大数据](https://www.datatft.com/items?lang=vn) | 200 | Trang có JavaScript; dùng snapshot API/UI đúng patch, không suy tier từ ngày tải. |
| [云顶大数据](https://www.datatft.com/augment/tier?lang=vn) | 200 | Trang có JavaScript; dùng snapshot API/UI đúng patch, không suy tier từ ngày tải. |
| [www.datatft.com](https://www.datatft.com/tip) | HTTP Error 525: SSL Handshake Failed with Origin Server | Không lấy dữ liệu mới; giữ bản đã xác minh và nguồn đối chiếu. |
| [Best TFT Meta Comps for Set 19 (Patch 19.1c)](https://tftacademy.com/tierlist/comps) | 200 | Đối chiếu hướng dẫn Mùa 19, tier và mốc sửa bài. |
| [Juggernaut Vayne Graves TFT Comp Guide (Patch 19.1c)](https://tftacademy.com/tierlist/comps/set-19-vayne-graves) | 200 | Đối chiếu hướng dẫn Mùa 19, tier và mốc sửa bài. |
| [Đội hình DTCL Mùa 19: Meta TFT & Tier List  /  Bản 19.1C  /  TFT Flex](https://tftflex.com/vi/meta) | 200 | Nguồn 19.1c; so roster và dateModified với nguồn khác. |
| [Draven Reroll  /  Bản 19.1C  /  TFT Flex](https://tftflex.com/vi/meta/set-19/draven-viego-kaisa-reroll) | 200 | Nguồn 19.1c; so roster và dateModified với nguồn khác. |
| [TFT Items (Set 19): Best Items Ranked – Patch 19.1c](https://tft.ninja/items) | 200 | Mở tiếp 33 Tạo Tác; lọc 19.1c, từ 500 ván, delta âm. |
| [Graves TFT Build: Best Items & BiS (Patch 19.1c) - TFT Ninja](https://tft.ninja/units/graves) | 200 | Mở tiếp 33 Tạo Tác; lọc 19.1c, từ 500 ván, delta âm. |
| [Zac TFT Build: Best Items & BiS (Patch 19.1c) - TFT Ninja](https://tft.ninja/units/zac) | 200 | Mở tiếp 33 Tạo Tác; lọc 19.1c, từ 500 ván, delta âm. |
| [KaiKun TFT - 🌟 Lưu Lại Bảng Lắp Tạo Tác Mạnh Cho Chủ Lực...](https://www.facebook.com/kaikuntft/posts/1461854429445061) | 200 | Ảnh tham khảo Tạo Tác cũ; không thay thống kê 19.1c mới hơn. |
| [CoachingTFT - Meta TFT mới nhất, đội hình mạnh và coaching leo rank](https://coachingtft.vn/) | 200 | Tham khảo công cụ; không tự suy tier hoặc thời điểm cập nhật. |
| [TFT Team Code: Copy and Import Guide  /  tftez](https://tftez.gg/guides/team-codes/) | 200 | Tham khảo theo phạm vi từng trang; chưa có thay đổi đủ căn cứ để ghi đè dữ liệu. |
| [TFT Comps Tier List — Team Builds & Guides  /  La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps?set=19) | 200 | Đã đọc 67 hướng dẫn của ấn bản r1308; chỉ nhận tier cùng khung/nhịp. |
| [聯盟戰棋 TFT 陣容：最佳 Meta 陣容（19.1 版本） /  TFT Analytics](https://tftanalytics.com/zh-tw/set-19/tier-list) | 200 | Mẫu gộp 19.1; giữ phạm vi nguồn. |
| [TFT Comps Set 19: Meta Comp Guides, Items and Boards](https://tftanalytics.com/en/set-19/tier-list) | 200 | Mẫu gộp 19.1; giữ phạm vi nguồn. |
| [S19 PBE · 11 月 26 日小更新 · 云顶虾神](https://tftai.cn/version-express?patch=19.1-pbe-11-25) | 200 | PBE; không ghi đè dữ liệu Live. |
| [Comp rankings  /  TFTIQ](https://www.tftiq.com/en/set-19?tab=comps) | 200 | Tham khảo theo phạm vi từng trang; chưa có thay đổi đủ căn cứ để ghi đè dữ liệu. |
| [Best TFT comps, meta & builds for Set 19 (patch 19.1c) - TFT  /  OP.GG](https://op.gg/tft/pbe/comps) | 200 | PBE; không ghi đè dữ liệu Live. |
| [mobalytics.gg](https://mobalytics.gg/tft/guides/set-19-unlockable-champions) | HTTP Error 403: Forbidden | Không lấy dữ liệu mới; giữ bản đã xác minh và nguồn đối chiếu. |
| [MetaTFT - Discover the TFT Meta with stats and data](https://www.metatft.com/units/Mordekaiser19?set=TFTSet19) | 200 | Tham khảo theo phạm vi từng trang; chưa có thay đổi đủ căn cứ để ghi đè dữ liệu. |
| [Sniper's Focus  /  TFT Set 19 Artifact  /  TFTraits](https://tftraits.com/set19/items/snipers-focus/) | 200 | Tham khảo theo phạm vi từng trang; chưa có thay đổi đủ căn cứ để ghi đè dữ liệu. |
| [Comprehensive TFT Set 19 PBE Comp Guide - YouTube](https://www.youtube.com/watch?v=Ktq7lylkP44) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [9 คอมพ์ Set 19 PBE ที่เล่นได้ทันที พร้อมไอเทมของแครี่ทุกตัว  /  Toongcha Daily](https://toongchadaily.com/v/brosephtech-set-19-pbe-comp-guide) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [TFT-Coaching.com on X: "Why play Jazz Aurora?  Aurora's beam crosses the whole board and splashes onto corner ](https://x.com/TFTCoachingcom/status/2126405707335598552) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [โน้ตเธรด X  /  2026-11-28](https://toongchadaily.com/x/2026-11-28) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [【SBI】しかめまどか on X: "SET19まろずお気に入りデック4選 ・ジャズアーリ ・ジャズジンクス ・クラシックジン ・グーフォン スミーチは9シナジーに変わったので、一旦レベル9で別の駒で9シナジー出してから](https://x.com/shikamemadokaa/status/2125823625689502018) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [โน้ตเธรด X  /  2026-11-27](https://toongchadaily.com/x/2026-11-27) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [Clement Chu on X: "Textbook Fast 9 Transition🏆  Cool transition board into a 1st in today's PBE Major from Wai](https://x.com/ClementKChu/status/2127136774304735300) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [โน้ตเธรด X  /  2026-11-30](https://toongchadaily.com/x/2026-11-30) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [Scilla on X: "RT @asholley1015: (1/3)  Set 19 PBE  /  Draven Viego Reroll  Despite Draven/Kai’Sa being the mor](https://x.com/asholley1015/status/2125311524319404500) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [โน้ตเธรด X  /  2026-11-25](https://toongchadaily.com/x/2026-11-25) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [www.douyin.com](https://www.douyin.com/video/7710625195429481769) | 200 | HTML dạng shell; chưa đủ nội dung mới để kết luận meta. |
| [Qiguai de Shuangrenlu — 12 คอมพ์ทุกราคาบน Set 19 PBE (ตอนที่ 1)  /  Toongcha Daily](https://toongchadaily.com/v/douyin-shuangrenlu-set19-pbe-12-comps) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [www.douyin.com](https://www.douyin.com/video/7710211365666901290) | 200 | HTML dạng shell; chưa đủ nội dung mới để kết luận meta. |
| [Yunchan Liuhuanghuo — สรุปคอมพ์แรง 8 สายของ Set 19 สำหรับไต่ PBE  /  Toongcha Daily](https://toongchadaily.com/v/douyin-yunchan-liuhuanghuo-set19-pbe-strong-comps) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |
| [www.bilibili.com](https://www.bilibili.com/video/BV1gMyozgE5T) | 200 | HTML dạng shell; chưa đủ nội dung mới để kết luận meta. |
| [【云顶S19攻略】赛季初最易上手「高能流行」这套牌必须学 - 金铲铲之战综合讨论 - TapTap 金铲铲之战论坛](https://www.taptap.cn/moment/876029578605235297) | 200 | Nguồn cộng đồng cũ/PBE; giữ lịch sử tác giả, không nâng tier Live theo ngày kiểm. |

## Làm mới lần sau

- Giữ timestamp nguồn và ngày ghi nhận tách biệt. Bảng cũ có link đã sửa vẫn là bảng cũ.
- Dữ liệu đối chiếu mới: [source-reviews.js](../dist/source-reviews.js). Liên kết Raptor và ghi chú: [expansion.js](../dist/expansion.js).
- Tạo Tác: chạy `python tools/refresh_artifact_stats.py --patch <patch> --date DD/MM/YYYY --cache <thư-mục-cache-mới>`. Nếu bất kỳ trang thiếu dữ liệu hoặc khác patch, script dừng và giữ nguyên tệp xuất bản.
- Sau thay đổi JS/CSS, chạy `python tools/version_assets.py`, kiểm tra mã đội hình và luồng UI, rồi xuất bản.
