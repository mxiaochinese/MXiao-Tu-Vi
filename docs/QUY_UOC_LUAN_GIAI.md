# Quy ước lời luận Tử Vi

Người duyệt: Hoeng, 22/12/2026. Mọi thay đổi lời luận phải giữ các điều dưới đây.

## Giọng

- Thầy xem tử vi nói thẳng, câu ngắn, lời thường. Dùng "người này" hoặc bỏ chủ ngữ, không xưng "bạn".
- Không ví von, không chốt đoạn bằng câu hay, không mẫu câu "không phải… mà là…", không gạch ngang dài.
- Không khẳng định tuyệt đối, không chỉ đạo việc chữa bệnh hoặc đầu tư.

## Khuôn mỗi mục

1. Một câu kết luận về người đó hoặc về tình hình.
2. Giải thích bằng lời thường.
3. Năm tốt, năm xấu cụ thể và lý do, nếu mục có xét năm.
4. "Rút ra cho mình": một việc làm được ngay.
5. Một dòng căn cứ nhỏ. Tên sao, tên cung và thuật ngữ chỉ được nằm ở dòng này.

## Không nói ngược nhau

- Mỗi câu về sao ở cung có tính chất thuận, khó hoặc trung tính (`STAR_TONE`, `TONE_EXCEPTION`, `tone` của tổ hợp trong `readings.js`). Thêm hoặc sửa câu thì phải sửa tính chất tương ứng.
- Câu ngược chiều với kết luận của cung đứng sau "Tuy vậy", "Bù lại", hoặc ở đoạn riêng "Mặt phải để ý", "Mặt được".
- Khiếu tốt mà kết quả xấu thì chỉ nói phần khiếu, bỏ phần hứa kết quả.
- Quãng mười năm đã xếp là thuận thì không gọi là quãng khó nhất, và ngược lại.
- Việc chính của năm rơi vào mặt nào thì mục của mặt đó không được nói "ít thay đổi".

## Đúng tuổi, đúng lúc

- Dưới 18 tuổi mụ: công việc, tiền bạc, tình cảm ghi rõ là nói về sau này; lời rút ra dành cho tuổi đi học.
- Từ 60 tuổi (tiền bạc, tình cảm) và 65 tuổi (công việc): không khuyên chuyện lương, sếp, tìm việc, cưới hỏi.
- Lời khuyên cho quãng hiện tại chỉ nhắc năm còn lại, và tính cả quãng kế tiếp tốt hơn hay khó hơn.
- Không in đại hạn bắt đầu từ 95 tuổi trở lên.

## Quy ước tự đặt

Trọng số sao dùng để xếp thuận, khó và điểm từng năm là quy ước của dự án, chưa đối chiếu với sách. Chúng chỉ chọn lời, không tham gia an sao.

## Kiểm tra

`tests/combinations.test.cjs` quét 1.500 lá số và báo lỗi khi vi phạm các điều máy kiểm được. Khi sửa nhiều lời, đọc thêm ít nhất 10 lá số khác nhau về tuổi, giới tính và chính tinh.
