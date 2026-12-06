/**
 * Nội dung "Hướng dẫn AI" gắn ở từng khu vực chức năng của V7, dành cho
 * giáo viên chưa được tập huấn. Mỗi guide có 2 phần tách biệt vì đối tượng
 * đọc khác nhau:
 * - forTeacher: giải thích ngắn, văn phong thân thiện, cho GIÁO VIÊN đọc.
 * - forAI: đoạn prompt để giáo viên copy-dán vào một AI bất kỳ (ChatGPT,
 *   Claude, Gemini...), viết theo văn phong ra lệnh/mô tả bối cảnh cho AI.
 *
 * Lưu ý quan trọng: V7 hiện KHÔNG có tính năng tải lên file ZIP/JSON cho bất
 * kỳ khu vực nào — toàn bộ "nhập hàng loạt" trong V7 hoạt động bằng cách
 * dán văn bản (copy từ Excel/Sheets, cột cách nhau bằng Tab hoặc dấu phẩy)
 * vào một ô textarea, xem src/shared/lib/bulk-import.ts. Vì vậy mọi prompt
 * AI liên quan tới "nhập liệu hàng loạt" dưới đây đều yêu cầu AI xuất ra
 * VĂN BẢN để copy-dán, không yêu cầu tạo file.
 */

export interface AIGuide {
  id: string;
  area: string;
  /** Đường dẫn trong app để giáo viên mở đúng khu vực này. */
  path: string;
  forTeacher: string;
  forAI: string;
}

const CONTEXT_HEADER = `Bối cảnh: Tôi là giáo viên dùng phần mềm "ESH Quiz Hub V7" — hệ thống làm đề trắc nghiệm/tự luận, giao bài, chấm điểm, theo dõi tiến độ học sinh, dùng được cho mọi môn học. Tôi KHÔNG biết lập trình. Bạn (AI) không truy cập được vào hệ thống của tôi — bạn chỉ giúp tôi SOẠN NỘI DUNG mà tôi sẽ tự copy-dán vào đúng ô trên web.`;

