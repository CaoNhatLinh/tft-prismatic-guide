---
name: update-tft-guide
description: Làm mới cẩm nang Prismatic Playbook khi người dùng nói “cập nhật”, “cập nhật meta” hoặc yêu cầu rà patch, đội hình, tier, trang bị, ấn, tạo tác, lõi, combo, mẹo và mở khóa ĐTCL trong repo TFT.
---

# Cập nhật cẩm nang TFT

Đọc [README của repo](../../../README.md) để lấy danh mục nguồn, hợp đồng dữ liệu, công thức và đường dẫn kiểm tra. Yêu cầu “cập nhật” trong ngữ cảnh cẩm nang có nghĩa là quét nguồn hiện hành rồi thực hiện các thay đổi cần thiết vào website. Yêu cầu hẹp áp dụng cho phần được nêu và dữ liệu phụ thuộc trực tiếp.

## Chốt phiên bản

- Đọc patch note Riot, dữ liệu game và bản cập nhật giữa patch. Xác định mùa, patch, Live hay PBE, chế độ và ngày kiểm tra theo múi giờ người dùng. Khi Live đã ra, ưu tiên Live cho trang đang dùng để chơi. Nếu vẫn nghiên cứu PBE, gắn nhãn PBE cho dữ liệu tương ứng.
- Mở dữ liệu repo hiện tại và ghi nhận patch, số bài, tier, liên kết và các điều kiện bị tác động. Khi đã chốt một mùa khác, làm rõ phạm vi nếu việc chuyển mùa sẽ thay thế cẩm nang cũ trên trang. Các bài của mùa khác có thể dùng làm ý tưởng, với cơ chế và roster được kiểm tra lại trước khi đưa vào.
- Tìm thay đổi ở tướng, điều kiện mở khóa, mốc tộc/hệ, số ô, lõi, ấn, đồ, tạo tác và Ánh Sáng. Ghi dữ kiện đã xác minh và dẫn nguồn của từng mục dự định thay.

## Quét meta và đối chiếu bài đang có

