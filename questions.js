// Bộ 180 câu hỏi ôn tập AI Agent - THPT Liên Hà (3 chủ đề x 60 câu)
const TOPIC_NAMES = {
  1: 'Chủ đề 1: Khái niệm & Kiến trúc 4 lớp AI Agent',
  2: 'Chủ đề 2: AI có trách nhiệm & Vòng đời AI Agent',
  3: 'Chủ đề 3: Khảo sát nhu cầu, WBS & Dữ liệu CSV'
};

const TF_OPTS = ['Đúng', 'Sai'];

const CD1_MCQ = [
  ['Khái niệm AI Agent (Tác nhân thông minh) khác biệt cơ bản nhất so với một Chatbot thông thường ở điểm nào?',['AI Agent chỉ hoạt động khi có câu lệnh lập trình rẽ nhánh cố định.','AI Agent có khả năng tự động thực hiện chuỗi hành động multi-step và sử dụng công cụ ngoài để hoàn thành mục tiêu.','Chatbot thông thường có khả năng lưu trữ tri thức dài hạn tốt hơn AI Agent.','AI Agent không sử dụng Mô hình ngôn ngữ lớn (LLM) làm bộ não xử lý.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trong các thành phần cốt lõi của AI Agent, khối nào đóng vai trò tiếp nhận yêu cầu, phân tích logic và ra quyết định điều phối?',['Công cụ (Tools)','Trí nhớ (Memory)','Bộ não (LLM Core Brain)','Lập kế hoạch (Planning)'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Khối chức năng Lập kế hoạch (Planning) trong AI Agent đảm nhận nhiệm vụ gì?',['Lưu trữ toàn bộ lịch sử hội thoại của người dùng.','Chia nhỏ nhiệm vụ lớn thành các bước thực hiện tuần tự và hợp lý.','Thực hiện gọi trực tiếp cổng API gửi email.','Tiếp nhận tín hiệu đầu vào từ bàn phím hoặc giọng nói.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Thành phần Trí nhớ (Memory) của AI Agent bao gồm những loại nào?',['Chỉ có trí nhớ ngắn hạn lưu thông số phần cứng.','Trí nhớ ngắn hạn (lịch sử trò chuyện) và Trí nhớ dài hạn (kho dữ liệu RAG).','Bộ nhớ ROM đọc dữ liệu từ nhà sản xuất.','Trí nhớ tạm thời trong bộ nhớ đệm RAM của card đồ họa.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Cổng kết nối API tìm kiếm Google, đọc tệp CSV hay gửi email thuộc thành phần nào của AI Agent?',['Bộ phận cảm biến (Sensors)','Bộ não LLM Core','Công cụ (Tools)','Khối Lập kế hoạch'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Vòng lặp tự chủ cốt lõi thể hiện luồng hoạt động của AI Agent được thực hiện theo thứ tự nào?',['Hành động -> Suy nghĩ -> Quan sát','Suy nghĩ (Thought) -> Hành động/Gọi công cụ (Action) -> Quan sát kết quả (Observation) -> Đánh giá & Lặp lại','Quan sát -> Suy nghĩ -> Kết thúc','Gọi công cụ -> Xuất kết quả -> Suy nghĩ'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Điểm chốt chặn kiểm soát tối hậu (Human Checkpoint) trong vòng lặp AI Agent nhằm mục đích gì?',['Giúp AI Agent chạy nhanh hơn không cần xử lý dữ liệu.','Đảm bảo con người giữ quyền kiểm soát và phê duyệt các quyết định quan trọng của tác nhân.','Tự động xóa lịch sử trò chuyện khi máy bị quá tải.','Giảm dung lượng tệp tri thức CSV.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Sự khác biệt giữa tác nhân Rule-based (dựa trên kịch bản) và tác nhân LLM-based (dựa trên LLM) là gì?',['Rule-based linh hoạt xử lý câu hỏi lạ hơn LLM-based.','Rule-based chạy theo câu lệnh Nếu - Thì cố định; LLM-based linh hoạt ứng biến dựa trên ngữ cảnh và tri thức RAG.','LLM-based không thể kết nối với công cụ bên ngoài.','Rule-based sử dụng kho dữ liệu RAG rộng lớn hơn.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trong Sơ đồ Kiến trúc 4 Lớp của AI Agent, Lớp 1 (User Input Layer) có chức năng gì?',['Phân tích logic và lập kịch bản truy xuất RAG.','Tiếp nhận câu lệnh Prompt, giọng nói hoặc dữ liệu cảm biến từ người dùng.','Gọi API đọc tệp dữ liệu CSV.','Phản hồi văn bản tự nhiên cuối cùng.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Lớp 2 (LLM Core Brain Layer) trong Kiến trúc 4 Lớp giữ vai trò gì trong toàn bộ hệ thống?',['Xuất kết quả giao diện cho người dùng.','Là trung tâm điều phối, phân tích cú pháp, lập kế hoạch và quyết định gọi Lớp 3.','Lưu trữ bản cứng sách giáo khoa.','Đảm bảo kết nối mạng internet cho máy tính.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Lớp 3 trong Kiến trúc 4 Lớp của AI Agent bao gồm các thành phần nào sau đây?',['Giao diện người dùng và nút bấm.','Mô hình LLM GPT-4 và Gemini.','Công cụ (Tools) và Kho Tri thức Nguồn (RAG Knowledge Base).','Màn hình hiển thị và loa thông báo.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Lớp 4 (Output / Action Execution Layer) thực hiện nhiệm vụ gì sau khi nhận tín hiệu từ Lớp 2?',['Tiếp nhận prompt của người dùng.','Xuất văn bản phản hồi tự nhiên, thực thi lệnh gửi email, đặt vé hoặc cập nhật dữ liệu.','Phân tích ngữ pháp câu hỏi.','Đọc dữ liệu thô từ cảm biến.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Mối quan hệ làm việc giữa Lớp 2 (Bộ não LLM) và Lớp 3 (Tools & RAG) là gì?',['Mối quan hệ một chiều từ Lớp 3 sang Lớp 2.','Mối quan hệ liên kết hai chiều: Lớp 2 gọi Lớp 3 kiểm chứng dữ liệu trước khi chuyển giao cho Lớp 4.','Hai lớp hoạt động hoàn toàn độc lập không giao tiếp.','Lớp 3 điều phối và quản lý Lớp 2.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Khi thiết kế một Trợ lý AI hỗ trợ học tập môn Ngữ văn Lớp 12, phương án nào là tối ưu để tránh bịa đặt thông tin?',['Chỉ dùng mô hình Rule-based rẽ nhánh.','Sử dụng LLM-based Agent kết nối kho tri thức RAG tệp DuLieu_VanHoc12.csv chính thống.','Không nạp bất kỳ dữ liệu nào cho LLM.','Chỉ dùng Chatbot hỏi đáp thông thường không có RAG.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Ví dụ nào sau đây thể hiện đúng hoạt động của một AI Agent tự chủ?',['Chatbot tự động trả lời Xin chào khi mở ứng dụng.','Trợ lý AI tự đọc yêu cầu, truy xuất tệp CSV, lập dàn ý văn học và tạo câu hỏi trắc nghiệm kiểm tra.','Phần mềm máy tính bỏ túi tính căn bậc hai.','Trình duyệt web hiển thị trang báo điện tử.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trí nhớ ngắn hạn của AI Agent đóng vai trò gì trong một phiên làm việc?',['Lưu trữ toàn bộ dữ liệu sách giáo khoa từ nhiều năm trước.','Ghi nhớ ngữ cảnh các lượt hội thoại gần nhất để phản hồi nhất quán.','Gửi thông tin người dùng về máy chủ quảng cáo.','Định dạng lại cấu trúc tệp CSV.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trí nhớ dài hạn (RAG - Retrieval-Augmented Generation) giúp AI Agent khắc phục nhược điểm gì của LLM?',['Giúp LLM chạy không tốn bộ nhớ RAM.','Giúp cung cấp tri thức chuyên biệt, chính xác và giảm thiểu hiện tượng bịa đặt (ảo giác AI).','Tăng tốc độ gõ phím của người dùng.','Tự động sửa lỗi phần cứng máy tính.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Khi một AI Agent nhận được câu lệnh Lên kế hoạch ôn tập tuần này, bước đầu tiên của khối Planning là gì?',['Gửi email thông báo cho giáo viên.','Phân tích yêu cầu và chia nhỏ mục tiêu thành danh sách các nhiệm vụ nhỏ theo ngày.','In tài liệu ra máy in.','Xóa toàn bộ dữ liệu lịch sử hội thoại.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Nếu một Chatbot bị giới hạn ở kịch bản lập trình cố định (Rule-based), điều gì sẽ xảy ra khi học sinh hỏi câu ngoài kịch bản?',['Chatbot tự động tìm kiếm trên Google.','Chatbot sẽ báo lỗi hoặc trả lời sai lệch, không đáp ứng được yêu cầu.','Chatbot tự nâng cấp bộ nhớ.','Chatbot gọi điện hỗ trợ kỹ thuật.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trong mô hình thiết kế AI Agent học đường, thông tin nào thuộc Lớp 1 (User Input)?',['Tệp dữ liệu DuLieu_VanHoc12.csv.','Câu lệnh Prompt: Hãy tóm tắt bi kịch của nhân vật Chí Phèo.','Kết quả dàn ý xuất ra màn hình.','Cổng API kết nối RAG.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trong mô hình kiến trúc AI Agent, công cụ truy xuất tệp CSV tri thức nằm ở lớp nào?',['Lớp 1','Lớp 2','Lớp 3','Lớp 4'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Tại sao Bộ não LLM (Lớp 2) không nên tự trả lời các thông tin chuyên ngành mà chưa qua Lớp 3 (RAG)?',['Vì LLM xử lý rất chậm.','Vì LLM tri thức tổng quát dễ gặp ảo giác (bịa đặt dữ liệu) nếu không được căn chỉnh bằng tri thức RAG chuẩn xác.','Vì Lớp 2 không có khả năng sinh văn bản.','Vì Lớp 3 là lớp duy nhất chứa bộ giải mã ngôn ngữ.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Quy trình xử lý một yêu cầu của AI Agent bắt đầu từ lớp nào và kết thúc ở lớp nào?',['Lớp 3 -> Lớp 2 -> Lớp 1 -> Lớp 4','Lớp 1 -> Lớp 2 (phối hợp Lớp 3) -> Lớp 4','Lớp 4 -> Lớp 3 -> Lớp 2 -> Lớp 1','Lớp 2 -> Lớp 1 -> Lớp 4 -> Lớp 3'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Khả năng Tự chủ (Autonomy) của AI Agent được hiểu là gì?',['Tác nhân tự hoạt động vĩnh viễn không cần bật máy.','Tác nhân tự lập kế hoạch và ra quyết định thực hiện chuỗi hành động để đạt mục tiêu mà không cần can thiệp từng bước nhỏ.','Tác nhân tự xóa các dữ liệu bẩn trên mạng.','Tác nhân tự sáng tạo ra ngôn ngữ lập trình mới.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Công cụ (Tools) của AI Agent KHÔNG bao gồm thành phần nào sau đây?',['API gửi tin nhắn / email.','Công cụ tìm kiếm web (Search Engine API).','Màn hình phần cứng máy tính.','Trình đọc/ghi tệp CSV dữ liệu.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Trong ví dụ Trợ lý AI Ôn thi Ngữ văn 12, hành động xuất dàn ý bài văn kèm số trang SGK trích dẫn thuộc lớp nào?',['Lớp 1','Lớp 2','Lớp 3','Lớp 4'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Khối Planning sử dụng kỹ thuật nào để giải quyết các bài toán phức tạp?',['Phân chia bài toán lớn thành các sub-tasks và xác định thứ tự thực hiện.','Nhân bản dữ liệu CSV lên nhiều lần.','Nén dữ liệu hình ảnh thành tệp ZIP.','Tăng tần số xung nhịp của vi xử lý.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Tại sao việc tích hợp kho RAG dữ liệu chuẩn lại giúp tăng tính tin cậy của AI Agent?',['Giúp AI Agent tự động viết kịch bản phim.','Ràng buộc phản hồi của Agent dựa trên nguồn tri thức đã được kiểm duyệt.','Giảm dung lượng pin tiêu thụ.','Loại bỏ hoàn toàn sự cần thiết của LLM.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Đặc điểm nào dưới đây mô tả đúng nhất về vòng lặp Thought - Action - Observation?',['Là luồng xử lý thẳng một chiều không lặp lại.','Là quy trình liên tục: Đánh giá tình huống -> Gọi công cụ -> Nhận phản hồi -> Điều chỉnh bước tiếp theo.','Là quy trình chỉ dành cho robot phần cứng.','Là thuật toán nén dữ liệu văn bản.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Khái niệm Tác nhân thông minh tự trị có tên tiếng Anh chuẩn là gì?',['Artificial Intelligence Chatbot','Autonomous AI Agent','Rule-based Expert System','Large Language Framework'],1,'Trắc nghiệm 4 lựa chọn']
];

const CD1_TF = [
  ['AI Agent và Chatbot thông thường là hai tên gọi hoàn toàn giống nhau về mặt bản chất kỹ thuật.',1,'Chatbot chỉ trả lời đơn lẻ; AI Agent tự chủ lập kế hoạch và thực hiện chuỗi hành động multi-step.'],
  ['Bộ não LLM Core là trung tâm phân tích logic và điều phối hoạt động của toàn bộ AI Agent.',0,'LLM Core là Lớp 2 điều phối các thành phần.'],
  ['Khối Planning giúp AI Agent chia nhỏ một nhiệm vụ phức tạp thành các bước thực hiện tuần tự.',0,'Planning chia nhỏ bài toán thành các sub-tasks.'],
  ['Trí nhớ ngắn hạn của AI Agent chứa toàn bộ tri thức sách giáo khoa qua nhiều năm.',1,'Tri thức SGK nằm ở Trí nhớ dài hạn (RAG).'],
  ['Công cụ (Tools) cho phép AI Agent tương tác với môi trường bên ngoài như gửi email hay đọc tệp CSV.',0,'Tools mở rộng khả năng gọi API bên ngoài.'],
  ['Trong vòng lặp Thought - Action - Observation, bước Action diễn ra trước bước Thought.',1,'Thought diễn ra trước rồi mới tới Action.'],
  ['Con người không cần có chốt chặn kiểm soát nào đối với hành vi của AI Agent tự chủ.',1,'Cần Human Checkpoints để đảm bảo an toàn.'],
  ['Mô hình Rule-based Agent ứng biến linh hoạt hơn LLM-based Agent khi gặp tình huống mới ngoài kịch bản.',1,'LLM-based Agent mới có tính ứng biến cao.'],
  ['Lớp 1 (User Input Layer) chỉ tiếp nhận văn bản chữ viết chứ không tiếp nhận được giọng nói.',1,'Lớp 1 nhận prompt, giọng nói, cảm biến.'],
  ['Lớp 2 (LLM Core Brain Layer) giữ vai trò điều phối chính trong Kiến trúc 4 Lớp của AI Agent.',0,'Lớp 2 là trung tâm điều phối.'],
  ['Lớp 3 trong kiến trúc AI Agent bao gồm Công cụ (Tools) và Kho tri thức RAG.',0,'Lớp 3 gồm Tools và RAG Knowledge Base.'],
  ['Lớp 4 (Output Layer) có nhiệm vụ thực thi các hành động như gửi email, đặt vé hoặc xuất văn bản phản hồi.',0,'Lớp 4 thực thi đầu ra/hành động.'],
  ['Mối quan hệ giữa Lớp 2 và Lớp 3 là mối quan hệ giao tiếp hai chiều.',0,'Lớp 2 gọi Lớp 3 và nhận kết quả kiểm chứng.'],
  ['Kho tri thức RAG giúp loại bỏ hoặc giảm thiểu tối đa hiện tượng ảo giác (bịa đặt) của LLM.',0,'RAG căn chỉnh phản hồi theo dữ liệu chuẩn.'],
  ['Dữ liệu nạp vào kho RAG có thể là các tệp CSV chứa tri thức đã qua kiểm duyệt.',0,'CSV chuẩn hóa là nguồn RAG phổ biến.'],
  ['AI Agent không cần sử dụng bất kỳ Mô hình ngôn ngữ lớn (LLM) nào vẫn hoạt động thông minh.',1,'LLM là bộ não tư duy logic cốt lõi.'],
  ['Một Chatbot chỉ biết trả lời theo kịch bản Nếu - Thì là ví dụ điển hình của LLM-based Agent.',1,'Đó là Rule-based Agent.'],
  ['Quy trình xử lý của AI Agent kết thúc ở Lớp 2 sau khi phân tích xong logic.',1,'Quy trình kết thúc ở Lớp 4.'],
  ['Trí nhớ dài hạn RAG giúp AI Agent tra cứu dữ liệu chính xác theo bối cảnh bài toán.',0,'RAG là kho tra cứu đáng tin cậy.'],
  ['Vòng lặp Thought - Action - Observation chỉ thực hiện duy nhất một lần rồi dừng lại.',1,'Vòng lặp lặp lại tới khi hoàn tất.'],
  ['Khi người dùng yêu cầu Tóm tắt bài học, Lớp 1 tiếp nhận và chuyển dữ liệu cho Lớp 2 xử lý.',0,'Đúng luồng Lớp 1 -> Lớp 2.'],
  ['Tác nhân AI tự chủ có thể tự ra quyết định thực hiện các hành động trung gian để đạt mục tiêu.',0,'Đúng đặc tính tự chủ.'],
  ['Công cụ đọc tệp CSV thuộc Lớp 1 trong sơ đồ kiến trúc 4 lớp.',1,'Thuộc Lớp 3 (Tools & RAG).'],
  ['Khối Planning có khả năng đánh giá kết quả từ bước quan sát (Observation) để điều chỉnh bước tiếp theo.',0,'Tự điều chỉnh kế hoạch theo phản hồi.'],
  ['Việc giới hạn quyền kiểm soát của con người giúp AI Agent hoạt động hiệu quả và an toàn hơn.',1,'Tăng chốt chặn của con người mới an toàn.'],
  ['Trong dự án học đường, AI Agent có thể hỗ trợ tạo bộ câu hỏi kiểm thử từ dữ liệu SGK.',0,'Ứng dụng học tập thực tế.'],
  ['Mô hình LLM-based Agent không cần bất kỳ công cụ ngoài nào vẫn hoàn thành tốt nhiệm vụ lập lịch.',1,'Cần Tools để tương tác hệ thống ngoài.'],
  ['Lớp 4 chỉ xuất văn bản chữ chứ không thể gửi lệnh cập nhật dữ liệu hệ thống.',1,'Lớp 4 thực thi nhiều hành động.'],
  ['Sơ đồ kiến trúc 4 lớp áp dụng thống nhất cho các hệ thống AI Agent phát triển hiện đại.',0,'Khung kiến trúc chuẩn hóa.'],
  ['Tính năng lưu lịch sử hội thoại hỗ trợ Agent duy trì ngữ cảnh nhất quán với người dùng.',0,'Đó là trí nhớ ngắn hạn.']
];

const CD2_MCQ = [
  ['Có bao nhiêu nguyên tắc đạo đức cốt lõi trong thiết kế và phát triển AI có trách nhiệm?',['4 nguyên tắc','5 nguyên tắc','6 nguyên tắc','8 nguyên tắc'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc đạo đức nào đòi hỏi hệ thống AI phải đảm bảo không gây hại, vận hành ổn định và an toàn?',['Nguyên tắc An toàn (Safety)','Nguyên tắc Minh bạch','Nguyên tắc Công bằng','Nguyên tắc Lợi ích Xã hội'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc Công bằng (Fairness) trong phát triển AI đòi hỏi điều gì?',['AI trả lời nhanh như nhau.','Dữ liệu và thuật toán không chứa định kiến, không phân biệt đối xử.','Mọi tệp CSV bằng nhau.','AI miễn phí hoàn toàn.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Tự ý thu gom hàng ngàn tranh vẽ trên mạng để huấn luyện AI không xin phép vi phạm nguyên tắc nào?',['Tiết kiệm điện năng.','Tôn trọng Quyền riêng tư & Bản quyền sở hữu trí tuệ.','Tăng tốc độ tính toán.','Phân chia vai trò WBS.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc Minh bạch (Transparency) nghĩa là gì?',['Người dùng biết đang tương tác với AI và hiểu cách hệ thống quyết định.','Công khai toàn bộ mã nguồn bí mật.','Giao diện màu trong suốt.','Ai cũng sửa được CSV.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc Trách nhiệm giải trình (Accountability) khẳng định vai trò của ai?',['Thuật toán AI tự chịu trách nhiệm.','Con người (nhà phát triển, người vận hành) chịu trách nhiệm tối hậu.','Nhà cung cấp điện thoại.','Không ai chịu trách nhiệm.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Sao chép nguyên văn bài làm văn do AI tạo ra rồi nộp cho thầy cô vi phạm điều gì?',['Bản quyền hình ảnh.','Liêm chính học thuật và nội quy học đường.','Được khuyến khích.','Không có vấn đề gì.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trong Bản Cam kết Đạo đức Dự án AI Agent Nhóm, mục nào đảm bảo tri thức CSV chính thống?',['Bảo vệ riêng tư.','Tôn trọng Bản quyền Dữ liệu (dữ liệu SGK chính thống).','Chống gian lận thi cử.','Phân công WBS.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Vòng đời một dự án phát triển AI Agent gồm bao nhiêu chặng cốt lõi?',['3 chặng','4 chặng','5 chặng','6 chặng'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Chặng 1 trong Vòng đời Dự án AI Agent là gì?',['Thu thập & Chuẩn hóa Dữ liệu CSV.','Hình thành Ý tưởng & Thiết kế Giải pháp.','Cấu hình & Lập trình Agent.','Kiểm thử & Triển khai An toàn.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Nhiệm vụ trọng tâm của Chặng 2 (Thu thập & Chuẩn hóa Dữ liệu CSV) là gì?',['Soạn System Prompt.','Tìm nguồn SGK chính thống, làm sạch, loại bỏ sai lệch và định dạng CSV.','Kéo thả trên MindStudio.','Quảng bá sản phẩm.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Ở Chặng 3 (Cấu hình & Lập trình Hệ thống Agent), công việc chính là gì?',['Khảo sát thị trường.','Đưa kịch bản lên canvas no-code, kết nối khối và thiết lập System Prompt kỷ luật.','Thu tài trợ.','In tài liệu.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Công việc nào thuộc Chặng 4 (Kiểm thử, Gỡ lỗi & Triển khai An toàn)?',['Viết kịch bản sơ bộ.','Xây dựng bộ TestCase thử thách, đo % chính xác, tinh chỉnh và nghiệm thu.','Thu thập dữ liệu thô.','Phác thảo giao diện.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Khái niệm Human Checkpoints nghĩa là gì?',['Điểm dừng sạc pin.','Điểm kiểm tra bắt buộc do con người thực hiện trước khi chuyển chặng.','Phần mềm tự sửa lỗi.','Rào cản ngăn học sinh.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Ở Chặng 2, nạp dữ liệu bẩn vào CSV gây hậu quả nghiêm trọng nào?',['Tăng dung lượng CSV.','AI học sai và tạo ảo giác AI, làm thất bại toàn bộ dự án.','Màn hình giật lag.','Tự tắt nguồn.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Tại Chặng 3, Human Checkpoint thể hiện qua hành động nào?',['Máy tự sáng tạo prompt.','Thiết lập System Prompt kỷ luật, cấm bịa đặt và từ chối câu ngoài phạm vi.','Xóa quy tắc an toàn.','Truy cập dữ liệu cá nhân.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Chốt chặn kiểm duyệt ở Chặng 4 nhằm mục đích gì?',['Chạy TestCase thử thách ảo giác và duyệt nghiệm thu an toàn.','Tăng cache.','Giảm thành viên.','Đổi ngôn ngữ lập trình.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Tham số Temperature trong LLM ảnh hưởng thế nào?',['Độ nóng GPU.','Điều chỉnh mức sáng tạo hay kỷ luật/chính xác (thấp thì bám sát dữ liệu).','Tốc độ mạng.','Cỡ chữ.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Để AI bám sát tệp CSV, nên đặt Temperature ở mức nào?',['Cao (gần 1.0)','Thấp (gần 0.0)','Ngẫu nhiên','Tối đa (2.0)'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Bản Khai báo AI (AI Disclosure Statement) đáp ứng nguyên tắc nào?',['Bí mật','Minh bạch','Tốc độ','Tiết kiệm'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Thách thức lớn nhất khi cân bằng tốc độ đổi mới và an toàn AI là gì?',['Máy đắt.','Áp lực ra mắt nhanh dễ bỏ qua kiểm thử an toàn/đạo đức.','Thiếu người học.','Thiếu USB.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc Lợi ích Xã hội hướng tới mục tiêu gì?',['Tối đa lợi nhuận.','Phục vụ cộng đồng, nâng cao chất lượng sống tích cực.','Thay thế giáo viên.','Game gây nghiện.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Vì sao cần giám sát thời gian thực sau khi triển khai?',['Môi trường luôn có tình huống mới hoặc prompt injection.','Máy tự hỏng.','Giữ wifi.','Tăng view.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Thu thập số điện thoại và mật khẩu bạn học trái phép vi phạm nguyên tắc nào?',['Công bằng','Quyền riêng tư & Bảo mật dữ liệu cá nhân','Trách nhiệm giải trình','Bản quyền'],1,'Trắc nghiệm 4 lựa chọn'],
  ['System Prompt kỷ luật chứa quy tắc nào?',['Trả lời tự do.','Chỉ trả lời dựa trên CSV; thiếu thông tin thì từ chối lịch sự.','Tự bịa thêm.','Bỏ qua câu hỏi.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Ảo giác AI (Hallucination) là gì?',['Hình ảnh 3D.','AI tự tin đưa ra thông tin sai sự thật hoặc bịa đặt.','Nhiễm virus.','Không cần điện.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Ai chịu trách nhiệm tối hậu về tính chính xác và an toàn của dự án nhóm?',['LLM','Toàn bộ thành viên con người trong nhóm','Hãng máy tính','Ban quản trị mạng'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Kiểm thử TestCase ở Chặng 4 nhằm mục đích gì?',['Đánh giá % đúng và phát hiện lỗi vi phạm kỷ luật.','Xóa CSV.','Đổi tên.','Viết thu hoạch.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Tệp CSV nguồn đạt chuẩn an toàn khi nào?',['Ngẫu nhiên trên mạng.','Trích nguồn chính thống (SGK, pháp luật), đã làm sạch & kiểm duyệt.','Chứa thông tin cá nhân.','Nén mật khẩu.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['AI tuyển dụng tự động loại hồ sơ nữ vi phạm nguyên tắc nào?',['An toàn','Công bằng (định kiến giới)','Bản quyền','Minh bạch'],1,'Trắc nghiệm 4 lựa chọn']
];

const CD2_TF = [
  ['Phát triển AI có trách nhiệm đòi hỏi tuân thủ 6 nguyên tắc đạo đức cơ bản.',0,'An toàn, Công bằng, Minh bạch, Riêng tư/Bản quyền, Trách nhiệm giải trình, Lợi ích xã hội.'],
  ['Nguyên tắc Công bằng cho phép AI ưu tiên xử lý dữ liệu của nhóm đặc quyền.',1,'Cấm định kiến và phân biệt đối xử.'],
  ['Tự ý dùng tác phẩm nghệ thuật huấn luyện AI không xin phép là vi phạm bản quyền.',0,'Xâm phạm sở hữu trí tuệ.'],
  ['Nguyên tắc Trách nhiệm giải trình khẳng định mô hình AI tự chịu trách nhiệm pháp lý.',1,'Con người chịu trách nhiệm tối hậu.'],
  ['Dùng Chatbot AI làm hộ bài văn nộp thầy cô là học tập thông minh.',1,'Vi phạm liêm chính học thuật.'],
  ['Vòng đời phát triển dự án AI Agent chuẩn gồm 4 chặng nối tiếp nhau.',0,'Ý tưởng -> CSV -> Cấu hình -> Kiểm thử.'],
  ['Chặng 1 của vòng đời dự án AI Agent là Thu thập & Chuẩn hóa CSV.',1,'Chặng 1 là Ý tưởng & Thiết kế; CSV là Chặng 2.'],
  ['Dữ liệu bẩn nạp vào CSV ở Chặng 2 là nguyên nhân hàng đầu gây ảo giác AI.',0,'Dữ liệu sai dẫn đến bịa đặt.'],
  ['System Prompt kỷ luật giúp ngăn chặn AI tự ý bịa đặt ngoài phạm vi.',0,'Định hình ranh giới hành vi.'],
  ['Human Checkpoints chỉ cần ở chặng cuối cùng.',1,'Cần duy trì ở cả 4 chặng.'],
  ['Temperature càng thấp thì câu trả lời càng chính xác và kỷ luật.',0,'Giảm sáng tạo ngẫu nhiên.'],
  ['Bản Khai báo AI giúp minh bạch hóa mức độ sử dụng AI.',0,'Thực thi nguyên tắc Minh bạch.'],
  ['Nguyên tắc An toàn đòi hỏi AI không gây thiệt hại thể chất hay tinh thần.',0,'Tiêu chuẩn hàng đầu.'],
  ['Sau khi triển khai công khai, con người không cần giám sát nữa.',1,'Cần giám sát liên tục.'],
  ['Thu thập thông tin cá nhân không đồng ý là vi phạm quyền riêng tư.',0,'Bắt buộc bảo vệ riêng tư.'],
  ['Hallucination là việc AI đưa thông tin sai sự thật với thái độ tự tin.',0,'Rủi ro phổ biến của LLM.'],
  ['Chạy TestCase giúp đo tỷ lệ chính xác trước khi nghiệm thu.',0,'Đảm bảo chất lượng Chặng 4.'],
  ['Nếu dự án AI gặp sự cố, nhóm có thể đổ lỗi hoàn toàn cho nhà cung cấp LLM.',1,'Nhóm phải chịu trách nhiệm giải trình.'],
  ['Nguyên tắc Lợi ích Xã hội khuyến khích ứng dụng AI giải quyết bài toán cộng đồng.',0,'Tạo giá trị tích cực.'],
  ['Nguồn mạng không kiểm duyệt giúp CSV phong phú và an toàn hơn.',1,'Chứa nhiều nhiễu và sai lệch.'],
  ['Chốt chặn Chặng 1 đòi hỏi rà soát mục tiêu bám sát Luật An ninh mạng.',0,'Phê duyệt đạo đức & pháp lý.'],
  ['Giảm Temperature xuống 0 làm AI ngừng hoạt động.',1,'Vẫn hoạt động, bám sát dữ liệu nhất.'],
  ['Liêm chính học thuật đòi hỏi học sinh tự chịu trách nhiệm sản phẩm học tập.',0,'AI chỉ hỗ trợ tự học.'],
  ['Có thể bỏ qua Chặng kiểm thử nếu gấp deadline.',1,'Dễ phát tán sai lệch và mất an toàn.'],
  ['Cấu hình System Prompt thuộc Chặng 3.',0,'Cấu hình & kết nối khối.'],
  ['Bản Cam kết Đạo đức giúp nhóm thống nhất quy tắc ứng xử.',0,'Tạo cơ sở trách nhiệm.'],
  ['AI tự sửa chữa mọi lỗi đạo đức không cần kỹ sư.',1,'Con người thiết lập và can thiệp.'],
  ['Nguyên tắc Minh bạch yêu cầu thông báo rõ khi trò chuyện với AI.',0,'Tránh giả mạo con người.'],
  ['CSV sạch là tệp đã loại bỏ trùng lặp, nhiễu và sai lệch.',0,'Bước quan trọng Chặng 2.'],
  ['Kiểm soát an toàn làm giảm hoàn toàn giá trị sử dụng của AI.',1,'Giúp vận hành bền vững, đáng tin cậy.']
];

const CD3_MCQ = [
  ['Nhiệm vụ đầu tiên khi bắt đầu dự án thiết kế AI Agent (Tiết 5) là gì?',['Kéo thả khối ngay.','Khảo sát nhu cầu thực tế và xác định bài toán cần giải quyết.','In CSV ra A4.','Mua GPU mới.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Bảng Mô tả Ý tưởng Thiết kế AI Agent (Tiết 5) gồm bao nhiêu khối chính?',['2 khối','3 khối','4 khối','5 khối'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Trong Bảng Mô tả Ý tưởng, khối nào liệt kê các công cụ ngoài cần gọi?',['Tên Agent & Mục tiêu','Công cụ bên ngoài (Tools)','Lập kế hoạch','Quyền kiểm soát con người'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Nội dung nào mô tả đúng khối Quyền kiểm soát của Con người?',['Câu lệnh tiếng Anh.','Học sinh/con người duyệt lại sản phẩm và đối chiếu dữ liệu trước khi dùng.','Dung lượng RAM.','Địa chỉ web.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Mô hình WBS (Work Breakdown Structure) nghĩa là gì?',['Sơ đồ cấu trúc phân chia công việc.','Mạng diện rộng.','Ngôn ngữ web.','Thuật toán nén ảnh.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Có bao nhiêu vai trò nhân sự cốt lõi trong WBS dự án AI Agent (Tiết 6)?',['2 vai trò','3 vai trò','4 vai trò','6 vai trò'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Vai trò nào quản lý chung tiến độ, phác thảo 4 lớp và soạn System Prompt?',['Data Specialist','AI Developer','Leader / Prompt Engineer','QA / Tester'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Nhiệm vụ trọng tâm của Chuyên gia Biên tập Dữ liệu (Data Specialist) là gì?',['Viết Python.','Thu thập, đối chiếu SGK, làm sạch và định dạng CSV.','Chạy câu hỏi bẻ khóa.','Thuyết trình.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['AI System Developer đảm nhận công việc nào trên MindStudio?',['Thu tài liệu giấy.','Kéo thả Start, User Input, Generate Text, End và kết nối CSV.','Soạn quy chế.','Đóng tiền điện.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Vai trò của Kiểm thử viên (QA / Tester) trong WBS là gì?',['Vẽ 4 lớp.','Thu CSV thô.','Lập TestCase thử thách ảo giác, đo % chính xác và lập Bản Khai báo AI.','Phân công nhóm.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc cốt lõi khi phân chia công việc theo WBS là gì?',['Một người làm hết.','Phân công minh bạch, sản phẩm bàn giao cụ thể và đúng deadline.','Không cần hạn.','Giao ngẫu nhiên.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Tệp dữ liệu tri thức CSV chuẩn cho Ngữ văn 12 tên là gì?',['DuLieu_ThuNghiem.txt','DuLieu_VanHoc12.csv','DanhSach_HocSinh.xlsx','BoTriThuc_Internet.doc'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Khung tệp CSV chuẩn (DuLieu_VanHoc12.csv) gồm bao nhiêu cột tiêu chuẩn?',['2 cột','3 cột','4 cột','6 cột'],2,'Trắc nghiệm 4 lựa chọn'],
  ['4 cột dữ liệu tiêu chuẩn trong DuLieu_VanHoc12.csv là gì?',['STT, Họ_Tên, Lớp, Điểm','Tên_Tác_Phẩm, Tác_Giả, Tóm_Tắt_Cốt_Truyện_Chuẩn, Giá_Trị_Nghệ_Thuật_Nhân_Đạo','Nguồn_Web, Ngày_Tải, Dung_Lượng, Tác_Giả','Tên_Bài, Số_Trang, Tác_Giả, Người_Dịch'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Dữ liệu cột Tóm_Tắt_Cốt_Truyện_Chuẩn phải đảm bảo tiêu chí nào?',['Tự nghĩ.','Trích chính xác từ SGK NXBGDVN, cô đọng, khách quan.','Sao chép mạng xã hội.','Tiếng Anh.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Vì sao hợp tác nhóm đa chuyên môn quyết định thành công?',['Giảm tiền phần mềm.','Kết hợp đồng bộ prompt, dữ liệu chuẩn, cấu hình và kiểm thử an toàn.','Đông người họp.','Luật bắt buộc.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Bỏ qua vai trò Data Specialist dễ gây sự cố nào nhất?',['Không lên màn hình.','Thiếu RAG sạch, trả lời lan man hoặc bịa đặt.','Không kéo thả được.','Không xuất chữ.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Hai người tranh nhau kéo thả mà không ai thu thập dữ liệu thể hiện điều gì?',['Nhiệt tình.','Thiếu phân chia vai trò và lập kế hoạch WBS.','Sáng tạo cao.','Tối ưu.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Sản phẩm bàn giao cụ thể trong WBS có ý nghĩa gì?',['Quà tặng.','Kết quả đầu ra đo đếm được (CSV chuẩn, bộ 5 TestCase).','Tiền đóng góp.','Bài hát.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Để kiểm thử chống ảo giác, QA/Tester nên làm gì?',['Hỏi câu dễ.','Soạn câu bẻ khóa / câu lừa ngoài dữ liệu để kiểm tra kỷ luật.','Khen Agent.','Xóa CSV.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trong Tuyên ngôn Độc lập, cột Giá_Trị_Nghệ_Thuật_Nhân_Đạo chứa gì?',['Diễn biến lịch sử.','Quyền con người, quyền dân tộc tự do và văn phong hùng hồn.','Danh sách thơ.','Năm sinh mất.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Quy trình xử lý dữ liệu thô thành CSV gồm bước nào?',['Nạp thẳng.','Nguồn chính thống -> Đối chiếu SGK -> Lọc nhiễu -> Định dạng CSV.','Đổi thành .EXE.','Dịch tiếng Pháp.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Leader / Prompt Engineer bàn giao sản phẩm nào ở đầu?',['TestCase.','Sơ đồ 4 lớp và bản thảo System Prompt.','Tài chính.','Video.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Yếu tố nào KHÔNG thuộc chuẩn CSV RAG?',['Cột nhất quán.','Thông tin tin cậy.','Chứa quảng cáo mua sắm.','UTF-8 không lỗi font.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Deadline trong WBS giúp gì?',['Tránh dồn việc sát giờ nộp.','Nghỉ nhiều.','Tự hoàn thành.','Tăng trang báo cáo.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Khảo sát nhu cầu Tiết 5 tránh sai lầm nào?',['Mua nhầm máy.','Làm Agent không giải quyết bài toán thực tế.','Tốn giấy A3.','Sai tên giáo viên.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Một thành viên trễ deadline WBS gây ra gì?',['Không ảnh hưởng.','Nghẽn tiến độ các bước sau (VD: thiếu CSV).','Tự xong.','Cộng điểm hết.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Định dạng CSV RAG học đường phổ biến nhất là gì?',['.PNG','.CSV','.MP3','.RAR'],1,'Trắc nghiệm 4 lựa chọn'],
  ['System Prompt có nhiệm vụ trực tiếp nào?',['Quy định phong cách, vai trò, nhiệm vụ và rào cản kỷ luật.','Tăng pin.','Tự nối wifi.','Đổi màu.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Mục tiêu cuối của khảo sát, WBS và CSV sạch là gì?',['Báo cáo dài.','Sản phẩm AI Agent hữu ích, chính xác, an toàn và có trách nhiệm.','Nghỉ hè sớm.','Thử độ bền.'],1,'Trắc nghiệm 4 lựa chọn']
];

const CD3_TF = [
  ['Nhiệm vụ đầu tiên khi làm dự án AI Agent là khảo sát nhu cầu và xác định bài toán.',0,'Xác định mục tiêu và tính hữu ích.'],
  ['Bảng Mô tả Ý tưởng gồm 4 khối: Tên/Mục tiêu, Tools, Planning, Quyền kiểm soát.',0,'4 khối chuẩn Tiết 5.'],
  ['Khối Planning liệt kê các cổng API tìm kiếm web cần gọi.',1,'Khối Tools mới liệt kê API.'],
  ['Mô hình WBS giúp phân chia công việc minh bạch và quản lý tiến độ.',0,'Rõ người, rõ việc, rõ deadline.'],
  ['WBS dự án AI Agent chia thành 4 vai trò cốt lõi.',0,'Leader, Data, Developer, QA.'],
  ['Leader/Prompt Engineer biên tập tệp DuLieu_VanHoc12.csv.',1,'Data Specialist biên tập dữ liệu.'],
  ['Data Specialist thu thập và làm sạch tệp CSV.',0,'Đảm bảo tri thức RAG chính thống.'],
  ['AI Developer kéo thả khối lập trình trên MindStudio.',0,'Chuyển hóa kịch bản thành hệ thống.'],
  ['QA/Tester chỉ cần chạy 1 câu hỏi đơn giản là xong.',1,'Cần bộ TestCase thử thách.'],
  ['WBS rõ ràng giúp tránh dồn việc hoặc đùn đẩy.',0,'Quy định sản phẩm và deadline.'],
  ['CSV chuẩn Ngữ văn 12 gồm 4 cột tiêu chuẩn.',0,'Đúng cấu trúc 4 cột.'],
  ['Cột Tóm_Tắt_Cốt_Truyện_Chuẩn có thể tự bịa.',1,'Phải bám SGK chính thống.'],
  ['Hợp tác nhóm đa chuyên môn là then chốt.',0,'Mỗi vai trò giải quyết một mắt xích.'],
  ['Không có CSV sạch, AI Developer vẫn cấu hình được RAG chuẩn.',1,'Cần CSV sạch để kết nối.'],
  ['Bảng WBS không cần deadline.',1,'Deadline bắt buộc kiểm soát tiến độ.'],
  ['Soạn System Prompt kỷ luật là nhiệm vụ của Prompt Engineer.',0,'Định hình ranh giới hành vi.'],
  ['Khối Quyền kiểm soát quy định duyệt lại kết quả.',0,'Giữ chốt chặn con người.'],
  ['CSV RAG có thể chứa quảng cáo thương mại.',1,'Phải sạch, không nhiễu.'],
  ['QA/Tester lập Bản Khai báo AI.',0,'Tổng hợp kết quả kiểm thử.'],
  ['Hai người làm chung một việc, bỏ trống việc khác là WBS tốt.',1,'Phân công chồng chéo.'],
  ['DuLieu_VanHoc12.csv giúp trả lời văn học chính xác hơn.',0,'Kho tri thức nguồn RAG.'],
  ['Định dạng .CSV là file nén không mở được bằng Excel.',1,'Mở tốt bằng Excel/Notepad.'],
  ['Khảo sát nhu cầu Tiết 5 giúp xác định đối tượng phục vụ.',0,'Thiết kế tính năng phù hợp.'],
  ['Data Specialist trễ deadline ảnh hưởng toàn nhóm.',0,'Nghẽn khâu cấu hình và kiểm thử.'],
  ['System Prompt cấm bịa đặt giúp từ chối lịch sự câu ngoài phạm vi.',0,'Chống ảo giác AI.'],
  ['WBS chỉ dùng cho tập đoàn lớn.',1,'Áp dụng tốt cho nhóm học đường.'],
  ['Dữ liệu thô cần đối chiếu và làm sạch trước khi lưu CSV.',0,'Bắt buộc ở Chặng 2.'],
  ['AI Developer không cần quan tâm System Prompt.',1,'Phải nạp System Prompt vào cấu hình.'],
  ['TestCase giúp phát hiện sớm lỗ hổng bịa đặt.',0,'Gỡ lỗi kỷ luật Agent.'],
  ['4 chặng và WBS giúp tạo AI Agent an toàn, hữu ích.',0,'Mục tiêu toàn diện chuyên đề.']
];

function buildBank() {
  const bank = [];
  const sets = [
    [1, CD1_MCQ, CD1_TF],
    [2, CD2_MCQ, CD2_TF],
    [3, CD3_MCQ, CD3_TF]
  ];
  for (const [topic, mcq, tf] of sets) {
    mcq.forEach(([q, a, c, e], idx) => {
      bank.push({ topic, type: 'mcq', num: idx + 1, q, a, c, e });
    });
    tf.forEach(([q, c, e], idx) => {
      bank.push({ topic, type: 'tf', num: idx + 31, q, a: TF_OPTS, c, e });
    });
  }
  return bank;
}

const QUESTION_BANK = buildBank();