export const AI_GUIDES: AIGuide[] = [
  {
    id: "question-bank",
    area: "Ngân hàng câu hỏi",
    path: "/questions",
    forTeacher:
      "AI có thể giúp bạn soạn nhanh nhiều câu hỏi trắc nghiệm cùng lúc (theo bài học, chương, mức độ khó bạn muốn), rồi bạn chỉ cần dán thẳng vào ô \"Nhập hàng loạt\" ở đây — không cần gõ tay từng câu. Bấm \"Copy prompt\" dưới đây, dán vào ChatGPT/Claude/Gemini, thêm thông tin môn học + bài học của bạn vào cuối, rồi copy kết quả AI trả về dán vào ô nhập hàng loạt trên trang này.",
    forAI: `${CONTEXT_HEADER}

Nhiệm vụ: Soạn câu hỏi trắc nghiệm cho "Ngân hàng câu hỏi" của tôi, xuất ra đúng định dạng văn bản để tôi dán trực tiếp vào ô "Nhập hàng loạt" trên web — hệ thống KHÔNG nhận file ZIP/JSON ở khu vực này, chỉ nhận văn bản dạng bảng.

Định dạng xuất ra (bắt buộc đúng số cột, mỗi câu hỏi 1 dòng, các cột cách nhau bằng dấu Tab — nếu không gõ được Tab thì dùng dấu phẩy):
Câu hỏi [Tab] Lựa chọn A [Tab] Lựa chọn B [Tab] Lựa chọn C [Tab] Lựa chọn D [Tab] Đáp án đúng [Tab] Tags

Quy tắc:
- Dòng đầu tiên là dòng tiêu đề đúng như trên (giúp hệ thống tự nhận diện), các dòng sau là câu hỏi.
- Mỗi câu hỏi cần ít nhất 2 lựa chọn (cột A, B) — không bắt buộc đủ 4; nếu câu hỏi của bạn chỉ có 2-3 lựa chọn, để trống cột còn thừa.
- Cột "Đáp án đúng" ghi bằng CHỮ CÁI (A, B, C hoặc D) khớp với vị trí cột lựa chọn — nếu câu có nhiều đáp án đúng, ghi các chữ cái cách nhau bằng dấu phẩy (ví dụ: A,C).
- Cột "Tags" (tuỳ chọn) ghi 1-2 từ khoá ngắn về chủ đề/chương, cách nhau bằng dấu phẩy nếu nhiều từ khoá.
- Không dùng dấu phẩy hay Tab bên trong nội dung câu hỏi/lựa chọn (sẽ làm lệch cột) — nếu cần liệt kê, dùng dấu gạch ngang hoặc chữ "và".
- Nếu tôi chưa nói rõ số lượng câu, độ khó, hoặc bài học cụ thể, hãy hỏi lại tôi đúng những thông tin còn thiếu đó trước khi soạn.

[Giáo viên: thêm vào đây — môn học, bài học/chương, số lượng câu cần, mức độ khó mong muốn]`,
  },
  {
    id: "class-roster-bulk",
    area: "Thêm học sinh hàng loạt",
    path: "/classes",
    forTeacher:
      "Nếu bạn đã có danh sách lớp (tên, email học sinh, email phụ huynh) ở một định dạng lộn xộn — ví dụ danh sách viết tay chụp ảnh rồi gõ lại, hoặc file từ trường gửi không đúng cột — AI có thể giúp bạn sắp xếp lại đúng thứ tự cột mà hệ thống cần, rồi bạn dán vào ô \"Thêm học sinh hàng loạt\" trong trang Lớp học.",
    forAI: `${CONTEXT_HEADER}

Nhiệm vụ: Sắp xếp lại danh sách học sinh mà tôi cung cấp (dán nguyên văn vào cuối prompt này, dù lộn xộn, thiếu cột, sai thứ tự) thành đúng định dạng văn bản sau để tôi dán vào ô "Thêm học sinh hàng loạt" trên web — hệ thống KHÔNG nhận file, chỉ nhận văn bản dán trực tiếp.

Định dạng xuất ra, mỗi học sinh 1 dòng, các cột cách nhau bằng dấu phẩy:
Họ tên đầy đủ, Email học sinh, Email phụ huynh

Quy tắc:
- Cột Email học sinh và Email phụ huynh có thể để trống nếu tôi không có thông tin đó — chỉ cần giữ đúng vị trí cột (ví dụ: "Nguyễn Văn A, , bo@gmail.com" nếu không có email học sinh).
- Nếu một học sinh có NHIỀU email phụ huynh (ví dụ cả bố và mẹ), nối các email đó bằng dấu CHẤM PHẨY ";" trong cùng 1 cột — không tạo thêm dòng riêng cho mỗi phụ huynh.
- Giữ nguyên chính tả tên học sinh (có dấu tiếng Việt) như tôi cung cấp, chỉ sửa khoảng trắng thừa.
- Nếu danh sách tôi đưa chỉ có tên (không có email), xuất ra mỗi dòng chỉ có tên, không thêm dấu phẩy thừa.
- Kiểm tra email có đúng dạng "...@..." không — nếu phát hiện email sai định dạng rõ ràng, ghi chú lại cho tôi biết dòng nào cần xem lại, đừng tự sửa bừa.

[Giáo viên: dán danh sách học sinh thô của bạn vào đây]`,
  },
  {
    id: "class-parent-bulk",
    area: "Cập nhật email phụ huynh hàng loạt",
    path: "/classes",
    forTeacher:
      "Khi bạn nhận được danh sách email phụ huynh SAU khi đã tạo lớp (ví dụ phụ huynh gửi email qua nhóm Zalo lớp), AI có thể giúp bạn ghép đúng tên học sinh đã có trong lớp với email phụ huynh tương ứng, theo đúng định dạng để dán vào ô \"Cập nhật email phụ huynh hàng loạt\".",
    forAI: `${CONTEXT_HEADER}

Nhiệm vụ: Từ danh sách email phụ huynh tôi cung cấp (dán vào cuối prompt này), tạo ra văn bản đúng định dạng sau để tôi dán vào ô "Cập nhật email phụ huynh hàng loạt" trên web — hệ thống sẽ tự khớp theo TÊN HỌC SINH đã có sẵn trong lớp (không phân biệt hoa/thường) rồi THÊM email vào, không xoá email cũ.

Định dạng xuất ra, mỗi học sinh 1 dòng, cách nhau bằng dấu phẩy:
Tên học sinh (đúng như đã có trong lớp), Email phụ huynh

Quy tắc:
- Nếu một học sinh có nhiều email phụ huynh, nối bằng dấu CHẤM PHẨY ";" trong cùng 1 cột (ví dụ: "Nguyễn Văn A, bo@gmail.com;me@gmail.com").
- Tên học sinh phải khớp CHÍNH XÁC với tên đã nhập trong lớp (hệ thống chỉ bỏ qua khác biệt hoa/thường và khoảng trắng dư, không tự sửa lỗi chính tả) — nếu nghi ngờ tên trong danh sách email bị viết tắt/sai so với danh sách lớp gốc mà tôi cũng cung cấp, hãy hỏi tôi xác nhận trước khi ghép.
- Không thêm dòng cho ai không có email hợp lệ.

[Giáo viên: dán danh sách lớp gốc (nếu có) + danh sách email phụ huynh mới nhận được vào đây]`,
  },
  {
    id: "assignments",
    area: "Đề / bài giao",
    path: "",
    forTeacher:
      "V7 chưa cho tạo đề tự động — bạn vẫn phải tự tick chọn câu hỏi trong hộp thoại \"Tạo đề mới\". Nhưng AI có thể giúp bạn LẬP KẾ HOẠCH đề: gợi ý nên chọn bao nhiêu câu, tỉ lệ dễ/khó, thời gian làm bài hợp lý, và viết sẵn phần hướng dẫn/tiêu đề đề bài — bạn đọc gợi ý rồi tự tick chọn câu tương ứng trong ngân hàng câu hỏi.",
    forAI: `${CONTEXT_HEADER}

Nhiệm vụ: Giúp tôi lập kế hoạch cho một đề kiểm tra/bài giao, dựa trên nội dung tôi mô tả ở cuối prompt (bài học/chương, mục tiêu, đối tượng học sinh). Lưu ý quan trọng: bạn KHÔNG tạo đề trực tiếp trong hệ thống được — tôi phải tự vào trang web, bấm "Tạo đề mới", rồi tự tick chọn từng câu hỏi có sẵn trong ngân hàng câu hỏi của tôi theo gợi ý của bạn.

Hãy trả lời theo đúng các phần sau:
1. Tên đề bài đề xuất (ngắn, rõ nội dung).
2. Số câu nên dùng và tỉ lệ mức độ (ví dụ: 60% nhận biết/thông hiểu, 40% vận dụng) — không đưa ra lời giải sai, chỉ gợi ý tỉ lệ.
3. Thời gian làm bài đề xuất (phút), dựa trên số câu và độ khó.
4. Những chủ đề/dạng câu nên có mặt trong đề (để tôi dễ lọc đúng câu trong ngân hàng câu hỏi của mình theo từ khoá/tags).
5. Nếu tôi chưa cho biết lớp học hay môn học, hỏi lại tôi trước khi gợi ý.

[Giáo viên: mô tả bài học/chương, mục tiêu đề kiểm tra, trình độ học sinh vào đây]`,
  },
  {
    id: "assignment-results",
    area: "Kết quả bài làm",
    path: "",
    forTeacher:
      "Sau khi xem bảng điểm ở đây, bạn có thể copy nguyên bảng (tên + điểm) rồi dán cho AI để AI viết sẵn giúp bạn lời nhận xét/nhắn gửi riêng cho từng học sinh hoặc phụ huynh — nhanh hơn tự viết tay từng em.",
    forAI: `${CONTEXT_HEADER}

Nhiệm vụ: Tôi sẽ dán vào cuối prompt này bảng điểm học sinh tôi vừa copy từ trang "Kết quả bài làm" (mỗi dòng: tên học sinh, điểm số). Hãy viết cho mỗi học sinh một đoạn nhận xét/nhắn gửi ngắn (2-3 câu), giọng văn thân thiện, khích lệ, dành để tôi gửi qua Zalo/SMS cho phụ huynh hoặc đọc trực tiếp cho học sinh — không bịa thêm chi tiết nào về học sinh ngoài điểm số tôi cung cấp.

Quy tắc:
- Học sinh điểm cao: khen cụ thể, khuyến khích giữ vững.
- Học sinh điểm thấp/trung bình: động viên, gợi ý hướng cải thiện chung (ôn lại kiến thức, luyện thêm), tuyệt đối không chê trách nặng lời.
- Nếu tôi không ghi rõ đây là bài kiểm tra gì, hỏi lại tôi tên bài/chương trước khi viết, để nhận xét không bị chung chung.

[Giáo viên: dán bảng tên + điểm vào đây, và cho biết đây là bài kiểm tra/chương nào]`,
  },
  {
    id: "written-submissions",
    area: "Bài tập tự luận",
    path: "",
    forTeacher:
      "Khu vực này chỉ để tick học sinh đã nộp/chưa nộp bài tự luận theo tuần, không chấm điểm. AI có thể giúp bạn soạn nhanh lời nhắc gửi cho các học sinh CHƯA nộp — bạn chỉ cần copy danh sách tên từ cột \"Chưa nộp\" và dán cho AI.",
    forAI: `${CONTEXT_HEADER}

Nhiệm vụ: Tôi sẽ dán vào cuối prompt này danh sách tên học sinh CHƯA nộp bài tự luận của tuần (lấy từ trang "Bài tập tự luận"). Hãy viết giúp tôi:
1. Một đoạn nhắc nhở ngắn, giọng nhẹ nhàng, để tôi gửi chung trong nhóm lớp (không nêu tên cụ thể, tránh học sinh bị bêu trước lớp).
2. Một mẫu tin nhắn riêng (có chỗ [Tên học sinh]) để tôi gửi trực tiếp cho phụ huynh của từng em chưa nộp, nếu nhắc chung không hiệu quả.

Lưu ý: đây chỉ là nhắc nộp bài, không phải nhận xét về điểm hay chất lượng bài làm — tôi không có dữ liệu đó để cung cấp cho bạn.

[Giáo viên: dán danh sách học sinh chưa nộp + tên tuần/bài tự luận vào đây]`,
  },
  {
    id: "report-campaigns",
    area: "Báo cáo/campaign",
    path: "",
    forTeacher:
      "Tính năng gửi email báo cáo tự động chỉ hoạt động khi Owner đã bật thêm dịch vụ gửi email (có thể chưa bật vì lý do chi phí). Nếu chưa dùng được email, AI có thể giúp bạn soạn sẵn nội dung báo cáo tiến độ để bạn tự gửi tay qua Zalo/SMS — vẫn miễn phí, chỉ mất công copy-dán.",
    forAI: `${CONTEXT_HEADER}

Nhiệm vụ: Tôi sẽ dán vào cuối prompt này danh sách học sinh kèm điểm trung bình trắc nghiệm và tỉ lệ nộp bài tự luận (tôi tự tổng hợp từ trang Kết quả + Bài tập tự luận). Hãy soạn giúp tôi một đoạn báo cáo tiến độ ngắn (4-6 câu) cho MỖI học sinh, dành để gửi qua Zalo/SMS cho phụ huynh — văn phong lịch sự, khách quan, không thêm thông tin tôi chưa cung cấp.

Mỗi đoạn báo cáo cần có:
1. Điểm trung bình trắc nghiệm hiện tại + nhận xét ngắn (tiến bộ/ổn định/cần cố gắng hơn) dựa đúng trên số liệu tôi đưa.
2. Tỉ lệ nộp bài tự luận đúng hạn.
3. Một câu khích lệ ngắn ở cuối.

Nếu tôi chưa nói rõ đây là báo cáo của giai đoạn nào (giữa kỳ/cuối kỳ/tuần nào), hỏi lại tôi trước khi soạn.

[Giáo viên: dán danh sách tên + điểm trung bình + tỉ lệ nộp bài tự luận vào đây]`,
  },
];

export function getAIGuide(id: string): AIGuide | undefined {
  return AI_GUIDES.find((g) => g.id === id);
}
