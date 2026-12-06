# Hướng dẫn sử dụng ESH Quiz Hub V7 — dành cho giáo viên mới

> Tài liệu này viết cho giáo viên **không chuyên về kỹ thuật**, dùng ESH Quiz
> Hub V7 lần đầu. Nếu bạn chỉ có đúng 1 thứ — link repo GitHub của dự án —
> tài liệu này giải thích link đó dẫn tới đâu, và những gì bạn thực sự cần
> làm để bắt đầu dạy/soạn bài trên hệ thống.

## 1. V7 là gì?

**ESH Quiz Hub V7** là nền tảng làm đề trắc nghiệm/tự luận, giao bài, chấm
điểm và theo dõi tiến độ học sinh — phiên bản **đa môn**: mỗi môn học (Toán,
Sinh, Lý, Sử...) là một không gian dữ liệu **tách biệt hoàn toàn**. Giáo
viên môn này không nhìn thấy, không dùng chung ngân hàng câu hỏi hay lớp
học với giáo viên môn khác, dù tất cả cùng dùng 1 địa chỉ web.

V7 được xây lại từ **ESH Quiz Hub V6.3.8** — bản cũ chỉ phục vụ môn Toán lớp
6-7 của 1 trường. V7 giữ lại các tính năng đã chứng minh hiệu quả ở V6.3.8
(ngân hàng câu hỏi, giao đề, theo dõi tiến độ cho phụ huynh...) nhưng mở
rộng để **bất kỳ môn học nào** cũng dùng được, và sửa một số hạn chế kỹ
thuật của bản cũ (bảo mật phân quyền, cô lập dữ liệu...).

## 2. Trạng thái hiện tại — xin đọc kỹ trước khi bắt đầu

Tính đến thời điểm viết tài liệu này:

- **Phần lõi của hệ thống đã xây xong** và đã được kiểm tra (đăng nhập, tạo
  môn học, ngân hàng câu hỏi, giao đề, chấm điểm, xem kết quả, theo dõi tiến
  độ cho phụ huynh, mời thêm giáo viên...).
- **Hệ thống CHƯA được triển khai (deploy) lên môi trường thật** để giáo
  viên sử dụng hàng ngày. Nói cách khác: **hiện chưa có một địa chỉ web cụ
  thể nào** để bạn vào dùng ngay.
- Khi quản trị hệ thống (Owner) hoàn tất bước triển khai, bạn sẽ được cung
  cấp **trực tiếp** (không phải tự tìm trên GitHub):
  - Một địa chỉ web để đăng nhập (dạng đường link bắt đầu bằng `https://`).
  - Một email đăng nhập + mật khẩu tạm dành riêng cho bạn.

**Vì vậy, nếu bạn chỉ có link GitHub của dự án** (ví dụ ai đó gửi bạn link
repo để "xem hệ thống"), bạn **không** vào đó để sử dụng app — repo GitHub
chỉ là nơi lưu **mã nguồn** (code) và tài liệu kỹ thuật, không phải trang
web giáo viên đăng nhập. Mục 3 dưới đây giải thích rõ hơn.

## 3. Nếu bạn chỉ có link GitHub repo — link đó dẫn tới đâu?

Link repo: **https://github.com/thanglong1000year-del/ESH-Quiz-Hub-V7**

Mở link này, bạn sẽ thấy:

- **`README.md`** (hiện ngay ở trang chủ repo) — tóm tắt V7 là gì, danh sách
  tính năng đã hoàn thành, và trạng thái triển khai. Đây là nơi đáng tin cậy
  nhất để biết hệ thống đang ở giai đoạn nào.
- **Thư mục `docs/`** — tài liệu kỹ thuật chi tiết hơn:
  - `docs/DATA_MODEL.md`: mô tả cách dữ liệu được tổ chức, các vai trò
    (Owner, giáo viên admin, giáo viên viewer, phụ huynh) và luồng hoạt động
    của từng tính năng.
  - `docs/DEV_SETUP.md`: hướng dẫn **dành cho người phát triển** chạy thử hệ
    thống trên máy cá nhân — giáo viên **không cần đọc** mục này, trừ khi
    bạn muốn tìm hiểu sâu về kỹ thuật.
  - `docs/HUONG_DAN_GIAO_VIEN_MOI.md` (chính là tài liệu này) — bản tiếng
    Việt dành riêng cho giáo viên mới.

Giáo viên **không cần tải code, không cần cài đặt gì, không cần biết lập
trình**. Bạn chỉ cần chờ địa chỉ web + tài khoản đăng nhập do quản trị hệ
thống gửi riêng (xem Mục 4).

