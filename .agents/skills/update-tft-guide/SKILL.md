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
- So sánh theo **chủ lực, tuyến trước, mốc hệ, nhịp roll/lên cấp và điều kiện bắt buộc**. Nhận diện bài đổi tên và bàn cùng một nhánh trước khi thêm mã mới. Nâng hoặc hạ tier khi thay đổi về ổn định, yêu cầu mở, điểm rơi, số bản sao, độ tranh hoặc đồ hợp lý giải được bằng chứng. Nêu riêng trần sức mạnh khi có lõi, Ấn hoặc Tạo tác đặc biệt.
- Với thống kê trận, ghi patch, mode, vùng hoặc bậc nếu nguồn có, cỡ mẫu và chỉ số đang dùng. Một ván highlight hoặc mẫu ít có thể thành biến thể có điều kiện. Gắn tier tham khảo có dẫn chứng và giữ riêng tier của nguồn. Nếu nguồn khác nhau, ghi ngắn lý do chọn cách xếp và phạm vi so sánh.
- **Thêm** bài mới đủ khác và có bàn khả thi. **Sửa** bài còn chơi được với build, nhịp, hàng trước, mốc sao, cách xoay và đồ thay thế mới. **Hạ tier** bài yếu đi nhưng còn tình huống dùng tốt. **Rút khỏi danh sách hiện hành** bài trùng, sai patch hoặc không còn khả thi, rồi sửa các mục dẫn tới bài đó. Khi bằng chứng chưa đủ hoặc nguồn tạm vắng, giữ dữ liệu phù hợp và ghi rõ phần còn chờ xác minh.

## Đồng bộ nội dung và tính năng

1. Cập nhật dữ liệu gốc trước khi sửa phần trình bày liên quan. Giữ ID ổn định cho bài, tướng, món đang được lưu hoặc liên kết. Thêm nguồn vào record của bài/build cần đổi và cập nhật danh mục nguồn trong README.
2. Với mỗi bài đã thay đổi, cập nhật bàn đấu, vị trí, chủ lực/tank, mục tiêu 2★ và 3★, đồ chính và đồ thay thế theo vai trò, đường đầu–giữa–cuối trận, điều kiện vào bài, mở khóa và hướng xoay. Ưu tiên chỉ dẫn có thể làm trong trận như cấp roll, quân giữ đồ và lúc dừng roll.
3. Với món/lõi/ấn mới hoặc bị chỉnh, xác minh tên, loại, ảnh và mô tả. Cập nhật cả hai chiều tướng ↔ trang bị, gợi ý theo bài, hạng tham khảo và combo phụ thuộc. Đoạn “combo đột biến” ghi tướng, đồ/ấn/lõi, lý do tương tác, mốc cấp/sao/hệ cần có, trường hợp nên bỏ và nguồn. Khi hiệu ứng chỉ hợp một biến thể, gắn điều kiện vào build đó.
4. Nếu Smeech xuất hiện trong bài, chạy lại bàn mở theo số ô và mốc hiện hành. Giữ carry chính, đồ chủ lực và tank mạnh, ưu tiên ít quân đổi nhất. Chỉ rõ trước và sau khi mua Smeech, số sao, Ấn hoặc lựa chọn Collab cần thiết. Với bài cần tướng mở khóa khác, kiểm tra cả điều kiện và thời điểm thực tế có thể bày.
5. Đồng bộ mẹo, ví dụ, nhãn patch và ngày ở các màn có dữ liệu đổi. Khi thay công thức, sửa nơi tính, lời giải thích trong UI và README cùng nhau. Khi loại bài, duyệt các hướng xoay, gợi ý trang bị, ví dụ mặc định, combo, link nguồn và bàn mở để tránh ID treo.

## Kiểm tra và bàn giao

- Kiểm tra schema, mã trùng, ô trùng, số ô, tướng/đồ/ảnh không tồn tại, liên kết nguồn và mốc sao. Mở thử đội hình, Xoay bài, hai chiều Tra cứu, Xu hướng, Combo và Mở khóa có liên quan. Kiểm tra từng bàn Smeech bị đổi và ít nhất một bàn cũ để phát hiện hồi quy. Chạy kiểm tra cú pháp và diff nêu trong README.
- Ghi patch, Live/PBE, ngày kiểm, số bài và mục đã thêm/sửa/rút, các đổi tier nổi bật, combo hoặc mẹo mới và nguồn chính. Nêu phần còn thiếu bằng chứng, nếu có. Nếu đã rà mà chưa có thay đổi đáng tin cậy, báo các nguồn và mốc đã đối chiếu.
- Lưu thay đổi vào checkout hiện tại. Commit hoặc push theo phạm vi người dùng đã cho phép cho repo này, rồi xác minh kết quả tương ứng.
