# Prismatic Playbook · Cẩm nang ĐTCL

[Mở cẩm nang ĐTCL mùa 19 trên Cloudflare](https://tft-prismatic-guide.caonhatlinh005.workers.dev/)

Mở **Đội hình** và chọn một bài trong tier để xem nhanh bàn mẫu. **Xem chi tiết** mở trang riêng có đường dẫn đến từng nhánh Flex, cách xoay quân, bộ đồ của từng tướng và nhịp dùng vàng. Muốn biết một món đồ, lõi hoặc khởi đầu giúp đánh bài nào, mở **Tra cứu → Điều kiện mạnh**. [Ví dụ Senna Reroll](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#doi-hinh/senna-reroll-4) · [Tra điều kiện mạnh](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#tra-cuu/dieu-kien)

Bốn ảnh thiết kế giai đoạn đầu được lưu để tham khảo bố cục. [Đội hình](dist/design/doi-hinh.webp) · [Bàn đấu và trang bị](dist/design/ban-dau.webp) · [Tra cứu](dist/design/tra-cuu.webp) · [Xoay bài, mở khóa, mẹo chơi](dist/design/cong-cu.webp)

Cẩm nang tiếng Việt để tra đội hình theo tier, xoay bài theo đồ đang có, tra tướng và trang bị hai chiều, xem combo mạnh khi gặp đúng điều kiện và tính bàn mở tướng. Mã nguồn chạy trực tiếp từ [dist/index.html](dist/index.html) trên trình duyệt. Node.js dùng để kiểm tra cú pháp và dữ liệu khi sửa repo.

Khi đang làm việc trong repo TFT, nhắn **cập nhật** để rà dữ liệu hiện tại, so với website rồi thêm, sửa, hạ tier hoặc rút bài theo bằng chứng. Có thể nói rõ phạm vi như “cập nhật tạo tác và trang bị trấn phái” hoặc “cập nhật bàn mở Smeech”. [Quy tắc cho Codex](AGENTS.md) · [Skill update-tft-guide](.agents/skills/update-tft-guide/SKILL.md) · [Cách đặt skill trong repo](https://developers.openai.com/blog/skills-agents-sdk)

**Ghép đội** có bốn tab Collab, Mở Smeech, Thứ Hạng Tộc Hệ và Jazz. Danh sách ảnh và tìm tên xếp theo giá thấp đến cao. Collab có lộ trình cấp 4–9; ba chế độ đa hệ có **Bàn đang có** để tìm cách xoay, nhập mã game, ngân sách và chọn hai khung để so sánh. **Chủ lực muốn giữ** và **Bắt buộc có** là ràng buộc cứng; Bàn đang có có thể thay quân. Mặc định thử tối đa tám khung đủ khác, bấm mới mở bàn và đồ. Mở Smeech có hai bước trước/sau khi mua cùng quân phải thay; Thứ Hạng Tộc Hệ hiện quà đúng mốc; Jazz cho chọn mốc Jazz và số hệ tối thiểu. [Công cụ Ghép đội](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#ghep-doi/collab)

Trong trang đội hình, chọn **Chỉnh bàn** để thử vị trí, tướng và trang bị trên bản sao của bàn mẫu. Kéo tướng từ danh sách vào ô trống, kéo tướng trên sân để đổi ô, hoặc kéo đồ lên tướng. Menu của tướng cho đổi sao, tháo đồ, đánh dấu Collab và rút tướng. Ở bàn mở Smeech, bỏ chọn **Cho phép tướng Cổ Phong** nếu muốn tìm hoặc thử bàn không dùng nhóm này. [Bàn mở Smeech](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#mo-khoa/smeech)

**Tra cứu → Phần thưởng tộc hệ** tìm theo mốc hoặc tên quà. Bảng ghi gói quà, xác suất khi có và phiên bản dùng để đối chiếu. Khi làm mới, kiểm tra thay đổi phần thưởng trong patch notes trước khi nhập mốc từ bảng bên ngoài. Dữ liệu và giao diện nằm ở [dist/rewards-data.js](dist/rewards-data.js) và [dist/rewards.js](dist/rewards.js). [Tra mốc True Damage](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#tra-cuu/phan-thuong/true-damage) · [Nguồn TFT Flow](https://tftflow.com/tables/set19) · [Little Buddy Bot](https://www.littlebuddybot.com/vi/trait-tables/)

## Mốc bàn giao

**25/12/2026 · Đội hình.** Thêm Yasuo–Yone Biên Đạo, Fast 8 tier C theo OP.GG, có nhánh lên 9 thêm Nidalee. Bài lõi Tận Hưởng Nào mang tên Lucian · Bard Jazz trong mục X · Tình huống. [Yasuo–Yone](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#doi-hinh/yasuo-yone-choreographer) · [Lucian–Bard](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#doi-hinh/dig-on-this-jazz)

**Live 19.2b · 25/12/2026.** Thêm Jinx–Xayah cấp 9 với 4 Cổ Phong và 5 Ionic Spark. Bảng TFT Desk ghi 1.209 bàn Bạch Kim+ ở năm khu vực, Top 4 54,4%. Thêm các nhánh Malzahar–Amumu Phi Thường, Senna–Amumu Cổ Phong và Draven–Viego Biên Đạo có Garen. [TFT Desk · Jinx](https://tftdesk.com/en/comps/5-ionic-spark-jinx/) · [PivotTFT · Malzahar](https://www.pivottft.com/comps/prodigy-malzahar/) · [PivotTFT · Draven](https://www.pivottft.com/comps/trickshot-draven-reroll/)

Draven–Kai’Sa 4 Xạ Thuật Sư lên S và Ashe–Lulu reroll xuống B theo TFT Academy. TFT Flex nâng đúng bàn Jinx–Gwen Ionic Spark lên B. Bàn Mordekaiser–Nidalee có Rell được Mobalytics xếp A. Thẻ theo tier mở đúng bàn được xếp hạng, các lựa chọn cùng nhóm nằm trong Bàn Flex. Bàn Aurora–Alistar cập nhật vị trí và đồ hiệu ứng cho Bard theo TFT Flow. [TFT Academy](https://tftacademy.com/tierlist/comps) · [TFT Flex · Jinx Ionic Spark](https://tftflex.com/vi/meta/set-19/ionic-sparks-20261124) · [Mobalytics](https://mobalytics.gg/tft/guides/best-tft-comps) · [TFT Flow](https://tftflow.com/change-log/set19)

**Live 19.2b · 24/12/2026.** Locke–Aurora Jazz và Kayle–Yorick Jazz lên S. Zeri Fast 9, Vladimir–Zeri Jazz và Cổ Phong lên A. K/DA reroll và Yuumi–Taliyah Dũng Sĩ xuống C. Thêm Graves–Aurora Ngoại Đạo, có bàn cấp 8 và thêm Vi ở cấp 9. Aphelios Biên Đạo có nút Flex đổi Ahri lấy Rell ở cấp 9. Tier từng bài dùng nguồn có ngày công bố rõ và bàn khớp. Tier khác nhánh được ghi bên cạnh đội hình tương ứng. [Mobalytics 23/12](https://mobalytics.gg/tft/guides/best-tft-comps) · [TFT Academy](https://tftacademy.com/tierlist/comps) · [La Casita](https://lacasitadeltft.com/en/tierlist/comps/19) · [TFT Flow](https://tftflow.com/change-log/set19) · [TFT Flex](https://tftflex.com/vi/meta) · [Raptor](https://docs.google.com/spreadsheets/d/1TpYTJGaT2wCZmW0s3x1n8RYyLsVdE72qdilO5FklPms/edit#gid=0)

Mẫu 19.2b Kim Cương+ của DataTFT có 29 đối chiếu đội hình trên 1.368.240 lượt người chơi và 136 trang bị trên 1.471.560 lượt. Danh mục có 47 mẹo, gồm hai mẹo mới về Alistar và Smeech. TFT Ninja có 98 cặp người cầm có đủ mẫu cho 33 Tạo Tác. Bảng tier lõi của DataTFT vẫn công bố ở 19.1. [Đội hình DataTFT](https://www.datatft.com/comps?lang=vn) · [Trang bị DataTFT](https://www.datatft.com/items?lang=vn) · [Mẹo DataTFT](https://www.datatft.com/tip?lang=vn&season=19&platform=1) · [TFT Ninja](https://tft.ninja/items)


**Đội hình và tier Live 19.2b · 21/12/2026.** Đổi tier của 10 bài hiện có và cập nhật nguồn Live trên 34 bài, gồm bài mới Lucian · Galio Jazz. Qiyana · Evelynn lên S, Vayne · Graves giữ S theo La Casita, Ahri · Yuumi được TFT Academy xác nhận A. Jinx · Mel Jazz, Vladimir Jazz và Zeri Fast 9 xuống B. Mỗi bảng xếp hạng giữ phiên bản, mốc cập nhật của nguồn và phạm vi nhánh. Bản giữa kỳ ngày 18/12 giảm Annie và Jax. [Tier list](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#doi-hinh) · [TFT Academy](https://tftacademy.com/tierlist/comps) · [La Casita](https://lacasitadeltft.com/en/tierlist/comps?set=19) · [TFT Flow](https://tftflow.com/change-log/set19) · [TFT Flex](https://tftflex.com/vi/meta) · [Ghi chú Riot](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-2/)

Thêm hai khung cấp 7 cho **Lucian · Galio Jazz**, cần lõi Tận Hưởng Nào. Thêm nhánh 4 Xạ Thuật Sư với Twisted Fate trong bài Draven · Kai’Sa, và nhánh Mordekaiser · Nidalee Biên Đạo có Rell khi lên 9 trong Pentakill. Cập nhật bộ Chùy Bạch Ngân của Qiyana và Senna theo ghi nhận ngày 19/12 của TFT Flow. [Lucian Jazz](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#doi-hinh/dig-on-this-jazz) · [Draven 4 Xạ Thuật Sư](https://tftacademy.com/tierlist/comps/set-19-draven-kaisa) · [R&B Pentakill](https://tftflow.com/composition/set19/rb-pentakill)

Mẫu DataTFT đội hình ghi ngày 21/12 gồm 25 bài đối chiếu và 1.049.672 lượt người chơi Kim Cương+ trong năm ngày bản 19.2. Khoảng lấy mẫu bao gồm cả trước và sau bản giữa kỳ. Thống kê trang bị, lõi và mô hình ước tính sức mạnh tiếp tục mang mốc dữ liệu riêng. Đối chiếu thêm OP.GG Kim Cương+ toàn cầu trong 24 giờ, bảng LUM.GG tiếng Trung và trang tính Raptor cập nhật gần nhất 04/12. [DataTFT](https://www.datatft.com/comps) · [OP.GG](https://op.gg/tft/meta-trends/comps?tier=DIAMOND%2B&window=24&region=global) · [LUM.GG](https://lum.gg/zh-cn/tft/team) · [Raptor](https://docs.google.com/spreadsheets/d/1TpYTJGaT2wCZmW0s3x1n8RYyLsVdE72qdilO5FklPms/edit#gid=0)

**Xếp gợi ý theo bàn đang có.** Tìm bài phù hợp trình bày mỗi hướng một lần và cho đổi bàn theo cấp ngay trong thẻ. Điểm xét sức mạnh, số ô sẵn có, đồ dùng lại, vàng lên cấp, vàng mua quân và điều kiện mở khóa. Chọn **Đang thua · Cần giữ máu** nếu bàn yếu hơn đối thủ. Bàn giữ máu và bàn hoàn thiện được so theo giá trị hiện tại. Mốc giữ 85 vàng của Pyke được tính riêng với tiền mua quân.

**Bàn đấu và biểu tượng lối chơi.** Xem nhanh và trang chi tiết mở sẵn bàn đầy đủ nếu bài có bàn mở rộng. Dấu **+** trên quân bổ sung và thẻ **Flex** cho biết quân thêm hoặc đổi. Bàn mở Smeech có nút riêng. Có thể dùng **Chỉnh bàn** để thử quân, đồ và vị trí. Biểu tượng dưới chân dung trong tier list ghi tộc/hệ đặc trưng hoặc điều kiện cần như lõi, Ấn hay Tạo Tác.

**Tìm bài phù hợp, Ahri–Alune và mẹo · 16/12/2026.** Bài có điều kiện kiểm tra đủ lõi, Ấn hoặc tạo tác trước khi xếp. Điểm bàn đích dùng đồ mẫu và mốc sao mục tiêu, còn dự toán roll dùng số bản đang có, đối thủ giữ, XP, vàng và tình trạng mở khóa. Chọn **Đã mở khóa** nếu tướng có thể xuất hiện trong cửa hàng. Đánh dấu **Vừa mở** nếu lượt đổi cửa hàng kế tiếp còn bản bảo đảm. Công cụ đối chiếu 40 nhóm Collab và chỉ hiện tỷ lệ gói quà theo giá khi đã chọn đủ nhóm và bàn kích Collab. Lộ trình giữ tướng đã ghim, báo khi thiếu ô và hiện sao trên từng bàn.

Ahri–Alune dùng một nhánh với bàn cấp 8 và cấp 9 thêm Nidalee. Link cũ vẫn mở bàn cấp 9. Mẹo DataTFT, mẹo cơ bản và ghi chú Raptor diễn giải lại bằng tên trong game và giữ ID, nguồn cùng ngày cập nhật. Mục Bản vá dẫn ghi chú 19.2 chính thức. Tier và ước tính giao tranh của công cụ dựa trên dữ liệu 19.1c. [TFT Academy · Ahri Alune](https://tftacademy.com/tierlist/comps/set-19-ahri-alune) · [Nhóm Collab](https://mobalytics.gg/tft/guides/set-19-collab-combinations) · [Ghi chú Riot 19.2](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-2/)

**Bản vá 19.2 · Đối chiếu 16/12/2026.** Tab Bản vá mở bảng 19.2 chính thức, có tìm theo tên, nhóm và hướng cân bằng. Các thay đổi tướng, tộc hệ, đồ, lõi, kỳ ngộ, Cặp Đôi Hoàn Hảo và sửa lỗi được ghi thành từng mục. Dùng ghi chú Riot để xác định số trước và sau. OP.GG đối chiếu theo đúng Mùa 19, bản Live và từng nhóm. Tier, mô hình gợi ý và dữ liệu chỉ số gốc vẫn mang nhãn 19.1c. [Riot 19.2](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-2/) · [OP.GG Tướng](https://op.gg/vi/tft/buff-and-nerf/champion) · [OP.GG Tộc hệ](https://op.gg/vi/tft/buff-and-nerf/synergy) · [OP.GG Trang bị](https://op.gg/vi/tft/buff-and-nerf/item) · [OP.GG Lõi](https://op.gg/vi/tft/buff-and-nerf/augments)

**Lịch sử rank Kim Cương trở lên · Mùa 19 bản 19.2.** Bộ lọc bậc dùng hạng Xếp Hạng TFT của hồ sơ lúc đối chiếu. Các nguồn công khai dùng để xác nhận hạng là OP.GG, Tactics.tools và bảng hạng có ngày ghi nhận. Mẫu giữ các ván 19.2 trong cửa sổ lịch sử công khai, kể cả ván đổi bài và ngoài Top 4. Ghép hai cửa sổ liền mạch khi có cùng mã trận của cùng hồ sơ. Tactics.tools ghi mã 16250, đã đối chiếu lại với mã trận 19.2 của OP.GG. [Lọc Kim Cương trở lên](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#ban-va/lich-su-dau/kim-cuong)

**Ảnh hưởng đội hình và lịch sử đấu · 16/12/2026.** [Ảnh hưởng đội hình](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#ban-va/doi-hinh) đánh giá mỗi khung từ thay đổi Riot 19.2, có nhận định trong phần xem nhanh, trang chi tiết và liên kết tới chỉ số liên quan. Cập nhật các nhận định trong `dist/meta-impact-data.js` theo đúng nhánh và ghi căn cứ. [Lịch sử đấu](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#ban-va/lich-su-dau) dùng mẫu ván xếp hạng công khai đúng 19.2, kiểm tra tướng, đồ và mốc hệ của bàn cuối. Ưu tiên bản do nguồn ghi cho từng ván. Chỉ xuất bản ván đã xác nhận đúng bản; không ghép ván cũ hoặc thiếu phiên bản vào mẫu. Lưu cả ván ngoài Top 4 và ván đổi bài trong cửa sổ của cùng hồ sơ, theo thứ tự mới nhất trước. Mẫu ván rời không tính chuỗi. Tìm ứng viên ở bảng xếp hạng, đối chiếu lịch sử theo bản và dùng One Tricks công khai để tìm thêm bài. Đối chiếu thứ tự, phiên bản và bàn cuối từng ván qua hồ sơ OP.GG hoặc Tactics.tools. MetaTFT Explorer cung cấp các ván rời. Bảng One Tricks chi tiết của MetaTFT thuộc quyền hội viên. [OP.GG Ranked](https://op.gg/tft/leaderboards/ranked) · [Tactics.tools](https://tactics.tools/) · [TopMETA One Tricks](https://topmeta.gg/en/onetricks/) · [MetaTFT Explorer](https://www.metatft.com/explorer) · [Quyền hội viên MetaTFT](https://www.patreon.com/cw/MetaTFT/membership)

**Ghép đội đa hệ · 15/12/2026.** Làm lại cả Mở Smeech, Thứ Hạng Tộc Hệ và Jazz bằng bộ giao diện chung, bỏ các renderer cũ. Danh sách ảnh chia từng giá, có chọn nhóm để đưa tướng vào; tìm tên ưu tiên khớp rồi theo giá. Các mục tiêu chính hiện bằng nút; mở khóa, giới hạn giá sâu và vai trò được thu gọn. Thêm Bàn đang có không khóa cứng, nhập Team Planner tự nâng cấp đích nếu cần đủ ô, so sánh hai khung, dùng một kết quả làm điểm xuất phát mới và chuyển sang Jazz để tối ưu sau khi mua Smeech. Bàn sau khi mua giữ carry/tank, ghi rõ quân rút/thêm và trạng thái đã mở; không yêu cầu duy trì chín hệ sau khi nhiệm vụ hoàn thành.

Bộ tìm đa hệ đạt mốc được chọn trước, rồi chấm chất lượng người cầm đồ, hàng trước, hệ hỗ trợ và giữ quân; không tiếp tục ưu tiên tuyệt đối số hệ cao nhất khi đã đủ mốc. Thử thêm nhiều carry/tank, chọn tối đa tám khung cách nhau ít nhất hai quân nếu còn đủ ô thay. Mặc định hạn chế tự chọn Sona, Rakan, Janna, Smeech và Baron khi chưa được khai báo; Smeech luôn bị loại khỏi bàn mở của chính mình. Cấp 4–7 áp giới hạn tướng đắt tương tự bàn giữ máu Collab. Kết quả chưa đủ điều kiện hiện thiếu cụ thể và có nút thử cấp kế tiếp giữ lựa chọn cũ; không gắn Đạt yêu cầu. Mốc hệ tối thiểu của Jazz cũng được truyền xuống bộ tìm. Đã thử ba chế độ mặc định, Jinx–Shyvana cố định, Graves–Zac Jazz 3 ở cấp 8 rồi 9, ba Ấn, Jazz 4 với Smeech đã mở, bỏ Cổ Phong, mốc không khả thi và mốc 14 với 12 ô/3 Ấn. Đối chiếu lại [điều kiện mở Smeech](https://mobalytics.gg/tft/guides/set-19-unlockable-champions): cấp 9 và ít nhất chín hệ thường đang kích.

**Danh sách chọn Collab · 15/12/2026.** Đối chiếu 40 nhóm ở [OP.GG bản 19.1c](https://op.gg/tft/collab) và [Mobalytics](https://mobalytics.gg/tft/guides/set-19-collab-combinations): hợp của các nhóm có 55 tướng. Năm tướng vẫn cần mở khóa là Evelynn, Jinx, Tibbers, Vayne và Vladimir; không loại mọi tướng khóa. Danh sách ảnh, gợi ý tìm tên và nhập tên trực tiếp chỉ nhận thành viên có thể thuộc nhóm ngẫu nhiên. Sona luôn có Collab riêng sau khi mở, không nằm trong bộ chọn nhóm; ô Chủ lực/Bắt buộc có vẫn cho nhập tướng khóa. Đây là danh sách thành viên có thể xuất hiện, không khẳng định mọi tổ hợp tùy chọn đều là một nhóm trong game.

**Mẹo theo đội hình · 15/12/2026.** Trang chi tiết có mục **Mẹo liên quan**, lọc Tướng / Trang bị / Lõi và nút nhảy nhanh. Ghép bằng ID đã chuẩn hóa với tướng thực sự trên bàn, đồ trên bàn/ưu tiên, bộ đồ người cầm, Alt Builds và lõi gợi ý. Mẹo có tên tướng chỉ hiện khi tướng đó có trong nhánh đang xem; dùng chung một món không đủ để kéo mẹo của tướng khác vào. Đổi nhánh hoặc bàn cấp 8/9 sẽ tính lại. Mỗi mẹo chỉ hiện một lần, có lý do liên quan, icon hover, trạng thái và ngày nguồn; bấm đọc đầy đủ. Hiện bốn thẻ trước, phần còn lại mở thêm, không tạo khung cuộn. Đã kiểm tra 109 bàn/nhánh cùng bộ lọc và bố cục điện thoại.

**Ghép đội Collab · 15/12/2026.** Làm lại giao diện theo ba phần: nhóm Collab, quân đang có/ưu tiên, và mục tiêu bàn. Thêm chọn bằng ảnh có tìm kiếm/giá tướng, nút cấp, hướng đồ vật lý/phép, ngân sách Dễ kiếm/Cân bằng/Cap cao; các ràng buộc sâu được thu gọn. Thẻ kết quả gọi tên carry–tank, hiện Collab đang dùng và khởi đầu giữ máu. Chi tiết có sáu mốc cấp 4–9, thay Collab riêng và các quân thêm/rút. Đồ gợi ý trên ô tướng theo giai đoạn, không bày đủ chín món ngay cấp 4.

Bộ chấm điểm không còn thưởng tuyến tính mọi hệ gốc của một tướng: chỉ lấy tối đa hai hệ hỗ trợ chiến đấu, loại hệ kinh tế khỏi điểm carry và tăng vai trò chất lượng người cầm đồ. Thử nhiều chủ lực/tank rồi chọn phương án ít trùng; không cấm riêng Alune hoặc Neeko. Ba nhóm thử từng bị lặp carry cho tám hướng khác nhau, giữ ràng buộc số ô, Collab, Ấn, giá và vai trò. Đầu game hạn chế tướng đắt và không tự chèn tướng khóa trước cấp 7; bàn cấp 9 và nhánh Jazz/Sona giữ carry cùng tank của bàn đích khi khả thi. Thay điều kiện sẽ hủy lượt tìm cũ; worker tải bằng URL có mã nội dung để tránh dùng thuật toán cũ trong cache.

**Mẹo DataTFT · 15/12/2026.** Trang nguồn đã truy cập lại được: đối chiếu toàn bộ **45 mục Mùa 19 / TFT PC**, cập nhật tới 14/12, cùng danh sách hiển thị công khai. Thư viện có **54 mẹo** gồm chín hướng dẫn cơ bản và 45 tóm tắt có nguồn; bỏ bốn bản DataTFT cũ để tránh lặp. Mỗi mục giữ ID nguồn, ngày sửa thật, link trực tiếp, chủ đề và nhãn tương tác/lỗi đã sửa/tin đồn/đối chiếu nền tảng. Thẻ xem trước ba cột có icon hover và thời gian tương đối theo ngày Việt Nam; bấm đọc trang mẹo đầy đủ, quay lại vẫn giữ bộ lọc. Tablet hai cột, điện thoại một cột. Ghi nhận lỗi chưa xác minh không được coi là hiệu ứng bảo đảm. Sửa mô tả Synthwave cũ theo 19.1c; phân biệt Cờ Vàng với TFT Mobile. [Mở thư viện DataTFT](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#meo/datatft).

**Rà bổ sung nguồn và trang chi tiết · 15/12/2026.** Kiểm tra 64 URL đã lưu, cả ba tab trang tính Raptor, 67 hướng dẫn La Casita và 33 trang Tạo Tác TFT Ninja. [Báo cáo nguồn và giới hạn sử dụng](docs/source-audit-2026-12-15.md). La Casita phát hành ấn bản r1308 lúc `2026-12-15T11:07:26.467911+00:00`: các bàn khớp roster/nhịp đưa **Vayne–Graves A → S, Vladimir Cổ Điển B → A, Jinx Jazz B → A, Ionic Spark C → B**. Bàn Jax cấp 9 khác khung được lưu như biến thể; Jax cấp 8 vẫn A từ Academy. Danh mục giữ 44 nhóm / 86 bàn. Không dùng ngày tải trang làm ngày tác giả sửa bài.

Trang tính Raptor sửa lần cuối **04/12**, có 19 hàng bài được sửa lại link trỏ đúng và sáu ghi chú theo bài. Tab Unit Holds ghi 10/04 không dùng làm dữ liệu Mùa 19 mới; Coaching không phải meta. TFT Ninja đã có mẫu **19.1c / mọi bậc rank**, thay mẫu Tạo Tác 19.1b bằng **411 cặp tướng–trang bị trên 33 món**, mỗi cặp từ 500 ván và delta âm. Giữ phân biệt gợi ý ghép đồ với bộ ba món đã có nguồn đầy đủ.

Trang chi tiết đồng bộ nền tím tối và viền ánh sắc với các trang khác. Đưa điều kiện, tên bài, nguồn tier và nút copy lên đầu; bàn đấu rộng, tộc hệ dạng hàng tự xuống dòng, đồ đầu trận và thứ tự ghép nằm dưới bàn. Cột phải tập trung bộ đồ từng tướng, Flex, Alt Builds và lõi. Hướng dẫn ba giai đoạn nằm liền mạch; ghi chú trang tính và nội dung phụ thu gọn có chủ đích. Kiểm tra desktop/điện thoại, đổi bộ đồ, chuyển mục, copy, mã đội hình và bàn mở Smeech.

**Lần rà trước cùng ngày:**

**Live 19.1c · Đối chiếu 15/12/2026.** Riot lên lịch **19.2 ngày 15/12 theo Pacific (UTC−8)**, tương ứng khoảng **15–16/12 tại Việt Nam**. Chưa tìm thấy patch notes 19.2 chính thức; Academy, TFT Flow, TFT Flex và DataTFT vẫn hiển thị 19.1c. Giữ bản đang chơi, thêm tab **[19.2 · Sắp tới](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#ban-va/sap-toi)** cùng tin mới có nguồn. TFTIQ ghi bản xem trước là PBE/Not final và so với 19.1b, nên không nhập số liệu đó vào Live. [Lịch Riot](https://support.riotgames.com/en-us/tft/events/patch-schedule-teamfight-tactics) · [Patch notes hiện tại](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/) · [PBE TFTIQ](https://www.tftiq.com/en/patches/19.2)

Rà **32 bài TFT Flow, 54 hướng dẫn công khai Academy và 36 trang TFT Flex**. Dùng `article:modified_time` của Flow, `updated` của Academy và `dateModified` của Flex; không dùng ngày tải làm ngày nguồn sửa. Jax–Seraphine chọn **A từ Academy**, mới hơn đánh giá S của Flex. Ahri–Alune xuống **B**; Ezreal Encore, Renata Vệ Sĩ, Ionic Spark, Yuumi Dũng Sĩ và Kayle 6 Dũng Sĩ xuống **C**. Academy xếp Heartsteel B cho khung **Leona cầm Ấn**; giữ riêng nhánh này, không nâng bàn 7 Heartsteel tự nhiên từ C. Neeko K/DA, Evelynn–Kai’Sa và Lillia lõi anh hùng tiếp tục là ba bài riêng. Danh mục vẫn **44 nhóm / 86 bàn**.

Làm mới bàn cùng nguồn ở Ashe–Lulu, Xayah Jazz, Vladimir Cổ Điển, Locke–Aurora R&B và Evelynn–Kai’Sa; sửa bảy hướng dẫn, đồ đầu trận, **32 hồ sơ trang bị / 36 công thức / 177 điều kiện mạnh**. Renata giữ Ấn Vệ Sĩ ở cấp 6 để kích sáu Vệ Sĩ sớm, chuyển Ấn khi đủ sáu quân gốc và có món thứ ba. Ashe ưu tiên hoàn thiện Annie và Ashe trước Lulu. Kayle Jazz giữ nhịp lên 9 sau khi có Kayle 2★ và hàng trước nâng cấp.

DataTFT đã tải lại thành công mẫu **19.1c · Kim Cương+ · 15/12**, gồm **678.848 ván / 136 trang bị** và **17 đối chiếu đội hình trên nền 592.656 người chơi, lọc 5 ngày**. Làm mới hạng trung bình, Top 4, tỷ lệ thắng, số xuất hiện và tướng cầm đồ. Hai ID nguồn Pentakill/Renata cũ không còn trong mẫu nên rút số liệu cũ; bổ sung Lillia, Illaoi và Jax theo đúng roster. API không công bố thời điểm sửa tier từng bài: chỉ hiển thị tier DataTFT trong đối chiếu, không dùng ngày ghi nhận để lấn nguồn có mốc sửa thật. **Tier lõi vẫn giữ mẫu 19.1 ngày 08/12**, không đổi nhãn thành 19.1c. Nguồn TFT Analytics Trung Quốc vẫn gộp 19.1.

Các URL JavaScript/CSS trong `index.html` có mã phiên bản theo nội dung. Trước mỗi lần xuất bản, chạy `python tools/version_assets.py` **sau khi sửa hoặc sinh dữ liệu**, rồi kiểm tra và commit cả `index.html`. Cấu hình `_headers` yêu cầu trình duyệt kiểm tra lại trang HTML để lấy danh sách tệp mới, tránh trộn dữ liệu hai lần phát hành.

**Tìm bài theo trận · 16/12/2026.** Công cụ thử thêm bàn cấp 7–10, ưu tiên bảo toàn chủ lực, tank và tướng cần giữ. Chấm lại từng bàn bằng chỉ số theo sao, đồ và hiệu ứng hệ có dữ liệu định lượng. Bảng giao tranh dùng cửa sổ 10 giây và mục tiêu chuẩn để so sánh. Dữ liệu tướng, đồ, hệ và tier vẫn lấy theo bộ 19.1c của cẩm nang.

Có thể nhập số bản đang bị đối thủ giữ, XP hiện tại và mốc vàng muốn giữ. Công cụ ước tính số lượt đổi cửa hàng và xác suất riêng từng mục tiêu, dựa trên số bản đã thấy. Quà Collab dùng bảng theo giai đoạn. Ước tính rơi đúng quân cần nhập đủ nhóm và giả định mỗi quân đủ điều kiện cùng giá được chọn đều. Mỗi cấp trên lộ trình hiện bàn, quân thêm/rút, người chuyển đồ và mốc Collab được bật hoặc bỏ. [Tỷ lệ cửa hàng TFT Academy](https://tftacademy.com/tools/tables) · [Quà Collab LoLCHESS](https://lolchess.gg/rewards/set19/collab?hl=en).

**Chỉnh bàn và tìm bài theo trận · 15/12/2026.** Bàn chỉnh trong chi tiết đội hình dùng nền/ô chung với bàn mẫu, xếp tự do trên 28 vị trí, không khóa theo cấp mẫu. Kéo tướng hoặc đồ đã gắn ra ngoài bàn để gỡ; hỗ trợ chuột, cảm ứng, phím Escape hủy và Hoàn tác. Bộ dựng bàn mở Smeech vẫn giữ giới hạn ô để kiểm tra điều kiện trong game. Danh sách chỉnh bàn cũng xếp theo giá tăng dần.

Chi tiết mỗi nhánh có **Đội hình theo cấp 4–9** (thêm cấp 10 với bài cấp 10), quân giữ đồ, tướng thêm/rút, mở khóa, copy mã và nạp vào bàn chỉnh. Bàn hoàn thiện lấy đúng nhánh đang xem; các bàn chuyển tiếp là gợi ý biên soạn từ opener, vai trò, mốc hệ chiến đấu và ngân sách giá. Giữ chủ lực/tank, kể cả tướng lõi anh hùng. Nhịp roll lấy từ bài; không gắn tier nguồn cho các bàn chuyển tiếp.

**Xoay bài → Tìm bài phù hợp** nhận cấp, giai đoạn, máu, vàng, tướng/bản sao đang có, quân bắt buộc giữ và nhóm Collab tùy chọn, cùng đồ/Ấn/lõi từ khay. Xếp hạng hướng reroll và lên cấp; thử tối đa hai quân hỗ trợ để tận dụng 2–3 Ấn hoặc Collab mà giữ carry/tank. Người cầm đồ lấy liên kết tướng–món có sẵn; Ấn chỉ dùng khi nâng mốc và sức mạnh khung. Điểm và các thanh so sánh là **đánh giá biên soạn**, không phải tỷ lệ thắng hoặc bộ mô phỏng chiến đấu. Tier chỉ là tier của khung gốc. Không tự đưa Smeech/Janna/Rakan/Baron chưa mở vào kết quả; Sona cấp 10 chỉ cân nhắc khi đầu vào đủ Cảm Hứng, máu và vàng hoặc đã sở hữu. Có phương án Collab giữ máu khi tìm được bàn giữ carry/tank và chất lượng đủ gần bàn thường; không bắt buộc giữ Collab ở cuối trận.

Quà Collab đối chiếu [TFT Flow](https://tftflow.com/tables/set19/collab) và [LoLCHESS](https://lolchess.gg/rewards/set19/collab?hl=en): dùng bảng quà theo giai đoạn; tướng 4–5 vàng đã sở hữu ít nhất 5 bản sao bị loại khỏi nhóm quà. Quân trùng tên chỉ góp tối đa một Cảm Hứng mỗi trận. Không dùng quà ngẫu nhiên để hứa hẹn tướng 4 vàng 3★. Khi xếp gợi ý, chỉ cộng lợi thế quà cho khung thực sự bật Collab; nhóm Collab không phù hợp có thể bỏ qua.

**Live 19.1c · Đối chiếu 13/12/2026.** Rà 32 trang bài TFT Flow, 54 hướng dẫn công khai TFT Academy và bảng meta TFT Flex. Academy và TFT Flex đều đã chuyển tier sang 19.1c. Giữ thời gian sửa của từng bài; ngày tải trang không dùng để nâng độ ưu tiên nguồn. Jax–Seraphine hiện chọn **S từ TFT Flex**, sửa 11:56 ngày 12/12 giờ Việt Nam. Ashe–Lulu reroll chọn **A từ TFT Academy**, sửa 08:05 ngày 12/12. Neeko K/DA xuống B. Các tier dành cho khung khác, như Kennen True Damage hoặc Qiyana cầm Ấn K/DA, vẫn được ghi riêng. [TFT Flex Jax](https://tftflex.com/vi/meta/set-19/jax-reroll) · [TFT Academy Ashe–Lulu](https://tftacademy.com/tierlist/comps/set-19-ashe-lulu) · [Nhật ký TFT Flow](https://tftflow.com/change-log/set19)

Thêm **Jhin–Vayne Cổ Điển Rock** và **Kayle 6 Dũng Sĩ**, cả hai tier B theo Academy. Bàn đầu có 4 Cổ Điển, 4 Rock, 2 Encore và 2 Xạ Thuật Sư; bàn sau có 6 Dũng Sĩ, 3 Pentakill, 2 EDM và 2 Tốc Kích. Làm mới Mel R&B Pháp Sư và Yuumi Dũng Sĩ trên ID cũ. Danh mục có **44 nhóm, 86 bàn/biến thể**, không thêm bản sao của bài cũ. MF–Zeri chỉ có tiêu đề, chưa có roster công khai nên chưa nhập. Bàn Beach Spark có lời hướng dẫn 7 Beach Pop nhưng roster công khai chỉ đủ 5, cũng chưa nhập để tránh ghi sai mốc. [Classic Rock](https://tftacademy.com/tierlist/comps/set-19-classic-rock) · [AP Juggs Kayle](https://tftacademy.com/tierlist/comps/set-19-ap-juggs-kayle) · [Mel R&B](https://tftacademy.com/tierlist/comps/set-19-r-and-b-arcanist)

Làm mới **177 điều kiện mạnh**, 32 hồ sơ trang bị và 36 công thức ghép đồ. Kai’Sa có bộ Rìu Đại Mãng Xà + Cuồng Đao + Thịnh Nộ Thủy Quái; Ashe ưu tiên bộ Rìu + Cung Xanh + Vô Cực khi có tạo tác. Thêm hướng dẫn Ấn Vệ Sĩ cho Seraphine ở cấp 6, chuyển Ấn khi đã đủ sáu quân gốc và có món thứ ba. DataTFT Explorer và trang đồ đã có bộ lọc 19.1c nhưng lỗi tải dữ liệu trong lần kiểm tra này; giữ nguyên thống kê **19.1b · Ngọc Lục Bảo+**, tier lõi **19.1**, và ngày mẫu cũ. Nguồn Trung Quốc TFT Analytics vẫn gộp nhãn 19.1 nên dùng đối chiếu, không ghi đè tier 19.1c.

Các mốc dưới đây ghi nhận những lần đối chiếu trước:

**Mordekaiser được đối chiếu riêng ngày 11/12/2026.** Mục `pentakill` hiện có hai bàn cấp 8, thường và có Ấn Pentakill, cùng quân thêm ở cấp 9. Mordekaiser là chủ lực cận chiến, Kayle nhận đồ phép đánh xa và Yorick chống chịu. Hướng dẫn ghi cách mở Kayle, tổng 9 sao Pentakill để mở Mordekaiser, tướng giữ đồ và bộ Đại Bác Liên Thanh. Bàn 8 có Ấn theo TFT Academy sửa lúc 04:06 ngày 11/12 giờ Việt Nam, còn mang nhãn 19.1b và tier B. Bàn thường dựa trên TFT Flow 19.1c, tier C và lên A khi có Ấn theo bảng điều kiện của nguồn. [Bàn Pentakill TFT Flow](https://tftflow.com/composition/set19/pentakill) · [PentaKayle TFT Academy](https://tftacademy.com/tierlist/comps/set-19-pentakayle) · [Mordekaiser và điều kiện mở](https://tftflow.com/champions/set19/mordekaiser)

**Live 19.1c · Đối chiếu 10/12/2026.** Nhật ký TFT Flow ngày 09/12 cập nhật Kennen lõi Anh Chàng Sấm Sét từ B xuống C, đổi bàn Kennen và Renekton, đổi đồ Garen, cùng điều kiện mạnh của Senna và Malzahar. Hướng dẫn TFT Academy vẫn mang nhãn 19.1b. Bài Xayah–Ngộ Không Jazz nằm trong Bàn Flex của Cổ Phong. [Bản vá Riot](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/) · [Nhật ký TFT Flow](https://tftflow.com/change-log/set19) · [TFT Academy](https://tftacademy.com/tierlist/comps/19)

Tại lần kiểm tra 10/12, TFT Flex có hướng dẫn 19.1c và 34 đối chiếu dẫn tới trang bài, nhưng nguồn còn hiển thị tier 19.1. DataTFT đã có bộ lọc 19.1c nhưng báo lỗi tải, nên mẫu trang bị và đội hình vẫn là **19.1b · Ngọc Lục Bảo+**, tier lõi **19.1**. [TFT Flex](https://tftflex.com/vi/meta) · [DataTFT Explorer](https://www.datatft.com/explorer)

Thêm bàn **Ashe–Lulu 4 Dũng Sĩ** dùng Yorick, cùng nhóm với bàn 5 Beach Pop. OP.GG 19.1c xếp S theo hạng trung bình. Mẫu lúc 14:14 ngày 10/12 ghi hạng 4,14, Top 4 58,63% qua 15.414 ván Bạch Kim trở lên của nhóm Ashe Dũng Sĩ. Tier S cho khung K/DA có Akali được lưu riêng theo đúng biến thể. [OP.GG](https://op.gg/tft/meta-trends/comps?deckId=c24e8c1a24b4d60060ebe6b568c87c3a&region=global&runId=20261210T051046Z&tier=PLATINUM%2B&version=set19-v44&window=72) · [Mobalytics](https://mobalytics.gg/tft/guides/best-tft-comps)

Biểu tượng bên dưới chân dung cho biết điều kiện cần có để đánh đúng nhánh đang xem. Rê chuột hoặc đưa tiêu điểm bàn phím tới biểu tượng để đọc hiệu ứng. Bàn Flex có thêm Kai’Sa cầm Rìu Đại Mãng Xà và Evelynn cầm Ấn Vệ Sĩ. [TFT Flex · Draven–Kai’Sa](https://tftflex.com/vi/meta/set-19/draven-viego-kaisa-reroll) · [Khung reroll Evelynn–Kai’Sa–K’Sante](https://www.reddit.com/r/CompetitiveTFT/comments/1ycyf0i/191_kaisante_lv_7_reroll_guide/)

Đã đối chiếu **12 bàn trùng đội hình với tier hướng dẫn 19.1c của La Casita**, bản công bố 09/12 lúc 01:17 giờ Việt Nam. Trong tám bàn đổi tier, Aphelios–Vi lên A, Vladimir Jazz xuống A, Locke Aurora Jazz xuống B, Camille Collab và Evelynn K/DA xuống D. Chi tiết từng bài giữ riêng tier nguồn và số liệu của mẫu DataTFT. [Tier La Casita 19.1c](https://lacasitadeltft.com/en/tierlist/comps?set=19)

Trong mẫu 19.1b, Graves Ấn Tốc Kích lên A, Jinx–Yuumi Jazz xuống B. TFT Flow xếp bàn Qiyana–Evelynn B trong lần cập nhật 08/12 với Áo Choàng Bóng Tối và hai Bàn Tay Công Lý. Đã cập nhật Karthus–Annie, Senna–Amumu, nhánh Ashe–Lulu 5 Beach Pop và hai đường mở Smeech của Zeri Fast 9. [TFT Academy](https://tftacademy.com/tierlist/comps/19) · [Nhật ký TFT Flow](https://tftflow.com/change-log/set19)

Bản đầu của tài liệu ghi theo commit [5b979bc](https://github.com/CaoNhatLinh/tft-prismatic-guide/commit/5b979bc). Website lúc đó dùng **Mùa 19 · PBE 19.1**, kiểm tra ngày **01/12/2026** theo giờ Việt Nam. Mốc này dùng để đối chiếu lần cập nhật kế tiếp.

| Phần | Dữ liệu ở mốc bàn giao |
| --- | --- |
| Đội hình | 60 bài gồm 5 S, 13 A, 35 B, 5 C và 2 D. Có bài lên cấp, reroll, biến thể theo lõi/ấn/tạo tác và hướng xoay. |
| Tra cứu | 94 tướng có đồ chính, đồ thay thế, tạo tác và ấn theo bộ đồ mẫu, gợi ý biên soạn hoặc vai trò. |
| Kho đồ và lõi | 481 mục có ảnh. Có 36 đồ ghép, 33 tạo tác, 22 ấn, 37 mục Ánh Sáng và 353 lõi. Đồ Ánh Sáng gồm cả rương mở đồ theo tướng. |
| Combo đột biến | 8 combo có tướng cầm đồ, cơ chế, điều kiện và đường dẫn đến bài. |
| Mở khóa | 15 bài có phương án Smeech ở cấp 9. Mục Mở khóa cũng chứa nhiệm vụ của các tướng khác. |

## Nguồn cần quét

| Nhóm | Dùng để xác minh | Đường dẫn |
| --- | --- | --- |
| Riot Games | Patch Live, lịch ra mắt, thay đổi cơ chế và mô tả mùa. Đọc đúng phiên bản người dùng đang chơi. | [Patch notes](https://teamfighttactics.leagueoflegends.com/en-gb/news/tags/patch-notes/) · [Tổng quan Mùa 19 tiếng Việt](https://teamfighttactics.leagueoflegends.com/vi-vn/news/media/tft-set-19-prismatic-tour-overview/) · [Tổng quan tiếng Anh](https://teamfighttactics.leagueoflegends.com/en-us/news/media/tft-set-19-prismatic-tour-overview/) |
| Dữ liệu Riot | ID, tên địa phương hóa, ảnh, điều kiện mở và mô tả. Từ pipeline TFT Unreal, lấy đường dẫn ảnh theo trường image.group và image.full. | [TFT Data Dragon](https://developer.riotgames.com/docs/tft) · [Danh sách phiên bản](https://ddragon.leagueoflegends.com/api/versions.json) |
| Tactics.tools | Dữ liệu tướng, hệ, đồ và lõi đang hiển thị. Kho ảnh của site là một nguồn ảnh cục bộ. Kiểm tra nhãn set từng trang. | [Tướng PBE](https://beta.tft.tools/info/units) · [Tộc/hệ PBE](https://beta.tft.tools/info/traits) · [Trang bị PBE](https://beta.tft.tools/info/items) · [Lõi PBE](https://beta.tft.tools/info/augments) |
| Tactics.tools Live | Đối chiếu build, thống kê và ý tưởng luồng tra cứu. Lọc patch, mode và bậc phù hợp trước khi so sánh. | [Tướng](https://tactics.tools/units) · [Trang bị](https://tactics.tools/items) · [Xu hướng](https://tactics.tools/trends) |
| CommunityDragon | Đối chiếu dữ liệu trong client, tên Anh–Việt và đường dẫn ảnh. Xác minh set và ID trong JSON vì một bản export có thể trộn nhiều set hoặc chậm hơn client. | [Danh mục TFT](https://explore.communitydragon.org/tft/) · [PBE en_US](https://raw.communitydragon.org/pbe/cdragon/tft/en_us.json) · [PBE vi_VN](https://raw.communitydragon.org/pbe/cdragon/tft/vi_vn.json) · [Cấu trúc asset](https://communitydragon.org/docs/assets) |
| TFT Flow | Tier của bài và điều kiện tăng sức mạnh, bàn mẫu, cách roll, build chính, đồ thay thế, cách mở tướng, nhịp và các mốc đặc thù. Đọc patch trong bài và nội dung cụ thể. | [Tier đội hình](https://tftflow.com/tier-list/) · [Thay đổi Mùa 19](https://tftflow.com/patch-changes/set19) · [Đồ hợp hướng xoay](https://tftflow.com/line-selection/set19) · [Điều kiện mạnh](https://tftflow.com/conditions/set19) · [Trang bị](https://tftflow.com/items/set19) · [Lõi](https://tftflow.com/augments/set19) · [Điều kiện mở tướng](https://tftflow.com/how-to-unlock-every-champion-set19) |
| DataTFT | Nguồn thống kê cho tier đội hình khớp nhánh và tier lõi đã ghép ID. Thống kê món dùng đúng bộ lọc của mẫu. Ghi phiên bản, ngày và cỡ mẫu mỗi lần làm mới. | [Tổng quan](https://www.datatft.com/?lang=vn) · [Explorer](https://www.datatft.com/explorer) · [Đội hình](https://www.datatft.com/comps?lang=vn) · [Trang bị](https://www.datatft.com/items?lang=vn) · [Tier lõi](https://www.datatft.com/augment/tier?lang=vn) · [Mẹo](https://www.datatft.com/tip) |
| TFT Academy | Quét trong mỗi lần cập nhật đội hình. Đọc tier, nhịp roll, khung đầu trận, bàn đấu, biến thể và mốc chỉnh sửa trên đúng bài. Đối chiếu với cả Bàn Flex trước khi thêm. | [Bảng đội hình](https://tftacademy.com/tierlist/comps) · [Ví dụ Vayne–Graves](https://tftacademy.com/tierlist/comps/set-19-vayne-graves) |
| TFT Flex | Rà bảng meta tiếng Việt, bàn và đồ của từng nhánh. Lưu riêng phiên bản hướng dẫn và phiên bản tier khi nguồn mở chúng ở hai thời điểm khác nhau. Kiểm tra biểu tượng có phải điều kiện bắt buộc của đúng nhánh trước khi đưa lên thẻ. | [Meta TFT Flex](https://tftflex.com/vi/meta) · [Draven–Kai’Sa](https://tftflex.com/vi/meta/set-19/draven-viego-kaisa-reroll) |
| TFT Ninja | Mở bảng tướng cầm của từng Tạo Tác. Ghi patch, cỡ mẫu và chênh lệch hạng trung bình so với tướng đó khi thiếu món. Đối chiếu các Tạo Tác đổi trong bản vá với Riot. | [Danh mục trang bị](https://tft.ninja/items) · [Số liệu Graves](https://tft.ninja/units/graves) · [Số liệu Zac](https://tft.ninja/units/zac) |
| KaiKun TFT | Ảnh Tạo Tác cho chủ lực 1–4 vàng. Đọc từng icon theo tướng và giữ điều kiện 3★ của nhóm 1–3 vàng. So lại theo món và patch trước khi đưa vào bộ đồ. | [Bài gốc 08/12/2026](https://www.facebook.com/kaikuntft/posts/1461854429445061) |
| Công cụ và mã đội hình | Đối chiếu bộ lọc, điều kiện 9 hệ và cấu trúc mã nhập đội. | [CoachingTFT](https://coachingtft.vn/) · [TFT Team Codes](https://tftez.gg/guides/team-codes/) |
| Demacian Raptor | Đối chiếu nhánh đội hình, tier của tác giả và thứ tự ưu tiên trang bị. Trong phần nguồn của mỗi bài, liên kết đến hàng tương ứng trên tab Tier List. | [Raptor comps set 19](https://docs.google.com/spreadsheets/d/1TpYTJGaT2wCZmW0s3x1n8RYyLsVdE72qdilO5FklPms/edit#gid=0) |
| La Casita del TFT | Roster và vị trí bàn, tier, đồ, lõi, biến thể và mốc lên sao. Dùng link tới đúng bài trong danh mục bên dưới. | [Đội hình Mùa 19](https://lacasitadeltft.com/en/tierlist/comps?set=19) |
| TFT Analytics và 云顶虾神 | So lại nhánh meta từ nguồn tiếng Trung, thay đổi PBE và ngày cập nhật. Gắn hạng nguồn vào đúng đội hình hoặc ghi “nhánh tương ứng” khi chỉ trùng lối chơi. | [TFT Analytics 中文](https://tftanalytics.com/zh-tw/set-19/tier-list) · [Bản tiếng Anh](https://tftanalytics.com/en/set-19/tier-list) · [云顶虾神 · Mốc đối chiếu PBE 25/11](https://tftai.cn/version-express?patch=19.1-pbe-11-25) |
| Nguồn đối chiếu bổ sung | Kiểm tra thêm khi build, mốc sao, điều kiện hoặc chỉ số khác nhau. Xem patch và cỡ mẫu nếu có. | [TFTIQ · Mùa 19](https://www.tftiq.com/en/set-19?tab=comps) · [OP.GG · PBE](https://op.gg/tft/pbe/comps) · [Mobalytics · Mở tướng](https://mobalytics.gg/tft/guides/set-19-unlockable-champions) · [MetaTFT · Ví dụ Mordekaiser](https://www.metatft.com/units/Mordekaiser19?set=TFTSet19) · [TFTraits · Ví dụ Sniper’s Focus](https://tftraits.com/set19/items/snipers-focus/) |

### Gộp bài trùng và chọn tier

1. Rà bảng TFT Academy và các nguồn cùng mùa, bản vá, chế độ. So chủ lực, tuyến trước, mốc hệ, nhịp roll và điều kiện bắt buộc với cả bàn chính lẫn Bàn Flex. Giữ một ID cho mỗi lối chơi đã có. Giữ đường dẫn cũ khi đổi tên hoặc đổi nguồn.
2. Chỉ gộp các bàn giữ cùng chủ lực và nhịp roll/lên cấp, đổi một hoặc hai quân hỗ trợ để lên cấp hoặc giữ mốc hệ. Cùng tộc/hệ chưa đủ để gộp. Neeko K/DA reroll cấp 5–6, Evelynn–Kai’Sa reroll cấp 7 và Lillia có lõi anh hùng là ba bài riêng; nhánh Ấn Vệ Sĩ vẫn nằm cùng bài Evelynn–Kai’Sa.
3. Với các đánh giá cùng nhánh và đúng bản vá, chọn mốc chỉnh sửa mới nhất. Dùng thời gian `updated` của từng guide hoặc mốc ghi rõ trên trang bài. Khi ngang thời điểm, chọn mẫu sát bàn đang đăng và ưu tiên dữ liệu trận DataTFT nếu cùng phạm vi. Hiển thị riêng đánh giá chỉ dành cho biến thể và số liệu gộp qua nhiều bản.
4. Ghi `patch`, `tier`, `updated` ở dạng ISO và địa chỉ bài vào `PLAYBOOK.tierReviews`. Gắn nhãn `variant` cho nguồn tham chiếu một bàn phụ. `app.js` lấy tier mới nhất trong các nguồn khớp bản vá và khung. Lần cập nhật tiếp theo, làm mới các record ấy trước khi xét tạo bài mới.

Tên nguồn được chọn hiện cạnh tier ở phần xem nhanh và trang đội hình. Các nguồn còn lại nằm trong **Nguồn đối chiếu**. Mẫu DataTFT được đưa vào chọn tier khi danh sách tướng khớp bàn mẫu của bài.

DataTFT cần thêm mốc `tierUpdated` đã xác minh mới được tham gia ưu tiên theo ngày sửa. Trường `date` của mẫu chỉ là ngày ghi nhận thống kê; không thay thế thời điểm nguồn chỉnh tier. Khi thiếu mốc này, tier nguồn và số liệu vẫn xuất hiện ở phần đối chiếu.

Danh sách hiển thị bàn hợp bộ lọc có tier cao nhất của mỗi nhóm. Ưu tiên bàn chơi thường trước bàn có điều kiện, rồi chọn bàn chính nếu đồng hạng. Cả hàng tổng và bộ lọc tier dùng chung bàn đại diện. Các nhánh còn lại xem trong **Bàn Flex**.

### Trung Quốc, tuyển thủ và mạng xã hội

Mở bài mới nhất của tác giả, VOD có ván thật hoặc bài đăng kèm sơ đồ. Ghi mốc đăng, patch nếu xác định được, tướng, đồ, ấn, lõi, vị trí và điều kiện vào bài có trong nguồn. Với Douyin, Bilibili hoặc TapTap, đối chiếu chế độ và phiên bản. Kết quả ĐTCL PC, Kim Xẻng và bản thử nghiệm có thể khác nhau. Khi cần dùng bản ghi lại, giữ link gốc và link bản ghi để kiểm tra cả hai.

<!-- BEGIN TFT SOCIAL SOURCES -->

| Nguồn | Link theo dõi |
| --- | --- |
| `broseph` | [YouTube · Broseph](https://www.youtube.com/watch?v=Ktq7lylkP44) · [Bản ghi đối chiếu](https://toongchadaily.com/v/brosephtech-set-19-pbe-comp-guide) |
| `broseph-x` | [X · Broseph · TFTCoaching](https://x.com/TFTCoachingcom/status/2126405707335598552) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-28) |
| `shikamemadoka` | [X · Shikamemadoka · SBI](https://x.com/shikamemadokaa/status/2125823625689502018) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-27) |
| `wasian` | [X · Wasian · Clement Chu](https://x.com/ClementKChu/status/2127136774304735300) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-30) |
| `koyui` | [X · koyuiTFT · Asholley](https://x.com/asholley1015/status/2125311524319404500) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-25) |
| `shuangrenlu` | [Douyin · 奇怪的双人路](https://www.douyin.com/video/7710625195429481769) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-shuangrenlu-set19-pbe-12-comps) |
| `liuhuanghuo` | [Douyin · Yunchan Liuhuanghuo](https://www.douyin.com/video/7710211365666901290) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-yunchan-liuhuanghuo-set19-pbe-strong-comps) |
| `huaxi` | [Bilibili · Huaxi Jingjie](https://www.bilibili.com/video/BV1gMyozgE5T) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-25) |
| `taptap` | [TapTap · Cộng đồng TFT Trung Quốc](https://www.taptap.cn/moment/876029578605235297) |

<!-- END TFT SOCIAL SOURCES -->

## Bản đồ dữ liệu

Ghi chú [19.2 đã công bố](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#ban-va/sap-toi) đối chiếu ngày 16/12/2026. Bảng tăng giảm trong [patch-data.js](dist/patch-data.js) cung cấp cùng dữ liệu cho hồ sơ tướng và lõi. Mẫu thống kê và mô hình xoay bài dùng dữ liệu 19.1c. [Ghi chú chính thức Riot](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-2/)

Tên tiếng Việt dùng dữ liệu client theo ID trong [bản Set 19 tiếng Việt của MetaTFT](https://data.metatft.com/lookups/TFTSet19_latest_vi_vn.json). Khi cập nhật, đối chiếu `traitVi`, `roleNamesVi` và cột `vi` của danh mục. Vai trò Thuật Sư và Xạ Thủ xuất hiện trong hồ sơ tướng và điều kiện mở khóa Alistar. Tóm tắt cơ chế ra mắt và mốc dữ liệu đang dùng nằm ở [Bản cập nhật 19.1](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#ban-va).

Bài [Cặp Đôi Hoàn Cảnh](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#doi-hinh/double-trouble-flex) cập nhật ngày 02/12/2026 từ hai ảnh Nâng Tầm TFT và [bản 19.1 của Riot](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/). Bảy nhánh dùng chung ID và lưu theo `boards` trong `dist/playbook.js`. `levelNine` thêm một ô vào khung cấp 8. `smeechPlan` ghi các ô cần cất, quân thêm vào và tướng cần 2★. Đếm số ô đổi từ bàn cấp 9, giữ bản chính của tank và chủ lực, kiểm tra đủ 9 hệ thường chỉ bằng tướng và số sao ghi trên bàn. Mỗi bản sao chiếm một ô. Khi tính hệ, mỗi tướng chỉ đóng góp một lần cho mỗi hệ, lấy bản sao có số sao cao nhất với K/DA.

| Tệp | Nội dung cần sửa |
| --- | --- |
| [dist/data.js](dist/data.js) | `window.TFT_DATA` chứa tướng, tộc/hệ, trang bị đang dùng trong bàn và đội hình nguồn. Tướng có ID, giá, hệ, ảnh, điều kiện mở. Hệ có danh sách mốc và nhãn như `unique`. |
| [dist/playbook.js](dist/playbook.js) | `window.PLAYBOOK` chứa guide tiếng Việt, nhịp lên cấp, bản dịch, bàn mở Smeech, gợi ý xoay bài, nhiệm vụ và mẹo. |
| [dist/expansion.js](dist/expansion.js) | Roster mở rộng, nguồn xã hội `socialSources`, gắn nguồn theo bài `sourceRefs`, tier biên soạn `tierAdjustments`, tier nhánh tham chiếu `sourceRanks` và danh sách tank `tankIds`. |
| [dist/catalog-data.js](dist/catalog-data.js) | `window.TFT_REFERENCE` chứa kho đồ/ấn/tạo tác/lõi/Ánh Sáng và vai trò theo ID tướng. Mỗi hàng có dạng `[kind, id, name, vi, image, rarity]`. Rarity lõi dùng 1 Bạc, 2 Vàng, 3 Kim Cương. Các món ngoài lõi dùng 0. |
| [Hiệu ứng lõi](dist/augment-effects.js) | Mô tả tiếng Việt dưới tên mỗi lõi, ghép theo ID để phân biệt bản thường và bản +. Lệnh `py tools/refresh_augment_effects.py` làm mới dữ liệu từ [bản Set 19 tiếng Việt của MetaTFT](https://data.metatft.com/lookups/TFTSet19_latest_vi_vn.json). |
| [dist/strategies.js](dist/strategies.js) | Mục tiêu reroll, bộ đồ theo vai trò, nhóm thay thế, build trấn phái, gợi ý người cầm, combo đột biến, biến thể Ngộ Không/Rakan/Baron và liên kết đến bài. |
| [dist/reference.js](dist/reference.js) | Chuẩn hóa tên và alias, xếp ưu tiên build, gợi ý đồ và ấn, ánh xạ hai chiều tướng–món, công thức tier trang bị/lõi. |
| [dist/app.js](dist/app.js) | Hợp nhất danh mục, lọc tier/nguồn, bàn đấu, mục tiêu sao, bộ đếm hệ, Xoay bài, menu, hướng xoay và Mở khóa. |
| [detail-board.js](dist/detail-board.js) · [biểu tượng hệ](dist/assets/trait-symbols.svg) | Bàn chi tiết dùng vị trí tướng, ấn và mốc hệ từ dữ liệu đội hình. Chọn một hệ để thấy quân đóng góp. Khi thêm hoặc đổi hệ, đối chiếu mã và hình với [danh mục hệ Set 19](https://beta.tft.tools/info/traits) rồi cập nhật biểu tượng tương ứng. |
| [trait-details-data.js](dist/trait-details-data.js) · [trait-ui.js](dist/trait-ui.js) | Huy hiệu và tooltip lấy mô tả, hiệu ứng từng mốc và bậc theo ID tộc hệ. Đối chiếu [dữ liệu client tiếng Việt](https://data.metatft.com/lookups/TFTSet19_latest_vi_vn.json) với [ghi chú bản vá Riot](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/) khi cập nhật. Đánh dấu mốc cần nhiệm vụ bằng `quest`, kể cả khi trùng số với mốc thường. |
| [comp-notes-data.js](dist/comp-notes-data.js) · [comp-notes.js](dist/comp-notes.js) | Thứ tự loại lõi, biến thể với quân vào/ra và sự kiện lấy từ bài TFTFlow. Nhịp dùng vàng và chỉ dẫn trong trận bằng tiếng Việt nằm trong phần biên soạn. |
| [detail-loadout-data.js](dist/detail-loadout-data.js) · [detail-loadout.js](dist/detail-loadout.js) · [ảnh mảnh đồ](dist/assets/components/) | Bộ đồ mặc định, trấn phái và phương án thay thế theo từng tướng trong **từng bài**, cùng các lựa chọn theo ô đồ. Với tướng chưa có bộ đồ từ bài nguồn, giao diện dùng đồ trên bàn và gợi ý từ hồ sơ tướng. |
| [artifact-build-data.js](dist/artifact-build-data.js) · [artifact-loadouts.js](dist/artifact-loadouts.js) | Alt Builds ưu tiên bộ đã đối chiếu theo bài và người cầm. Gợi ý từng món từ 500 ván và delta âm, ghép cùng đồ của tướng trên bàn hoặc trong hồ sơ. Rà 15/12/2026: 33 Tạo Tác / 411 cặp tướng–đồ, TFT Ninja 19.1c mọi bậc rank. [Script làm mới](tools/refresh_artifact_stats.py) kiểm tra patch và giữ tệp cũ nếu quét thiếu. Đối chiếu bộ Graves và Zac từ [Beach Pop](https://tftflow.com/composition/set19/beach-pop), [Dũng Sĩ](https://tftflow.com/composition/set19/juggernaut-trickshots) và [ReneGraves](https://tftacademy.com/tierlist/comps/set-19-graves-juggs). |
| [source-reviews.js](dist/source-reviews.js) · [báo cáo nguồn](docs/source-audit-2026-12-15.md) | Đối chiếu La Casita 19.1c ấn bản r1308: cùng đa tập roster, chủ lực và nhịp; đánh dấu riêng biến thể. Liên kết 19 hàng trang tính và ghi chú lịch sử nằm trong [expansion.js](dist/expansion.js). |
| [comp-page.css](dist/comp-page.css) · [comp-notes.js](dist/comp-notes.js) · [detail-loadout.js](dist/detail-loadout.js) | Bố cục trang chi tiết, tiêu đề/copy, bàn/tộc hệ, đồ theo tướng, lộ trình ba giai đoạn và nguồn. CSS chỉ áp dụng trang chi tiết; giữ giao diện xem nhanh tier list. |
| [comp-progression.js](dist/comp-progression.js) | Bàn theo cấp từng nhánh, giữ core và ngân sách đầu trận, gear holder, vào/ra, copy và nạp bàn vào editor. Bàn kết thúc giữ nguyên nguồn; trung gian là gợi ý biên soạn, không có tier riêng. |
| [comp-fit.js](dist/comp-fit.js) · [comp-fit.css](dist/comp-fit.css) | Công cụ Tìm bài phù hợp tại Xoay bài: đầu vào thế trận, số bản sao, Collab, 2–3 Ấn, người cầm đồ, đánh giá khung, roll targets và các nhánh xoay. Giữ tier gốc và phân biệt đánh giá với số liệu trận. |
| [artifact-picks-data.js](dist/artifact-picks-data.js) | 58 cặp Tạo Tác–tướng từ ảnh KaiKun TFT, gồm 25 tướng. Mỗi món là một lựa chọn riêng. Cặp có mẫu tốt hoặc bộ đồ từ bài nguồn được ưu tiên. Cặp có số liệu yếu vẫn hiện ghi chú tình huống ở hồ sơ tướng. Với tướng 1–3 vàng, chỉ ưu tiên mục từ ảnh khi bàn nhắm mốc 3★. Chọn đúng patch khi kiểm tra số liệu ở nguồn. Ở đợt cân bằng 08/12, Đại Bác Hải Tặc giảm tỷ lệ rơi vàng từ 33% còn 25% và Pháo Xương Cá được sửa lỗi chọn mục tiêu không thể bị nhắm. [Bài KaiKun TFT](https://www.facebook.com/kaikuntft/posts/1461854429445061) · [Bản vá Riot](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/) |
| [equipment-ui.js](dist/equipment-ui.js) · [item-detail-ui.css](dist/item-detail-ui.css) | Tooltip và hồ sơ trang bị dùng chung màu chỉ số, mô tả từ `ITEM_DETAILS` và công thức từ dữ liệu ghép đồ. Ưu tiên tướng đề xuất trong mẫu DataTFT, sau đó dùng gợi ý dựa trên đội hình và vai trò. Kiểm tra riêng mảnh đồ, đồ Ánh Sáng, Ấn và Tạo tác khi thay dữ liệu. |
| [beach-instruments.js](dist/beach-instruments.js) · [beach-instrument-data.js](dist/beach-instrument-data.js) | Bàn mẫu Beach Pop đặt một nhạc cụ ở mốc 3 và hai nhạc cụ từ mốc 5. Khi cập nhật bố cục, khớp toàn bộ tọa độ tướng và nhạc cụ với bàn gốc trên TFT Flow hoặc TFT Academy. Bàn thiếu dữ liệu gốc ghi vị trí gợi ý và ưu tiên ô trống kề chủ lực cùng tướng Beach Pop. Đối chiếu tên và hiệu ứng với [TFTraits](https://tftraits.com/traits/beach-pop) và [TFTClimb](https://www.tftclimb.com/en/cheatsheet/tft-beach-pop-instruments). Nhạc cụ nằm ở danh sách riêng, ngoài danh sách tướng và mã Team Planner. |
| [flow-conditions-data.js](dist/flow-conditions-data.js) · [detail-conditions.js](dist/detail-conditions.js) | Một điều kiện nối tới các đội hình qua đúng mã bài TFTFlow. Dữ liệu lưu tier gốc của nguồn, tier khi đủ điều kiện, người cầm, vòng chọn lõi, khung mở đầu và ví dụ khi nguồn cung cấp. |
| [dist/champion-data.js](dist/champion-data.js) · [dist/champion.css](dist/champion.css) | Hồ sơ tướng ghép theo ID, gồm tóm tắt kỹ năng tiếng Việt và 8 chỉ số cơ bản ở 1★. Hai dạng Akali có ID riêng. So [dữ liệu gốc và cơ chế](https://beta.tft.tools/info/units), [tên kỹ năng tiếng Việt](https://tactics.tools/vie/info/set-update) với bản vá Live của Riot. Dấu khóa trên ảnh lấy theo điều kiện mở trong dữ liệu tướng. |
| [unit-hint.js](dist/unit-hint.js) · [ảnh kỹ năng](dist/assets/abilities/) | Tooltip tướng dùng kỹ năng và chỉ số 1★ từ hồ sơ, tộc hệ theo ID và đồ trên bàn theo từng ngữ cảnh. Chạy `py tools/refresh_ability_icons.py` với Pillow để làm mới ảnh theo mã kỹ năng trong [bộ dữ liệu Mùa 19 của MetaTFT](https://data.metatft.com/lookups/TFTSet19_latest_vi_vn.json). |
| [preview-lineups.js](dist/preview-lineups.js) | Đội mở đầu và đồ theo dữ liệu `earlyComp` của [TFT Academy](https://tftacademy.com/tierlist/comps), hoặc đồ giữ hộ có nhãn gợi ý khi dùng bàn mở đầu khác. Khung Flex ở Xem nhanh chỉ hiện 1–2 lượt đổi giữ nòng cốt hoặc thêm 1 ô ở cấp 9. Đối chiếu chủ lực, tank có đồ, mốc hệ chính, nhịp chơi và điều kiện trước khi đưa một phương án vào khung. |
| [dist/patch-data.js](dist/patch-data.js) · [dist/patch-view.js](dist/patch-view.js) | `livePatch.version` là bản Live và `livePatch.metaVersion` là bản dữ liệu so tier đã đối chiếu. Lưu chỉ số trước/sau theo từng tướng, tộc hệ, trang bị và lõi. Khi nhập bản vá mới, đối chiếu lại hồ sơ tướng và phần mô tả sinh bởi `tools/refresh_item_details.py` cùng `tools/refresh_augment_effects.py`. |
| [dist/armory.js](dist/armory.js) · [dist/armory.css](dist/armory.css) | Ba khung Lõi, Ấn và Tạo tác, giao diện tra cứu, đồ thay thế, xu hướng và combo. |
| [dist/smeech.js](dist/smeech.js) | Tìm bàn mở, so sánh phương án và tính thao tác sau khi mua Smeech. |
| [dist/comp-groups.js](dist/comp-groups.js) | Gộp nhánh dùng chung khung dưới một mục danh sách. Mỗi nhánh giữ ID riêng, bàn, bộ đồ, tier, nguồn và lộ trình của nó. Thêm nhánh mới vào đây khi cùng carry, khung chuyển cấp hoặc điều kiện đã có. |
| [dist/academy.js](dist/academy.js) | Bàn mới đã đối chiếu, ghi chú tiếng Việt và danh sách nguồn của TFT Academy. Bản trang công khai `/tierlist/comps/19` chứa thông tin `compSlug`, `updated`, `tier`, `style`, `finalComp`, `levelUpUnits`. Khi đối chiếu roster, dùng ID tướng và số sao. Nhạc cụ Beach Pop và Tượng Quỷ có vị trí trên sân nhưng không chiếm ô tướng trong Team Planner. |
| [dist/patch-data.js](dist/patch-data.js) · [dist/datatft-data.js](dist/datatft-data.js) | Tóm tắt bản vá, đối chiếu tier đội hình, tier lõi và số liệu trang bị theo ảnh chụp phiên bản của nguồn. |
| [datatft-tips-data.js](dist/datatft-tips-data.js) · [tips.js](dist/tips.js) · [tips.css](dist/tips.css) | 45 tóm tắt mẹo TFT PC / Mùa 19, tìm kiếm không dấu theo tên Việt/Anh, lọc chủ đề và trạng thái, tooltip chủ thể, ngày nguồn sửa và link từng mục. Tự ghép mẹo vào trang đội hình theo tướng, đồ và lõi của nhánh hiện tại; tên tướng được kiểm tra riêng để tránh liên quan giả do trùng món. Thẻ dùng chung với thư viện. Giữ đường dẫn cũ `#meo/10`–`13` và `#meo/tuong-tac`. |
| [dist/item-details-data.js](dist/item-details-data.js) | Hiệu ứng, chỉ số, mảnh ghép và liên kết bản Ánh Sáng. Sinh bằng `python tools/refresh_item_details.py --input <lookup-vi.json>` từ lookup client Set 19. Đối chiếu các món vừa sửa trong ghi chú Riot và hiển thị nguồn tooltip nếu hai nơi ghi khác nhau. |
| [dist/team-planner-data.js](dist/team-planner-data.js) · [dist/team-planner.js](dist/team-planner.js) | Mã Team Planner theo ID tướng và kiểm tra mã nhập. Khi cập nhật, lấy `code` của từng `units[].apiName` từ lookup Set 19 rồi đối chiếu mã xuất của nguồn có cả hai dạng Akali. |
| [team-solver.js](dist/team-solver.js) · [team-tools.js](dist/team-tools.js) · [team-workbench.js](dist/team-workbench.js) · [team-modes.js](dist/team-modes.js) · [team-workbench.css](dist/team-workbench.css) · [collab-pool-data.js](dist/collab-pool-data.js) | Bộ ghép và các ràng buộc, đầu vào/bố cục chung, lộ trình Collab, màn mục tiêu và kết quả đa hệ. Danh sách nhóm Collab nhận 55 thành viên đã đối chiếu, kể cả năm tướng khóa hợp lệ; Sona có Collab riêng. Tìm nhiều khung carry/tank, so sánh, giữ bàn hiện tại, hiện thiếu điều kiện, quà mốc lõi và bàn sau khi mua Smeech. Kiểm tra số ô, hệ, tướng, Ấn, giá và vai trò. |
| [dist/index.html](dist/index.html) · [dist/style.css](dist/style.css) · [dist/ranks.css](dist/ranks.css) | Điểm vào website và bảng màu xếp hạng. S đỏ, A cam, B vàng, C xanh lá, D xám và X xanh ngọc cho bài có điều kiện. Viền chân dung trong bảng đồ trấn phái biểu thị giá tướng. |
| [dist/season-guide.css](dist/season-guide.css) · [Mẹo chơi](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#meo) · [Mở khóa](https://tft-prismatic-guide.caonhatlinh005.workers.dev/#mo-khoa) | Mẹo chia theo đầu, giữa và cuối trận. Bảng mở khóa tra được theo tên, điều kiện và giá tướng. Ảnh tiêu đề lấy từ bộ tướng mùa 19. Viền tiêu đề tôn trọng tùy chọn giảm chuyển động của trình duyệt. |
| [dist/assets](dist/assets) | Ảnh tướng trong `units/`, ảnh đồ trên bàn trong `items/`, ảnh tra cứu trong `reference/`, hình mùa và favicon ở gốc. |

Khi cập nhật mẫu Tạo Tác theo tướng, lưu số ván, hạng trung bình và Top 4 từ đúng dữ liệu. Cột 19.1c hiện dùng các cặp có từ 50 ván trong mẫu Tactics.tools Kim Cương trở lên ngày 09/12/2026. Dùng bộ lọc 3★ cho tướng 1–3 vàng và mọi mốc sao cho tướng 4 vàng. Mẫu này dùng để đối chiếu, còn thứ tự ưu tiên lấy từ bài nguồn hoặc mẫu 19.1b đủ lớn. [Ví dụ Jax 3★](https://tactics.tools/units/da_jax19/3) · [Ví dụ Graves](https://tactics.tools/units/da_graves19)

### Cập nhật DataTFT và kiểm tra mã đội hình

- **Mẹo:** đọc response công khai `POST https://api.datatft.com/team/findTips` với JSON `{"gamePlatform":1,"season":19}` và `Accept-Language: vn`, rồi so với [UI Mùa 19 PC](https://www.datatft.com/tip?lang=vn&season=19&platform=1). Lưu response ngoài repo. Chạy `python tools/refresh_datatft_tips.py --input <tips-pc-vn.json> --date DD/MM/YYYY`. Bản diễn giải và hash nội dung đã duyệt nằm trong [tools/data/datatft-tip-notes.json](tools/data/datatft-tip-notes.json); script dừng khi có ID mới hoặc mô tả nguồn đổi, yêu cầu kiểm tra trước khi ghi đè. `vipStatus` là nhãn bộ lọc công khai “Nhất Định Phải Học”, không phải nội dung cần đăng nhập. `updateTime` là ngày nguồn sửa, không phải ngày phát hành patch; không tự gắn mọi mẹo vào patch hiện tại. Không sao chép nguyên văn bản dịch máy lẫn Cờ Vàng với TFT Mobile.
- Mở Explorer, Đội hình, Trang bị và Tier lõi ở đúng mùa. Mẫu 08/12 dùng 19.1b bậc Ngọc Lục Bảo+, với 500.544 ván ở trang Trang bị và nền 499.912 ở trang Đội hình, lọc 5 ngày. Bảng lõi của DataTFT vẫn mang nhãn 19.1. Lưu response công khai `/team/list` và `/data/explore/list` khi trang tải. Lưu bảng lõi xác minh dạng `{"start":"… VERIFIED …","sections":[{"buttons":[["Tên lõi","URL ảnh"]]}]}` theo thứ tự S, A, B, C, D trong chế độ Tất cả. Cập nhật `COMP_MATCHES` khi bàn đối chiếu đổi, sau đó chạy `python tools/refresh_datatft_snapshot.py --teams <teams.json> --equipment <items.json> --augment-tiers <augment-tiers.json> --patch 19.1b --rank 'Ngọc Lục Bảo+' --augment-patch 19.1 --date 08/12/2026`.
- Số xuất hiện trên 8 người bằng số lần nguồn ghi nhận nhân 8 rồi chia cỡ mẫu. Với tối thiểu 1.000 lượt ghi nhận, tính hạng điều chỉnh bằng trung bình có trọng số giữa hạng của món và trung vị cùng loại, với trung vị mang trọng số 10.000. S là 20% đầu, A là 30% tiếp, B là 35% tiếp, C là nhóm còn lại. Các món thiếu mẫu dùng tier gợi ý của cẩm nang. Tier lõi lấy theo bảng DataTFT, Bạc/Vàng/Kim Cương là bậc lõi trong game.
- Khi chỉ làm mới thống kê đội hình, chạy `python tools/refresh_datatft_snapshot.py --teams <teams.json> --comps-only --patch 19.2 --rank 'Kim Cương+' --date 21/12/2026`. Mẫu đội hình có phiên bản, ngày, bậc rank và số ngày riêng trong dữ liệu.
- Khi chỉ làm mới đội hình/trang bị, dùng `--keep-augment-tiers` thay cho `--augment-tiers` để giữ nguyên tier lõi, `augmentPatch` và `augmentDate`. Lần 15/12 dùng `/team/list` với `version=19.1c, season=19, tier=diamond, time=5` và `/data/explore/list` với `version=19.1c, tier=diamond, filterTargetType=equip`, rồi chạy `python tools/refresh_datatft_snapshot.py --teams <teams.json> --equipment <items.json> --keep-augment-tiers --patch 19.1c --rank 'Kim Cương+' --date 15/12/2026`. Bỏ các record nhóm roster tự tổng hợp không có `heros`; không giữ thống kê của ID nguồn đã biến mất.
- Trong cẩm nang, mở bàn chính hoặc chọn một **Bàn Flex** rồi bấm **Sao chép mã đội hình**. Dán trong **Chuẩn bị đội hình → Nhập mã** của game. Mã gồm `02`, 10 ô ID ba ký tự đệm `000` và hậu tố `TFTSet19`. Mã chỉ chứa danh sách tướng. Mốc sao, trang bị, vị trí và bản sao Cặp Đôi Hoàn Cảnh xem trên bàn mẫu.
- Kiểm tra bộ ghép theo các chế độ Smeech, Thứ Hạng Tộc Hệ, Jazz và Collab. Smeech cần đủ 9 tộc/hệ thường ở cấp 9. Hai tướng K/DA 2★ đã đủ kích mốc 3. Đối với bàn ưu tiên đa hệ, khi số hệ ngang nhau, bộ ghép ưu tiên bàn dùng ít ô dư cho K/DA. Có thể chọn **Ép một mốc hệ** để nhắm K/DA 5 trở lên. Baron chiếm hai ô. Mở sơ đồ ở `#tra-cuu/toc-he` để kiểm tra các mốc, lọc giá và bấm ảnh vào hồ sơ tướng.
- Chế độ Collab xếp bàn chính theo mốc Collab, sức mạnh ước tính của chủ lực và tuyến trước, hệ hỗ trợ trực tiếp và tier tham khảo trong cẩm nang. Bộ ghép giữ tối thiểu một tank và một tướng gây sát thương. Bàn xoay kiểm tra từ 9 hệ thường và Jazz theo mốc đã chọn, thử ở cấp hiện tại rồi cấp 9 hoặc 10. Bộ ghép ưu tiên giữ tướng nhận đồ và hạn chế số quân phải thay. Kế hoạch Sona cấp 10 thử K/DA trước, đếm Sona ở 1★ và ghi quân thêm hoặc rút để giữ các mốc cần thiết. Đồ gợi ý hiện trên các quân nhận đồ của bàn. [Cơ chế Jazz và Producer](https://teamfighttactics.leagueoflegends.com/en-us/news/media/tft-set-19-prismatic-tour-overview/)
- Điểm người cầm đồ Collab: `5 × min(giá,5) + 1,5 × metaPower + max(giá−5,0) − khóa + 3 × tổng hai hệ chiến đấu tốt nhất`, mỗi hệ giới hạn hai bậc đóng góp. Collab, Heartsteel, Quản Lý và Cổ Phong không tăng điểm chiến đấu theo số hệ gốc. Điểm bàn nhấn carry ×2, tank ×1,7, carry phụ ×0,65, hỗ trợ, chất lượng quân và Jazz; vẫn áp hình phạt tướng đắt sớm và điều kiện thiếu. Đây là ước lượng để tìm hướng, không phải tier hoặc thống kê thắng trận.
- Đa dạng kết quả Collab: tìm cơ sở với beam 106, thử thêm tối đa mười carry với beam 36 cùng các tank thay thế với beam 30. Chọn tối đa số hướng yêu cầu, chỉ giữ cùng mức thiếu điều kiện và ít nhất 78% điểm tốt nhất; ưu tiên ít lặp tank/quân. Mặc định mỗi hướng có carry khác nhau và đổi ít nhất hai quân. Khi người dùng cố định carry, có thể giữ carry đó và đổi khung tank. Không tạo thêm bản yếu chỉ để đủ số lượng.
- Lộ trình tạm: cấp 4–5 tối đa một quân 3 vàng và không cần 4/5 vàng; cấp 6 tối đa một quân 4 vàng; cấp 7 tối đa hai quân 4 vàng, chưa cần 5 vàng. Không tự dùng tướng khóa trước cấp 7, trừ quân đã được nhập ở Bắt buộc có. Nếu ép Collab sớm làm thiếu vai trò, thử giữ máu trước khi đủ Collab. Đồ đầu trận chỉ hướng tới carry/tank, đến cấp 7 mới thêm đồ carry phụ. Bàn cấp 9 từ mục tiêu cấp 8 trở lên phải giữ carry/tank; nhánh Jazz/Sona không được bỏ hai người cầm đồ này chỉ để đủ mốc.
- Ngân sách bàn đích: Dễ kiếm tối đa 4 quân 4 vàng và 0 quân 5 vàng; Cân bằng 5 và 1; Cap cao 10 và 3. Người dùng vẫn có thể sửa giới hạn trong Tùy chỉnh thêm. Đổi điều kiện hủy worker và kết quả cũ, không tự ghép lại giữa lúc nhập tên. Khi cập nhật thuật toán, chạy `tools/version_assets.py`; worker dùng đúng query phiên bản từ thẻ script của trang.
- Ba chế độ đa hệ: điểm số lấy `65 × min(số hệ, mốc yêu cầu hoặc 9) + 0,35 × điểm nối hệ + 0,65 × điểm chiến đấu`; ưu tiên Chất lượng tướng dùng hệ số chiến đấu 1,1. Điều kiện thiếu luôn xếp trước điểm số. Bàn hiện tại có trọng số giữ quân; chế độ Ít đổi quân ưu tiên số quân giữ trước khi xét sức mạnh. Thử tối đa tám hạt giống carry cùng tank, giữ cùng mức thiếu và ít nhất 86% điểm tốt nhất rồi giảm lặp khung. Đây là tìm kiếm có giới hạn, không phải cam kết bàn mạnh nhất toàn cục hoặc tier mới.
- Mở Smeech mặc định cấp 9, Jazz 2, tối đa hai quân 5 vàng+. Các nút ngân sách của chế độ này lần lượt giới hạn quân 5 vàng+ ở 1/2/4, để tính cả Smeech ở bàn sau. Hàm sau mở thử rút một quân ngoài carry/tank/Bắt buộc có, thêm Smeech và giữ Jazz; không có bàn hợp lệ thì để trống bước sau và giải thích cần nới ràng buộc. Bàn trước không bao giờ chứa Smeech, kể cả người dùng nhập tên trực tiếp. `current` chỉ dùng làm nền so số quân đổi; `carry` và `required` vẫn được giữ cứng.

### Làm mới dữ liệu chi tiết đội hình

Ở bản PBE 19.1 ngày 01/12/2026, 28 trong 60 bài có trang TFTFlow khớp trực tiếp. Các trang này cung cấp 317 bộ đồ cho 89 cặp đội hình–tướng. Bảng điều kiện giữ 162 điều kiện tương ứng 490 liên kết tới bài trong cẩm nang. Đây là số đối chiếu của lần ghi nhận này. Khi thêm bài hoặc đổi patch, hãy kiểm tra các mục tăng, giảm và bị xóa.

1. Cập nhật danh sách, URL nguồn, roster và vị trí trong `dist/data.js`; cập nhật danh mục đồ/lõi và ảnh mới trước khi sinh các tệp phụ thuộc. Bản đồ, đồ mặc định/BIS và biến thể đều phải khớp đúng phiên bản của bài. Đối chiếu từng cặp thành phần với bảng công thức Set 19. [Bài TFTFlow mẫu](https://tftflow.com/composition/set19/senna-reroll-4) · [Điều kiện Set 19](https://tftflow.com/conditions/set19) · [Công thức và hình mảnh đồ](https://beta.tft.tools/info/items)
2. Chạy các lệnh sau từ gốc repo trong PowerShell. Hai script Python dùng Beautiful Soup. Script Node dùng Node.js 20 trở lên và jsdom. Bước cài thư viện chỉ cần thực hiện trên máy dùng để cập nhật. Thư mục tạm mới cho mỗi lần quét giúp ba script đọc cùng bản HTML và tránh dùng trang đã lưu từ patch cũ.

```powershell
py -m pip install beautifulsoup4
$tftTools = Join-Path ([System.IO.Path]::GetTempPath()) "prismatic-playbook-tools"
npm install --prefix $tftTools --no-save --package-lock=false jsdom@26
$env:NODE_PATH = Join-Path $tftTools "node_modules"
$tftCache = Join-Path ([System.IO.Path]::GetTempPath()) ("tft-set19-" + [guid]::NewGuid())
py tools/refresh_comp_details.py --cache $tftCache
py tools/refresh_comp_loadouts.py --cache $tftCache
node tools/refresh_flow_conditions.cjs --cache $tftCache
```

3. Đọc diff của ba tệp dữ liệu vừa sinh. Mở một bài có nguồn và đối chiếu đội mở đầu, quân thay thế, món trấn phái, công thức và tier điều kiện. Ở 19.1b, TFT Flow xếp bàn Senna–Amumu B ở điều kiện thường, S khi có Chùy Bạch Ngân và S+ khi có Đại Bác Hải Tặc. Điều kiện được gắn theo đường dẫn nguồn rồi ánh xạ sang ID của đúng bàn trong cẩm nang. Với các bài biên soạn ở `expansion.js`, kiểm tra bàn, nhịp chơi, nguồn gốc tier và đồ thay thế trong dữ liệu tiếng Việt.
4. Trong trình duyệt, thử đường dẫn trực tiếp `#doi-hinh/<id>`, chọn hệ trên bàn, đổi tướng ở cột trang bị và bấm vào món đồ. Từ `#tra-cuu/dieu-kien`, tìm một điều kiện rồi mở bài tương ứng. Dùng nút Quay lại của trình duyệt để kiểm tra lối về màn trước. Thử một bài có Smeech và một bài biên soạn để kiểm tra cả hai kiểu dữ liệu.

Mã sinh dữ liệu theo thứ tự chạy. [Biến thể và lõi](tools/refresh_comp_details.py) · [Build và công thức](tools/refresh_comp_loadouts.py) · [Điều kiện mạnh](tools/refresh_flow_conditions.cjs)

### ID, bố cục và nội dung bài

- **Một ID cho một biến thể chơi được.** Roster dùng `unit`, `position`, `items`, `star` nếu có dữ liệu và `role` nếu nguồn mô tả. Mỗi vị trí bàn là ô 0–27. Hàng 0–6 là hàng đầu, hàng 21–27 là hàng cuối. Với bản ghi dạng chuỗi, mỗi cụm là `TênTướng@vịTrí:Đồ1,Đồ2` và các cụm ngăn bởi dấu `|`. Tên tướng và ID món phải khớp dữ liệu mà hàm phân giải đang dùng.
- **Guide tiếng Việt dùng một dòng theo ID.** Thứ tự hiện tại là `id~tiêu đề~loại sát thương~carry1|carry2~tín hiệu~đầu trận~giữa trận~cuối trận~lưu ý~pivot1|pivot2~điều kiện`. Các trường pivot là ID đội hình. Kiểm tra cả nội dung, ảnh và đích liên kết khi thêm, đổi tên hay bỏ bài.
- **Tín hiệu vào bài và nhịp trận.** Ghi tướng/đồ sớm, cấp roll và dấu hiệu nên xoay. Nêu ai giữ đồ, ai là carry, tank, tướng cần mở, mốc lên cấp, ô thêm ở cấp 9/10, và thứ tự ưu tiên đồ. Những bài chơi được từ nhiều bộ đồ nên có lý do thay món cụ thể.
- **Mục tiêu sao.** `strategies.reroll[id]` có nhóm ưu tiên 3★ và nhóm đuổi khi gần đủ bản sao, đều dùng tên tướng ngăn bởi `|`. `compStars()` đối chiếu đội hình thật và đánh dấu 2★ cho các chủ lực và tank quan trọng còn lại. `teamBoard()` dùng mục tiêu chính, mốc nâng 2★ hoặc số sao trong roster để tính các mốc hiện trên bàn.
- **Gợi ý theo nguồn.** Bản ghi điều kiện có `kind` và `name`. Hàng gợi ý xoay có dạng `kind~name~giải thích~id1|id2`. Cùng một món ở nhiều bài được gom theo khóa loại + tên chuẩn hóa. Thay đổi alias, nhóm đồ hay tên hiển thị cần xong cả tìm kiếm Anh–Việt và liên kết mở đúng món.
- **Tra cứu và combo.** Ưu tiên bộ đồ hợp vai trò hoặc được dùng trong bàn có nguồn. Phân biệt trong UI giữa món có trên bàn mẫu, điểm hợp từ combo, đồ thay thế, mốc hệ và gợi ý theo vai trò. Với Ấn, xác minh có mốc cộng thêm và tướng cầm chưa có hệ đó. Combo ghi lý do, điều kiện và bài liên quan, kèm một nguồn cụ thể.
- **Ảnh.** Chân dung vuông dùng `image.icon` trong [Riot Data Dragon](https://developer.riotgames.com/docs/tft), lưu theo ID tướng ở `dist/assets/avatars/`. Chạy `py tools/refresh_unit_avatars.py --version 16.24.1` với Pillow để tạo lại bộ Mùa 19. Khi thêm tướng, kiểm tra phiên bản CDN có đủ ID trong `dist/data.js` rồi cập nhật ảnh. Ảnh toàn cảnh nằm trong `dist/assets/splashes/`. Đối chiếu ảnh lõi tại [TFT Flow](https://tftflow.com/augments/set19). Hình sân khấu và hậu trường được dựng riêng theo chủ đề [Nhạc Hội Muôn Màu](https://teamfighttactics.leagueoflegends.com/vi-vn/news/media/tft-set-19-prismatic-tour-overview/). Phông Playfair Display và Be Vietnam Pro được lưu cục bộ cùng giấy phép trong `dist/assets/fonts/`.

## Công thức đang dùng

### Tier đội hình và xếp kết quả xoay bài

- **Tier hiển thị** lấy `tierAdjustments[id]` khi có, mặc định lấy tier gốc của record. Thẻ chi tiết giữ dấu vết `baseTier`, trần có điều kiện `ceiling` và `sourceRank` cho nhánh được đối chiếu. Xếp S → A → B → C → D. Nếu đồng tier, bài nguồn đứng trước bài tự biên soạn, sau đó theo tên.
- Ở chế độ **Theo tier**, đội hình có trường `requirement` nằm trong hàng X và mang huy hiệu nhỏ ghi tier của bài. Mỗi đội hình xuất hiện một lần. Bộ lọc theo chữ S–D vẫn tìm cả các bài thuộc tier đó trong hàng X.
- Với lựa chọn hiện có, gọi `C` là số món/lõi/ấn đã chọn và `H` là số lựa chọn có liên kết tới bài. Mặc định hiện bài có `H > 0`. Khi bật **Khớp toàn bộ**, cần `H = C`. Sắp theo `H` giảm dần rồi dùng thứ tự tier đội hình và tên như trên.
- Khi cập nhật tier, ghi rõ yếu tố thay đổi và nguồn. Ví dụ hạ A xuống B khi nerf làm bài ít ổn định ở cấp roll, hoặc đổi bộ đồ và giữ nguyên tier khi vẫn đạt sức mạnh tương tự. Một tier “trần” cần ghi đủ điều kiện giúp với tới trần đó.

### Tier đồ, lõi, tạo tác và ấn

Gọi `N` là số đội hình duy nhất liên kết trực tiếp với mục trong cẩm nang. Gọi `A` là số trong `N` có tier đội hình S hoặc A. Áp dụng từ trên xuống.

| Tier | Điều kiện |
| --- | --- |
| S | `N >= 6` và `A >= 2`. |
| A | `N >= 3` hoặc `A >= 1`. |
| B | Có ít nhất một bài liên kết hoặc có ít nhất một tướng được gợi ý. |
| Chưa xếp | Chưa có mối liên kết để xếp hạng. Vẫn tra được tên, ảnh và bậc lõi khi có. |

Tier này đo **mức độ hữu dụng trong danh mục cẩm nang**. Bạc, Vàng và Kim Cương biểu thị bậc lõi trong game. Nếu dùng tỷ lệ top 4, tỷ lệ thắng hay thứ hạng trung bình từ thống kê trận để biên soạn, ghi cỡ mẫu và nguồn bên cạnh số liệu.

### Trang bị trấn phái và biểu đồ xu hướng

- **Chọn bộ đồ.** Dùng build cụ thể đã biên soạn trong `signatures` nếu có. Nếu lấy từ bàn mẫu, ưu tiên bộ có nhiều món và đội hình đáng tham khảo hơn. Điểm hiện tại là `10 × số món + 4 × (4 − hạng số của bài) + 10 nếu là chủ lực + 2 × số đồ ghép`, với S=0, A=1, B=2, C=3, D=4. Khi thiếu bộ mẫu, bổ sung theo vai trò.
- **Đồ thay thế.** Dùng ngoại lệ đã ghi cho tướng trước. Khi suy theo nhóm, xét mục đích của ô như năng lượng, chống sốc, hồi phục, tốc đánh, sát thương hay hiệu ứng giảm giáp/kháng phép/hồi máu. Ví dụ Thủy Ngân giúp Mordekaiser giữ nhịp khi sợ khống chế. Bóng Tối có ích khi nguy cơ chính là bị dồn chết. [Build Mordekaiser](https://tftflow.com/champions/set19/mordekaiser)
- **Tướng dùng tốt một món.** Sắp theo grade gợi ý, rồi combo, số bài liên kết và tên. Đồ Ánh Sáng có thể kế thừa ngữ cảnh từ món thường tương ứng. Phần gợi ý ấn còn xét mức hệ sẽ đạt khi đặt ấn lên một tướng trong bài mẫu.
- **Xu hướng trong cẩm nang.** Mỗi tướng đếm số đội hình mẫu chứa tướng đó. Mỗi món, ấn, tạo tác hoặc lõi đếm số bài liên kết. Chiều dài thanh là `100 × số bài khớp / tổng số bài`. Giữ đúng tên và mẫu số khi số bài thay đổi.

### Tính mốc hệ và bàn mở Smeech

1. Kích thước bàn bằng tổng số ô của tướng. Baron chiếm 2 ô, các quân thông thường chiếm 1 trong dữ liệu tại mốc bàn giao. Số ô và tính khả dụng theo cấp phải được đối chiếu khi patch đổi.
2. Mỗi tướng đóng góp một lần cho từng hệ gốc, hệ từ Ấn hoặc Collab đang chọn. Với K/DA, mức đóng góp tính theo số sao của tướng. Một hệ kích ở mốc cao nhất mà số đếm đã chạm. Số hệ để mở Smeech là số **hệ thường khác nhau có ít nhất một mốc đang kích**. Hệ riêng của tướng không được đưa vào số đếm này.
3. Cấu hình tại mốc bàn giao cần **9 hệ ở cấp 9**. Bàn trước khi mở chứa tối đa 9 ô và chưa có Smeech. Giữ carry chính, carry phụ có ít nhất 2 món nếu phù hợp và tank chính. Khi bàn gốc có hai tank hợp lệ trở lên, giữ ít nhất hai tank trên bàn tạm. Ưu tiên quân thêm vào có thể mua mà không cần mở nhiệm vụ mới.
4. Bộ tìm ưu tiên **ít quân gốc phải cất trước**, sau đó **ít quân tạm phải thêm**. Với các bàn ngang nhau, chấm theo đồ và vai trò nòng cốt giữ lại, mốc hệ còn hoạt động, giá và số sao yêu cầu. Hàm `scoreUnlockBoard()` cho Jazz trọng số 5, hệ thường khác 2. Mỗi hệ còn kích cộng trọng số và `0,3 × min(mốc hiện tại, mốc gốc)`. Mất hệ thì trừ trọng số. Mỗi quân cất trừ giá và `5 × số món đang cầm`. Nếu là chủ lực, trừ thêm `18 − 2 × vị trí trong danh sách chủ lực`, tính từ 0. Mỗi quân tạm thêm được cộng 1 nếu là tank, cộng 1 nếu giá từ 2 đến 4 và trừ 2 nếu giá 5. Trừ thêm 2 cho mỗi quân cần hơn 1★. Dữ liệu bàn tạm hiện có thể nâng 1 tướng K/DA lên 2★ khi chỉ thiếu đúng một sao để kích hệ thứ 9.
5. Đối chiếu cả phương án có và không có Ấn nếu bài hỗ trợ. Ghi rõ quân thêm/cất, sao cần nâng và Ấn cần gắn. Sau khi thêm Smeech, tính lại bàn trong giới hạn cấp. Nếu dư ô, giữ các quân được bảo vệ và xét cất quân có điểm nhỏ nhất theo `50 nếu là chủ lực + 10 × số món + giá − số hệ còn kích sau khi cất`. Nêu riêng quân chỉ vào ở cấp hoặc điều kiện sau. Khi patch đổi mốc, cập nhật `requiredTraits`, giới hạn cấp cần thiết, nội dung nhiệm vụ, preset, phép thử và UI đồng thời.

### Ca cụ thể để rà lại mỗi khi dữ liệu thay đổi

| Ca | Điểm cần đối chiếu |
| --- | --- |
| Jhin Cổ Điển Jazz | Phương án mốc bàn giao giữ 8 quân, thêm Senna để mở, rồi thay Senna bằng Smeech. Kiểm tra cả số hệ trước mua lẫn bàn sau mua. |
| Jinx Mel Jazz và Jinx Jazz 3 Ấn | Giữ nòng cốt Jinx/Mel. Kiểm tra đúng quân cầm Ấn và nhánh không có Ấn, có thể dùng Shyvana hoặc Elise theo bản hiện tại. |
| Seraphine | Ví dụ yêu cầu 4 lượt làm mới trước vòng đi chợ 2-4 tại mốc bàn giao. Mẹo cần cùng một thời hạn ở guide và mục Mở khóa. |
| Ngộ Không, Xayah và Cổ Phong | Bày Xayah để tích điều kiện. Bài cấp 8 dùng Ngộ Không làm tank và Xayah carry. Xem tiến độ Janna/Lee Sin khi chuyển cấp 9. [Bài Cổ Phong](https://tftflow.com/composition/set19/gu-feng) |
| Rakan | Mốc bàn giao yêu cầu hoàn thành chuỗi 4 thắng và chuỗi 3 thua ở cấp 8 trở lên. Kiểm tra cách tính của client khi tooltip khác nhau. Combo dựa trên loại đồ nào được phân thân sao chép và vị trí Biên Đạo. [Hồ sơ Rakan](https://tftflow.com/champions/set19/rakan) |
| Baron, còn gọi “3ron” | Tại mốc bàn giao, mở bằng 5 nhạc cụ và 60.000 sát thương từ Malzahar mạnh nhất. Baron dùng 2 ô. Bàn mẫu cấp 9 đạt 5 Phi Thường nhờ Baron cầm Ấn cùng 4 tướng Phi Thường gốc. Combo có Kính Nhắm Ma Pháp và Mũ Thích Nghi để tận dụng hất tung và nhịp tung chiêu. [Build Baron](https://tftflow.com/champions/set19/baron-nashor) |

## Kiểm tra khi hoàn tất

Kiểm tra thay đổi theo đúng phần vừa cập nhật. Mục “cập nhật” toàn bộ cần rà tất cả màn chính. Chạy từ thư mục repo bằng PowerShell.

~~~powershell
Get-ChildItem -LiteralPath dist -Filter '*.js' -File | ForEach-Object {
    node --check $_.FullName
    if ($LASTEXITCODE -ne 0) { throw "Lỗi cú pháp ở $($_.Name)" }
}
git diff --check
~~~

- Kiểm tra các mã đội hình, vị trí và tướng trên từng bàn, các ô đồ, số ô thật, bậc lõi và ảnh. Mở các nguồn dùng cho thay đổi mới. Xác nhận mỗi ID được tham chiếu ở hướng xoay, gợi ý món, ví dụ mặc định, combo, danh sách yêu thích hoặc preset vẫn có đích hợp lệ.
- Nếu cần preview qua HTTP, chạy `py -m http.server 5372 --bind 127.0.0.1 --directory dist`, mở [preview cục bộ](http://127.0.0.1:5372/) rồi dừng server kiểm thử khi xong. Bản `dist/index.html` cũng có thể mở trực tiếp với các ảnh đã lưu trong repo.
- Thử lọc tướng, tier, nguồn và bậc lõi. Mở một bài reroll để kiểm tra 3★ và một bài lên cấp để kiểm tra 2★. Bấm từ tướng đến món và từ món về tướng. Kiểm tra các vùng Lõi/Ấn/Tạo tác, đồ thay thế và combo mới.
- Với các bài Smeech bị đổi, xác minh số hệ trước mở, quân cần có sao/ấn, số ô, danh sách vào/ra sau mua và **Thử bàn này**. Sau đó thử ít nhất một bài cũ để tránh hồi quy bộ tính.
- Cập nhật nhãn patch và ngày tại phần có dữ liệu mới, đồng thời ghi rõ mục nào còn dựa vào mốc cũ. Tóm tắt số bài thêm, sửa, hạ tier, rút và kết quả kiểm tra. Đối chiếu trạng thái Git với mục tiêu người dùng đã yêu cầu.

## Danh mục link theo đội hình

Danh mục dưới đây lấy từ `entries`, `extra`, `sourceRefs` và `socialSources`. Khi cập nhật, ghi nguồn mới vào các record đó và đồng bộ các hàng bị thay đổi ở đây. Nguồn mở được đến đúng bài giúp kiểm tra build nhanh hơn một trang tier tổng.

<details>
<summary>Xem nguồn của 62 đội hình</summary>

<!-- BEGIN TFT COMP SOURCES -->

| Mã đội hình | Tên trong cẩm nang | Nguồn |
| --- | --- | --- |
| `senna-reroll-4` | Senna · True Damage reroll | [TFT Flow](https://tftflow.com/composition/set19/senna-reroll-4) |
| `double-trouble-flex` | Cặp Đôi Hoàn Cảnh · Flex 3 vàng | Nâng Tầm TFT (ảnh người dùng gửi) · [TFT Flow](https://tftflow.com/line-selection/set19) · [Ghi chú 19.1 của Riot](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/) · [Raptor · Malz và Amumu](https://docs.google.com/spreadsheets/d/1TpYTJGaT2wCZmW0s3x1n8RYyLsVdE72qdilO5FklPms/edit#gid=0&range=D16:L16) |
| `beach-pop` | Graves · Zac Beach Pop | [TFT Flow](https://tftflow.com/composition/set19/beach-pop) |
| `zeri-fast-9` | Zeri · Fast 9 | [TFT Flow](https://tftflow.com/composition/set19/zeri-fast-9) |
| `dig-on-this-jazz` | Lucian · Bard Jazz với lõi Tận Hưởng Nào. Roll cấp 7 cho Lucian, Galio và Bard. | [La Casita 19.2b](https://lacasitadeltft.com/en/tierlist/comps/19/dig-on-this-jazz) · [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-dig-on-this-jazz) · [TFT Flex · Illaoi và Yuumi](https://tftflex.com/vi/meta/set-19/lucian-bard-jazz) |
| `punch-line-sett` | Sett · Cú Chốt. Roll 5 cho Sett 3★. Bàn 8 gồm 7 Heartsteel + Leona theo ảnh TFT Academy. Thêm Nunu ở cấp 9 để bật Hát Chính. | [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-punch-line-sett) · [OP.GG · Mẫu 19.1c](https://op.gg/tft/meta-trends/comps?deckId=19c43bdfd1320ff6316d916db15712a3&region=global&runId=20261209T110705Z&tier=PLATINUM%2B&version=set19-v44&window=72) · [TFT Flow](https://tftflow.com/composition/set19/punch-line-sett) |
| `choreographer-ahri` | Ahri · Biên đạo | [TFT Flow](https://tftflow.com/composition/set19/choreographer-ahri) |
| `renata-bodyguards` | Jax · Renata Vệ Sĩ | [TFT Flow](https://tftflow.com/composition/set19/renata-bodyguards) · [Douyin · 奇怪的双人路](https://www.douyin.com/video/7710625195429481769) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-shuangrenlu-set19-pbe-12-comps) · [TFT Coach 19.2](https://tftcoach.com/comps/bodyguard-renata-glasc) |
| `dancin-n-prancin-lillia` | Lillia · Lõi anh hùng | [TFT Flow](https://tftflow.com/composition/set19/dancin-n-prancin-lillia) |
| `k-da-reroll` | Neeko · K/DA reroll | [TFT Flow](https://tftflow.com/composition/set19/k-da-reroll) |
| `bite-marks-elise` | Elise · Vết Cắn | [TFT Flow](https://tftflow.com/composition/set19/bite-marks-elise) |
| `classical-jhin` | Jhin · Cổ Điển Jazz | [TFT Flow](https://tftflow.com/composition/set19/classical-jhin) · [X · Shikamemadoka · SBI](https://x.com/shikamemadokaa/status/2125823625689502018) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-27) · [YouTube · Broseph](https://www.youtube.com/watch?v=Ktq7lylkP44) · [Bản ghi đối chiếu](https://toongchadaily.com/v/brosephtech-set-19-pbe-comp-guide) |
| `ionic-jazz` | Jinx · Mel Jazz | [TFT Flow](https://tftflow.com/composition/set19/ionic-jazz) · [X · Shikamemadoka · SBI](https://x.com/shikamemadokaa/status/2125823625689502018) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-27) |
| `draven-viego` | Draven · Viego Pentakill | [TFT Flow](https://tftflow.com/composition/set19/draven-viego) · [X · koyuiTFT · Asholley](https://x.com/asholley1015/status/2125311524319404500) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-25) |
| `emo-slayers` | Viego · Briar Đồ Tể | [TFT Flow](https://tftflow.com/composition/set19/emo-slayers) |
| `illbeats-draven` | Draven · Kai’Sa Illbeats | [TFT Flow](https://tftflow.com/composition/set19/illbeats-draven) |
| `encore-ezreal` | Ezreal · Encore | [TFT Flow](https://tftflow.com/composition/set19/encore-ezreal) · [Bilibili · Huaxi Jingjie](https://www.bilibili.com/video/BV1gMyozgE5T) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-25) |
| `axe-crescendo-olaf` | Olaf · Lõi rìu | [TFT Flow](https://tftflow.com/composition/set19/axe-crescendo-olaf) |
| `alistar-aurora` | Aurora · Alistar | [TFT Flow](https://tftflow.com/composition/set19/alistar-aurora) |
| `malzahar-reroll-3` | Malzahar · Phi Thường | [TFT Flow](https://tftflow.com/composition/set19/malzahar-reroll-3) |
| `hyperpop-reroll` | Ziggs · Hyperpop reroll | [TFT Flow](https://tftflow.com/composition/set19/hyperpop-reroll) · [TapTap · Cộng đồng TFT Trung Quốc](https://www.taptap.cn/moment/876029578605235297) · [Douyin · 奇怪的双人路](https://www.douyin.com/video/7710625195429481769) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-shuangrenlu-set19-pbe-12-comps) |
| `hes-electric-kennen` | Kennen · Lõi anh hùng | [TFT Flow](https://tftflow.com/composition/set19/hes-electric-kennen) |
| `ionic-spark` | Jinx · Gwen Ionic Spark | [TFT Flow](https://tftflow.com/composition/set19/ionic-spark) |
| `gu-feng` | Xayah – Ngộ Không · Cổ Phong | [TFT Flow](https://tftflow.com/composition/set19/gu-feng) · [X · Shikamemadoka · SBI](https://x.com/shikamemadokaa/status/2125823625689502018) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-27) · [Douyin · 奇怪的双人路](https://www.douyin.com/video/7710625195429481769) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-shuangrenlu-set19-pbe-12-comps) |
| `rock` | Vayne · Pyke Rock | [TFT Flow](https://tftflow.com/composition/set19/rock) |
| `trickshot-draven` | Draven · Xạ Thuật Sư | [TFT Flow](https://tftflow.com/composition/set19/trickshot-draven) |
| `lifeguard-on-duty-renekton` | Renekton · Cứu Hộ Sẵn Sàng | [TFT Flow](https://tftflow.com/composition/set19/lifeguard-on-duty-renekton) |
| `jazz-kayle` | Kayle · Yorick Jazz | [TFT Flow](https://tftflow.com/composition/set19/jazz-kayle) · [YouTube · Broseph](https://www.youtube.com/watch?v=Ktq7lylkP44) · [Bản ghi đối chiếu](https://toongchadaily.com/v/brosephtech-set-19-pbe-comp-guide) |
| `pentakill` | Mordekaiser · Kayle Pentakill, hai bàn cấp 8 và hướng lên cấp 9 | [TFT Flow](https://tftflow.com/composition/set19/pentakill) · [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-pentakayle) · [Build Mordekaiser](https://tftflow.com/champions/set19/mordekaiser) |
| `tibbers-i-cant-see-the-stage` | Annie · Tibbers · Lõi anh hùng. Bàn chính 7 Ionic Spark, bàn phụ 5 Ionic Spark. Điều kiện Tibbers theo lõi ghi ở `PLAYBOOK.flowBoards`. | [OP.GG · 7 Ionic Spark 19.1c](https://op.gg/tft/meta-trends/comps?deckId=87233e6359a3ceeb8fc7b331f4bb05d9&region=global&runId=20261209T090628Z&tier=PLATINUM%2B&version=set19-v44&window=72) · [TFT Flow · 5 Ionic Spark](https://tftflow.com/composition/set19/tibbers-i-cant-see-the-stage) · [Mobalytics · Tiến trình cấp](https://mobalytics.gg/tft/comps-guide/annie-hero-augment-3MH9MhwH596Gwy2uwjQgJTong7d) |
| `hyperpop-fast-10` | Teemo · Hyperpop Fast 10 | [TFT Flow](https://tftflow.com/tables/set19/hyperpop) |
| `jazz-3-an` | Jinx · Jazz 3 Ấn | [TFT Flow](https://tftflow.com/composition/set19/ionic-jazz) |
| `true-damage` | Akali · True Damage | [Riot Games](https://teamfighttactics.leagueoflegends.com/vi-vn/news/media/tft-set-19-prismatic-tour-overview/) |
| `heartsteel-flex` | Aphelios · 7 Heartsteel. Cấp 9 thêm Dr. Mundo, hoặc thêm Rell nếu có Ấn cho Nunu & Willump thay Ezreal. | [LUM.GG · Rank 19.2](https://lum.gg/tft/team/aphelios-heartsteel) · [OP.GG KR · devote#KR1](https://op.gg/tft/summoners/kr/devote-KR1) · [OP.GG TW · ding#JTHG](https://op.gg/tft/summoners/tw/ding-JTHG) |
| `cn-mel-arcanist` | Mel · 4 Pháp Sư Cổ Điển | [Douyin · 奇怪的双人路](https://www.douyin.com/video/7710625195429481769) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-shuangrenlu-set19-pbe-12-comps) |
| `cn-true-heartsteel` | Yasuo · Yone 5 True Damage | [Douyin · Yunchan Liuhuanghuo](https://www.douyin.com/video/7710211365666901290) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-yunchan-liuhuanghuo-set19-pbe-strong-comps) |
| `cn-hyper-singer` | Ziggs · Teemo 4 Hát Chính | [TapTap · Cộng đồng TFT Trung Quốc](https://www.taptap.cn/moment/876029578605235297) |
| `cn-gu-feng-jazz` | Xayah · Cổ Phong Jazz | [Douyin · Yunchan Liuhuanghuo](https://www.douyin.com/video/7710211365666901290) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-yunchan-liuhuanghuo-set19-pbe-strong-comps) |
| `broseph-vayne` | Vayne · Mel Rock Jazz | [YouTube · Broseph](https://www.youtube.com/watch?v=Ktq7lylkP44) · [Bản ghi đối chiếu](https://toongchadaily.com/v/brosephtech-set-19-pbe-comp-guide) |
| `broseph-aurora` | Aurora · Locke bắn tuyến sau | [X · Broseph · TFTCoaching](https://x.com/TFTCoachingcom/status/2126405707335598552) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-28) · [YouTube · Broseph](https://www.youtube.com/watch?v=Ktq7lylkP44) · [Bản ghi đối chiếu](https://toongchadaily.com/v/brosephtech-set-19-pbe-comp-guide) |
| `malou-ahri` | Ahri · Yuumi Jazz. Bàn chuẩn giữ Garen, Lucian, Yuumi và Illaoi với Smeech. Flex đổi Yuumi sang Nidalee, Illaoi sang Nunu, Lucian sang Mundo khi bàn ổn. | [TFT Flow · Cách mở Smeech](https://tftflow.com/composition/set19/choreographer-ahri) · [Bàn gốc](https://x.com/shikamemadokaa/status/2125823625689502018) |
| `classic-vladimir` | Vladimir · Zeri Jazz | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/classic-vladimir) · [X · Wasian · Clement Chu](https://x.com/ClementKChu/status/2127136774304735300) · [Bản ghi đối chiếu](https://toongchadaily.com/x/2026-11-30) |
| `rb-jazz-mel-locke-duo` | Locke · Aurora Jazz R&B | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/rb-jazz-mel-locke-duo) |
| `full-tanky-malzahar` | Malzahar · Dàn Dũng Sĩ | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/full-tanky-malzahar) |
| `kda-flex-duo` | Ahri · Mel song chủ lực | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/kda-flex-duo) |
| `juggernaut-graves` | Graves · Zac Dũng Sĩ | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/juggernaut-graves) · [Douyin · 奇怪的双人路](https://www.douyin.com/video/7710625195429481769) · [Bản ghi đối chiếu](https://toongchadaily.com/v/douyin-shuangrenlu-set19-pbe-12-comps) |
| `bardxophone` | Bard · Amumu reroll | [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-sad-sax) · [LUM.GG](https://lum.gg/tft/team/bard-jazz) |
| `jhin-on-the-beach` | Jhin · Beach Pop | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/jhin-on-the-beach) |
| `juggernatu-is-back` | Yuumi · Taliyah Dũng Sĩ | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/juggernatu-is-back) |
| `legendary-nidalee-flex` | Nidalee · AP Fast 9 | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/legendary-nidalee-flex) |
| `legendary-aphelios` | Aphelios · Vi Fast 9 | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/legendary-aphelios) |
| `aphelios-choreographer` | Aphelios · Biên Đạo Fast 9. Hai bàn cấp 8 theo ảnh người dùng, cấp 9 thêm Nidalee. | [tftup 19.2](https://tftup.com/zh-CN/meta-comps-tier-list/manager-aphelios-a769e9ca2a4f) · [Điều kiện mở khóa](https://tft.ninja/sets/19/units/aphelios) |
| `camille` | Camille · Karthus Collab | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/camille) |
| `good-collab-karthus` | Karthus · Zoe Pháp Sư | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/good-collab-karthus) |
| `illbeats-ashe` | Ashe · Illaoi Illbeats | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/illbeats-ashe) |
| `im-a-dj` | Sona · Smeech cấp 10 | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/im-a-dj) |
| `special-qiyana-rng` | Qiyana · Samira Ngoại Đạo | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/special-qiyana-rng) |
| `academy-samira-qiyana` | Qiyana · Evelynn Ngoại Đạo | [TFT Flow](https://tftflow.com/composition/set19/renegade-reroll) · [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-samira-qiyana) |
| `edm-jax` | Jax · Seraphine EDM | [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-jaxdd) · [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/edm-jax) |
| `jax-bard-swiftstriker` | Jax · Bard Tốc Kích | [TFT EZ](https://tftez.gg/comps/swiftstriker-jax/) · [METAsrc](https://www.metasrc.com/tft/comps/bard-jax) |
| `academy-senna-amumu` | Senna · Amumu True Damage | [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-sad-senna) · [TFT Flow](https://tftflow.com/composition/set19/senna-reroll-4) |
| `academy-karthus-juggernaut` | Karthus · Annie Dũng Sĩ | [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-jugg-karthus) · [TFT Flow](https://tftflow.com/composition/set19/karthus-reroll) |
| `juggernaut-ashe-2` | Ashe · Lulu 5 Beach Pop | [TFT Flow](https://tftflow.com/composition/set19/juggernaut-ashe-2) |
| `academy-swiftstriker-graves` | Graves · Ấn Tốc Kích | [TFT Academy](https://tftacademy.com/tierlist/comps/set-19-swiftstriker-graves) |
| `not-solo-evelynn` | Evelynn · Kai’Sa K/DA | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/not-solo-evelynn) |
| `i-love-u-yunara` | Yunara · Ziggs tốc đánh | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/i-love-u-yunara) |
| `wukong-co-phong-lv8` | Xayah – Ngộ Không · Cổ Phong cấp 8 | [TFT Flow](https://tftflow.com/composition/set19/gu-feng) |
| `rakan-bien-dao` | Rakan – Ahri · Biên Đạo | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/legendary-nidalee-flex) |
| `baron-phi-thuong` | Baron Nashor · Phi Thường | [TFT Flow](https://tftflow.com/champions/set19/baron-nashor) |
| `academy-classic-rock` | Jhin · Vayne Cổ Điển Rock | [TFT Academy 19.1c](https://tftacademy.com/tierlist/comps/set-19-classic-rock) |
| `academy-kayle-juggernauts` | Kayle · 6 Dũng Sĩ | [TFT Academy 19.1c](https://tftacademy.com/tierlist/comps/set-19-ap-juggs-kayle) |

<!-- END TFT COMP SOURCES -->

</details>

## Nguồn theo combo và build

<!-- BEGIN TFT COMBO SOURCES -->

| Combo | Bài trên web | Nguồn |
| --- | --- | --- |
| Baron · Phi Thường | `baron-phi-thuong` | [TFT Flow](https://tftflow.com/champions/set19/baron-nashor) |
| Rakan · Đồ Ánh Sáng nhân bản | `rakan-bien-dao` | [TFT Flow](https://tftflow.com/champions/set19/rakan) |
| Lillia · Đá Hắc Hóa | `dancin-n-prancin-lillia` | [TFT Flow](https://tftflow.com/composition/set19/dancin-n-prancin-lillia) |
| Mordekaiser · Đại Bác Liên Thanh | `pentakill` | [TFT Flow](https://tftflow.com/champions/set19/mordekaiser) |
| Ngộ Không · Khiên từ kháng | `wukong-co-phong-lv8` | [Tactics.tools PBE](https://beta.tft.tools/info/items) |
| Twisted Fate · Bão bài và tia điện | `legendary-nidalee-flex` | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/legendary-nidalee-flex) |
| Ahri · Thánh Kiếm Manazane | `choreographer-ahri` | [TFT Flow](https://tftflow.com/composition/set19/choreographer-ahri) |
| Xayah · Đại Bác Hải Tặc | `gu-feng` | [TFT Flow](https://tftflow.com/composition/set19/gu-feng) |

### Build theo tướng đã có nguồn

| Tướng | Nguồn bộ đồ chính hoặc phương án thay thế |
| --- | --- |
| Mordekaiser | [TFT Flow](https://tftflow.com/champions/set19/mordekaiser) |
| Baron Nashor | [TFT Flow](https://tftflow.com/champions/set19/baron-nashor) |
| Ngộ Không (Wukong) | [TFT Flow](https://tftflow.com/composition/set19/gu-feng) |
| Rakan | [La Casita del TFT](https://lacasitadeltft.com/en/tierlist/comps/19/legendary-nidalee-flex) |
| Xayah | [TFT Flow](https://tftflow.com/composition/set19/gu-feng) |
| Ahri | [TFT Flow](https://tftflow.com/composition/set19/choreographer-ahri) |
| Jinx | [TFT Flow](https://tftflow.com/composition/set19/ionic-jazz) |
| Malzahar | [TFT Flow](https://tftflow.com/composition/set19/malzahar-reroll-3) |
| Neeko | [TFT Flow](https://tftflow.com/composition/set19/k-da-reroll) |

<!-- END TFT COMBO SOURCES -->