## 4. Cách bắt đầu sử dụng (khi hệ thống đã lên môi trường thật)

1. Nhận từ Owner (người quản trị hệ thống): **địa chỉ web** để đăng nhập +
   **email và mật khẩu tạm** dành riêng cho bạn. Mật khẩu tạm chỉ hiển thị
   **một lần duy nhất** cho Owner khi tạo tài khoản, nên Owner sẽ gửi lại
   cho bạn qua Zalo/tin nhắn/email — không có cách tự đăng ký tài khoản mới.
2. Mở địa chỉ web đó trên máy tính hoặc điện thoại → bạn sẽ thấy trang
   **Đăng nhập**.
3. Nhập email + mật khẩu tạm đã nhận → bấm Đăng nhập.
4. Sau khi đăng nhập thành công, bạn vào ngay **trang quản lý của môn học
   mình phụ trách** — mỗi giáo viên chỉ thấy đúng môn mình được giao, không
   thấy môn của giáo viên khác.

Nếu bạn dạy **nhiều môn**, bạn cần được Owner tạo tài khoản/được mời riêng
cho từng môn — xem Mục 6.

## 5. Các chức năng chính dành cho giáo viên phụ trách môn (vai trò "admin")

Sau khi đăng nhập, bạn sẽ thấy các mục sau trong môn học của mình:

### a. Ngân hàng câu hỏi
Soạn, sửa, xoá câu hỏi trắc nghiệm và tự luận cho môn của bạn. Hệ thống tự
kiểm tra cơ bản (đúng định dạng, có đáp án hợp lệ, phát hiện câu trùng lặp)
để chặn lỗi rõ ràng trước khi bạn dùng câu hỏi vào đề — bạn không cần ai
duyệt tay từng câu. Có hỗ trợ **nhập liệu hàng loạt** nếu bạn đã có sẵn
danh sách câu hỏi.

### b. Lớp học
Tạo lớp học theo năm học, thêm học sinh (thêm từng em hoặc nhập hàng loạt).
Tại đây bạn cũng có thể:
- Khai báo email học sinh/phụ huynh (tuỳ chọn — chỉ cần nếu muốn dùng tính
  năng gửi báo cáo email ở mục (f)).
- Lấy **link theo dõi tiến độ** riêng cho từng học sinh để gửi cho phụ
  huynh (xem Mục 7).
- **Mời thêm giáo viên khác** xem lớp này (vai trò viewer — xem Mục 6).

### c. Đề / bài giao
Chọn câu hỏi từ ngân hàng câu hỏi để tạo một đề, đặt thời gian mở/đóng làm
bài, rồi lấy **link chia sẻ** gửi cho học sinh. Học sinh làm bài qua link
này **không cần tài khoản riêng** (ẩn danh) — đơn giản cho các em.

### d. Xem thử đề
Tự làm thử đề trước khi giao cho học sinh, để kiểm tra câu hỏi/đáp án có ổn
không. Làm thử **không** tính vào kết quả của học sinh.

### e. Kết quả bài làm
Xem điểm và kết quả của học sinh theo từng đề đã giao. Phần trắc nghiệm được
hệ thống **tự động chấm điểm ở phía máy chủ** (không lộ đáp án đúng ra
ngoài), nên bạn chỉ cần vào xem kết quả, không cần chấm tay.

### f. Bài tập tự luận
Dùng để theo dõi việc **nộp bài tự luận hàng tuần** (ví dụ bài tập về nhà
viết tay) — giáo viên chỉ cần **tick đã nộp/chưa nộp** cho từng học sinh mỗi
tuần. Mục này **không dùng để chấm điểm hay viết nhận xét** — đó là tính
năng kế thừa nguyên bản từ V6.3.8.

### g. Báo cáo/campaign (tuỳ chọn)
Hẹn giờ hoặc gửi ngay một báo cáo tổng hợp (điểm trung bình trắc nghiệm + tỉ
lệ nộp bài tự luận) qua email cho học sinh/phụ huynh đã có email khai báo.
**Lưu ý:** tính năng này chỉ gửi được email thật sau khi Owner cài thêm một
công cụ gửi email trên hệ thống (Firebase Extension "Trigger Email"). Nếu
Owner chưa cài, chiến dịch sẽ hiển thị "Đã gửi" nhưng email sẽ **chưa thực
sự** rời khỏi hệ thống — hãy hỏi Owner nếu phụ huynh phản hồi không nhận
được email.

## 6. Mời thêm giáo viên khác cùng xem lớp (vai trò "viewer")