- Rà bốn nhóm nguồn trong README gồm dữ liệu game, hướng dẫn kèm build, bảng thống kê, và chia sẻ của tuyển thủ cùng cộng đồng Trung Quốc. Bắt đầu từ patch và ngày mới, đi tới bài, VOD, bảng hoặc hồ sơ cụ thể để lấy roster, đồ, nhịp và điều kiện. Khi một trang chặn truy cập, dùng nguồn đối chiếu công khai và ghi rõ đó là bản ghi của ai.
- Luôn kiểm tra [tier list TFT Academy](https://tftacademy.com/tierlist/comps) trong lần rà đội hình. Mở đúng mùa, xem các bài đang công khai và các Bàn Flex liên quan. Ghi tier, patch và thời gian chỉnh sửa của từng hướng đã đối chiếu trong [dữ liệu TFT Academy](../../../dist/academy.js).
- So sánh theo **chủ lực, tuyến trước, mốc hệ, nhịp roll/lên cấp và điều kiện bắt buộc**. Kiểm tra cả danh mục chính lẫn biến thể. Gộp bài đổi tên hoặc cùng cách chơi về một mục hiện tại, giữ ID và các liên kết đang dùng. Một thay đổi vài tướng để lên cấp có thể nằm trong Bàn Flex. Chỉ tạo mục mới khi cách roll, nhóm chủ lực hoặc điều kiện chiến thuật thực sự khác.
- Với bài trùng, dùng tier từ nguồn có **thời điểm chỉnh sửa mới nhất trong cùng mùa, bản vá và chế độ**. Đối chiếu mốc theo trang bài hoặc trường `updated`. Ghi nguồn, phiên bản và mốc trong mục Nguồn & tier tham khảo. Thời điểm tải trang chỉ là mốc ghi nhận. Khi có nhiều nguồn cập nhật cùng lúc, ưu tiên nguồn có dữ liệu trực tiếp khớp khung, rồi dùng DataTFT nếu mẫu phù hợp. Tier của nhánh có điều kiện, tier tình huống và thống kê gộp qua bản vá được ghi với phạm vi tương ứng.
- Với thống kê trận, ghi patch, mode, vùng hoặc bậc nếu nguồn có, cỡ mẫu và chỉ số đang dùng. Một ván highlight hoặc mẫu ít có thể thành biến thể có điều kiện. Gắn tier tham khảo có dẫn chứng và giữ riêng tier của nguồn. Nếu nguồn khác nhau, ghi ngắn lý do chọn cách xếp và phạm vi so sánh.
- **Thêm** bài mới đủ khác và có bàn khả thi. **Sửa** bài còn chơi được với build, nhịp, hàng trước, mốc sao, cách xoay và đồ thay thế mới. **Hạ tier** bài yếu đi nhưng còn tình huống dùng tốt. **Rút khỏi danh sách hiện hành** bài trùng, sai patch hoặc không còn khả thi, rồi sửa các mục dẫn tới bài đó. Khi bằng chứng chưa đủ hoặc nguồn tạm vắng, giữ dữ liệu phù hợp và ghi rõ phần còn chờ xác minh.

## Đồng bộ nội dung và tính năng

1. Cập nhật dữ liệu gốc trước khi sửa phần trình bày liên quan. Giữ ID ổn định cho bài, tướng, món đang được lưu hoặc liên kết. Thêm nguồn vào record của bài/build cần đổi và cập nhật danh mục nguồn trong README.
2. Với mỗi bài đã thay đổi, cập nhật bàn đấu, vị trí, chủ lực/tank, mục tiêu 2★ và 3★, đồ chính và đồ thay thế theo vai trò, đường đầu–giữa–cuối trận, điều kiện vào bài, mở khóa và hướng xoay. Ưu tiên chỉ dẫn có thể làm trong trận như cấp roll, quân giữ đồ và lúc dừng roll.
3. Với món/lõi/ấn mới hoặc bị chỉnh, xác minh tên, loại, ảnh và mô tả. Cập nhật cả hai chiều tướng ↔ trang bị, gợi ý theo bài, hạng tham khảo và combo phụ thuộc. Đoạn “combo đột biến” ghi tướng, đồ/ấn/lõi, lý do tương tác, mốc cấp/sao/hệ cần có, trường hợp nên bỏ và nguồn. Khi hiệu ứng chỉ hợp một biến thể, gắn điều kiện vào build đó.
4. Nếu Smeech xuất hiện trong bài, chạy lại bàn mở theo số ô và mốc hiện hành. Giữ carry chính, đồ chủ lực và tank mạnh, ưu tiên ít quân đổi nhất. Chỉ rõ trước và sau khi mua Smeech, số sao, Ấn hoặc lựa chọn Collab cần thiết. Với bài cần tướng mở khóa khác, kiểm tra cả điều kiện và thời điểm thực tế có thể bày.
5. Đồng bộ mẹo, ví dụ, nhãn patch và ngày ở các màn có dữ liệu đổi. Khi thay công thức, sửa nơi tính, lời giải thích trong UI và README cùng nhau. Khi loại bài, duyệt các hướng xoay, gợi ý trang bị, ví dụ mặc định, combo, link nguồn và bàn mở để tránh ID treo.

## Làm mới bài TFTFlow, build và điều kiện

- Cập nhật danh sách bài, roster, nguồn và danh mục món/lõi trước. Từ gốc repo, làm theo [lệnh làm mới dữ liệu chi tiết](../../../README.md#làm-mới-dữ-liệu-chi-tiết-đội-hình). Dùng một thư mục cache mới và chia sẻ nó cho cả ba script trong cùng lần quét.
- So sánh dữ liệu sinh lại cho từng bài. Đổi quân, thứ tự lõi và sự kiện lấy từ đúng trang nguồn. Kiểm tra đồ mặc định, đồ trấn phái và các lựa chọn ở từng ô trên đúng tướng, kể cả dạng Akali. Đối chiếu công thức ghép đồ ở mùa đang xét và kiểm tra ảnh thành phần mới.
- Ghép điều kiện theo mã ở cuối URL đội hình. Khi nguồn xếp hạng khác nếu có đúng món/lõi/đội mở đầu, cập nhật cả hai chiều tra cứu và người cầm nếu nguồn chỉ định. Giữ tier nguồn, tier có điều kiện và tier biên soạn riêng. Với bài biên soạn chưa có bản nguồn trùng khớp, kiểm tra hướng dẫn, bàn và các bộ đồ dự phòng trong dữ liệu tiếng Việt.
- Khi tộc/hệ thay đổi, đối chiếu biểu tượng theo ID, tính lại mốc và thử chọn tộc/hệ để xem quân đóng góp trên bàn. Rà lại vị trí, tên tướng, mục tiêu sao và nhóm thay ra/vào sau các thay đổi roster.

## Kiểm tra và bàn giao

- Kiểm tra schema, mã trùng, ô trùng, số ô, tướng/đồ/ảnh không tồn tại, liên kết nguồn và mốc sao. Mở thử đội hình, Xoay bài, hai chiều Tra cứu, Xu hướng, Combo và Mở khóa có liên quan. Kiểm tra từng bàn Smeech bị đổi và ít nhất một bàn cũ để phát hiện hồi quy. Chạy kiểm tra cú pháp và diff nêu trong README.
- Mở đội hình trực tiếp bằng `#doi-hinh/<id>`, chọn một tướng rồi mở trang món đồ. Từ **Tra cứu → Điều kiện mạnh** (`#tra-cuu/dieu-kien`), lọc điều kiện, mở một bài và dùng nút Quay lại. So với trang nguồn một trường hợp có tier thay đổi; thử thêm một bài ngoài TFTFlow để kiểm tra bộ đồ dự phòng.
- Ghi patch, Live/PBE, ngày kiểm, số bài và mục đã thêm/sửa/rút, các đổi tier nổi bật, combo hoặc mẹo mới và nguồn chính. Nêu phần còn thiếu bằng chứng, nếu có. Nếu đã rà mà chưa có thay đổi đáng tin cậy, báo các nguồn và mốc đã đối chiếu.
- Lưu thay đổi vào checkout hiện tại. Commit hoặc push theo phạm vi người dùng đã cho phép cho repo này, rồi xác minh kết quả tương ứng.