Mỗi môn học có đúng **1 giáo viên admin** (toàn quyền, do Owner tạo) và có
thể có **nhiều giáo viên viewer** (chỉ xem, không sửa) — ví dụ một giáo viên
dạy thay hoặc trợ giảng chỉ cần theo dõi 1 lớp cụ thể.

Nếu bạn là giáo viên admin, cách mời một đồng nghiệp xem 1 lớp:

1. Vào trang **Lớp học** → chọn lớp cần mời xem → nhập **địa chỉ Gmail** của
   đồng nghiệp và chọn lớp → bấm **"+ Mời"**.
2. Báo cho đồng nghiệp: họ chỉ cần vào trang đăng nhập và bấm **"Đăng nhập
   bằng Google"**, dùng đúng Gmail đã được mời.
3. Ngay sau khi đăng nhập Google lần đầu, hệ thống tự nhận diện lời mời và
   cấp quyền xem đúng lớp đó — đồng nghiệp **không cần mật khẩu riêng** do
   hệ thống cấp.

Giáo viên viewer chỉ xem được: danh sách học sinh, đề (xem và làm thử không
tính kết quả), kết quả/tiến độ nộp bài của lớp được gán. Họ **không** thấy
ngân hàng câu hỏi (có chứa đáp án đúng) và **không** tạo/sửa/xoá được gì.

## 7. Link theo dõi tiến độ cho phụ huynh

Đây là tính năng miễn phí, không tốn chi phí gửi tin nhắn/email, dùng cho
phụ huynh theo dõi điểm và tiến độ nộp bài của con. Có 3 cách phụ huynh truy
cập (giáo viên không cần làm gì thêm ngoài bước 1):

1. **Link riêng cho từng học sinh** (mặc định) — giáo viên vào trang Lớp
   học, bấm nút copy link kèm tin nhắn mẫu, rồi tự gửi qua Zalo/SMS/email
   cho phụ huynh. Phụ huynh mở link là xem được ngay, **không cần đăng
   nhập**. Nếu gửi nhầm người, giáo viên có thể "đổi link" để link cũ hết
   hiệu lực ngay.
2. **Đăng nhập bằng email/mật khẩu riêng của phụ huynh** — phụ huynh tự
   đăng ký một tài khoản trên hệ thống (phòng trường hợp link ở trên bị kẻ
   gian giả mạo gửi nhầm).
3. **Đăng nhập bằng Google** — phụ huynh dùng Gmail cá nhân, nhanh hơn cách
   (2) vì không cần xác minh email qua thư.

Giáo viên chỉ cần quan tâm đến cách (1): nhớ khai báo đúng tên học sinh khi
tạo lớp, phần còn lại hệ thống tự xử lý.

## 8. Những điều giáo viên cần lưu ý

- **Không có tính năng điểm danh** trong V7 — đã được quản trị hệ thống chủ
  động bỏ khỏi phạm vi, không phải thiếu sót kỹ thuật.
- **Bài tự luận không được chấm điểm/nhận xét tự động** trong hệ thống, chỉ
  tick nộp/chưa nộp theo tuần.
- Nếu báo cáo email thấy **2 học sinh trùng tên trong cùng 1 lớp bị gộp
  điểm** — đây là hạn chế đã biết (do bài làm trắc nghiệm của học sinh dùng
  tên tự nhập, không có mã số riêng).
- Mỗi môn học là **một không gian hoàn toàn riêng biệt**. Nếu bạn dạy nhiều
  môn (ví dụ cả Toán và Khoa học tự nhiên), bạn cần Owner tạo tài khoản admin
  riêng hoặc mời bạn làm viewer cho **từng môn**, không tự động dùng chung
  tài khoản.

## 9. Cần hỗ trợ?

- Chưa có tài khoản, hoặc cần được mời xem một lớp: liên hệ trực tiếp với
  Owner của hệ thống (quản trị chung).
- Gặp lỗi khi dùng, hoặc email báo cáo không gửi được: báo lại cho Owner,
  kèm mô tả bạn đang làm gì khi gặp lỗi.
- Muốn tìm hiểu thêm về mặt kỹ thuật (cho người tò mò, không bắt buộc): xem
  `README.md` và `docs/DATA_MODEL.md` tại repo GitHub nêu ở Mục 3.

---

*Tài liệu này mô tả các tính năng đã có trên nhánh `main` của repo tại thời
điểm viết (sau khi các PR #1–#4 đã được gộp: nền tảng cốt lõi, theo dõi tiến
độ qua link miễn phí, nhập liệu hàng loạt + đăng nhập phụ huynh email/mật
khẩu, và đăng nhập phụ huynh bằng Google). Khi hệ thống có thêm tính năng
mới, tài liệu này sẽ được cập nhật theo.*
