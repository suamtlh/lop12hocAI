// Bộ 180 câu hỏi ôn tập AI Agent - THPT Liên Hà (3 chủ đề x 60 câu)
const TOPIC_NAMES = {
  1: 'Chủ đề 1: Khái niệm & Kiến trúc 4 lớp AI Agent',
  2: 'Chủ đề 2: AI có trách nhiệm & Vòng đời AI Agent',
  3: 'Chủ đề 3: Khảo sát nhu cầu, WBS & Dữ liệu CSV'
};

const TF_OPTS = ['Đúng', 'Sai'];

const CD1_MCQ = [
  ['Khái niệm AI Agent (Tác nhân thông minh) khác biệt cơ bản nhất so với một Chatbot thông thường ở điểm nào?',['AI Agent tự thực hiện chuỗi nhiều bước và dùng công cụ để đạt mục tiêu.','AI Agent chỉ hoạt động theo các câu lệnh rẽ nhánh được lập trình cố định.','Chatbot thông thường lưu trữ tri thức dài hạn và tự lập kế hoạch tốt hơn.','AI Agent không dùng mô hình ngôn ngữ lớn (LLM) để làm bộ não xử lý chính.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Trong các thành phần cốt lõi của AI Agent, khối nào đóng vai trò tiếp nhận yêu cầu, phân tích logic và ra quyết định điều phối?',['Công cụ (Tool Modules)','Bộ não (LLM Core Brain)','Trí nhớ (Memory Store)','Lập kế hoạch (Planning)'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Khối chức năng Lập kế hoạch (Planning) trong AI Agent đảm nhận nhiệm vụ gì?',['Lưu trữ toàn bộ lịch sử hội thoại để dùng lại trong những lần sau.','Trực tiếp gọi cổng API bên ngoài để gửi email và đọc các tệp dữ liệu.','Tiếp nhận tín hiệu đầu vào từ bàn phím, giọng nói hoặc cảm biến.','Chia nhỏ nhiệm vụ lớn thành các bước thực hiện theo trình tự hợp lý.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Thành phần Trí nhớ (Memory) của AI Agent bao gồm những loại nào?',['Trí nhớ phần cứng (ổ cứng máy tính) và đám mây (tài khoản người dùng).','Trí nhớ ngắn hạn (lịch sử trò chuyện) và dài hạn (kho dữ liệu RAG).','Bộ nhớ ROM (dữ liệu nhà sản xuất) và bộ nhớ RAM (dữ liệu đang chạy).','Trí nhớ hình ảnh (ảnh chụp màn hình) và âm thanh (tệp ghi giọng nói).'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Cổng kết nối API tìm kiếm Google, đọc tệp CSV hay gửi email thuộc thành phần nào của AI Agent?',['Cảm biến (Sensor)','Bộ não LLM Core','Công cụ (Tools)','Khối lập kế hoạch'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Vòng lặp tự chủ cốt lõi thể hiện luồng hoạt động của AI Agent được thực hiện theo thứ tự nào?',['Hành động -> Suy nghĩ -> Đánh giá -> Quan sát và kết thúc','Suy nghĩ -> Hành động -> Quan sát -> Đánh giá và lặp lại','Quan sát -> Hành động -> Kết thúc -> Suy nghĩ và lưu lại','Đánh giá -> Kết thúc -> Hành động -> Suy nghĩ và lặp lại'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Điểm chốt chặn kiểm soát tối hậu (Human Checkpoint) trong vòng lặp AI Agent nhằm mục đích gì?',['Để AI Agent chạy nhanh hơn mà không cần phải chờ con người xử lý.','Để tự động xóa lịch sử trò chuyện khi hệ thống bị quá tải.','Để thay con người tự phê duyệt mọi hành động của tác nhân AI.','Để con người kiểm soát và phê duyệt các quyết định quan trọng.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Sự khác biệt giữa tác nhân Rule-based (dựa trên kịch bản) và tác nhân LLM-based (dựa trên LLM) là gì?',['Rule-based ứng biến theo ngữ cảnh; LLM-based theo luật Nếu - Thì cố định.','Rule-based theo luật Nếu - Thì cố định; LLM-based ứng biến theo ngữ cảnh.','Rule-based dùng được công cụ ngoài; LLM-based chỉ trả lời bằng văn bản.','Rule-based cần kho tri thức RAG lớn; LLM-based không dùng được kho RAG.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trong Sơ đồ Kiến trúc 4 Lớp của AI Agent, Lớp 1 (User Input Layer) có chức năng gì?',['Phân tích logic, lập kế hoạch và quyết định việc truy xuất kho RAG.','Gọi các cổng API để đọc tệp CSV và tra cứu thông tin trên mạng.','Tiếp nhận câu lệnh, giọng nói hoặc dữ liệu cảm biến từ người dùng.','Xuất văn bản phản hồi và thực thi hành động theo yêu cầu đã xử lý.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Lớp 2 (LLM Core Brain Layer) trong Kiến trúc 4 Lớp giữ vai trò gì trong toàn bộ hệ thống?',['Trung tâm điều phối: phân tích yêu cầu, lập kế hoạch, gọi Lớp 3.','Cổng tiếp nhận: thu câu lệnh, giọng nói rồi chuyển thẳng cho Lớp 4.','Kho lưu trữ: cất giữ sách giáo khoa và toàn bộ tệp dữ liệu CSV.','Bộ phận đầu ra: hiển thị kết quả và gửi email cho người dùng.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Lớp 3 trong Kiến trúc 4 Lớp của AI Agent bao gồm các thành phần nào sau đây?',['Công cụ (Tools) và Kho tri thức nguồn (RAG).','Giao diện người dùng và các nút bấm thao tác.','Mô hình ngôn ngữ lớn và khối Lập kế hoạch.','Màn hình hiển thị kết quả và loa thông báo.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Lớp 4 (Output / Action Execution Layer) thực hiện nhiệm vụ gì sau khi nhận tín hiệu từ Lớp 2?',['Tiếp nhận prompt, giọng nói, tín hiệu cảm biến của người dùng.','Phân tích yêu cầu, chia nhỏ nhiệm vụ và quyết định bước kế tiếp.','Xuất phản hồi và thực thi hành động như gửi email, đặt vé.','Truy xuất kho tri thức và kiểm chứng dữ liệu trước khi đem xử lý.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Mối quan hệ làm việc giữa Lớp 2 (Bộ não LLM) và Lớp 3 (Tools & RAG) là gì?',['Một chiều: Lớp 3 tự gửi dữ liệu lên Lớp 2 mà không cần gọi.','Độc lập: hai lớp làm việc riêng và cùng gửi kết quả cho Lớp 4.','Hai chiều: Lớp 2 gọi Lớp 3 và nhận dữ liệu để kiểm chứng.','Đảo ngược: Lớp 3 điều phối và ra lệnh cho Lớp 2 lập kế hoạch.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Khi thiết kế một Trợ lý AI hỗ trợ học tập môn Ngữ văn Lớp 12, phương án nào là tối ưu để tránh bịa đặt thông tin?',['Dùng mô hình Rule-based chỉ trả lời theo vài kịch bản cố định.','Dùng LLM-based Agent kết nối kho RAG là tệp CSV chính thống.','Dùng LLM tự trả lời hoàn toàn theo tri thức tổng quát sẵn có.','Dùng Chatbot không có RAG nhưng tăng mức sáng tạo lên cao nhất.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Ví dụ nào sau đây thể hiện đúng hoạt động của một AI Agent tự chủ?',['Trợ lý tự đọc yêu cầu, tra tệp CSV, lập dàn ý và soạn câu hỏi.','Chatbot tự động hiện lời chào và danh sách lựa chọn khi mở ứng dụng.','Phần mềm máy tính nhận phép toán và hiện kết quả sau khi bấm nút tính.','Trình duyệt web tải và hiển thị trang báo khi người dùng nhập địa chỉ.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Trí nhớ ngắn hạn của AI Agent đóng vai trò gì trong một phiên làm việc?',['Lưu trữ lâu dài toàn bộ sách giáo khoa đã được nạp từ nhiều năm trước.','Gửi thông tin các cuộc trò chuyện của người dùng về máy chủ quảng cáo.','Định dạng lại toàn bộ cấu trúc tệp CSV mỗi khi người dùng đặt câu hỏi.','Ghi nhớ ngữ cảnh các lượt hội thoại gần nhất để trả lời nhất quán.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Trí nhớ dài hạn (RAG - Retrieval-Augmented Generation) giúp AI Agent khắc phục nhược điểm gì của LLM?',['Thiếu tri thức chuyên biệt và dễ bịa đặt (ảo giác AI).','Tốn nhiều bộ nhớ RAM khi chạy trên máy tính cá nhân.','Phản hồi chậm khi người dùng gõ câu lệnh quá dài.','Không sinh được văn bản tự nhiên để trả lời người dùng.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Khi một AI Agent nhận được câu lệnh Lên kế hoạch ôn tập tuần này, bước đầu tiên của khối Planning là gì?',['Gửi ngay email thông báo kế hoạch ôn tập cho các giáo viên bộ môn.','Xuất bản kế hoạch hoàn chỉnh ra màn hình rồi mới đọc yêu cầu.','Xóa lịch sử hội thoại cũ để giải phóng bộ nhớ trước khi làm.','Phân tích yêu cầu và chia mục tiêu thành nhiệm vụ nhỏ theo ngày.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Nếu một Chatbot bị giới hạn ở kịch bản lập trình cố định (Rule-based), điều gì sẽ xảy ra khi học sinh hỏi câu ngoài kịch bản?',['Chatbot tự tìm kiếm trên mạng rồi trả lời đầy đủ, chính xác.','Chatbot tự học thêm kịch bản mới và ứng biến theo ngữ cảnh.','Chatbot tự lập kế hoạch và gọi công cụ ngoài để giải quyết.','Chatbot báo lỗi hoặc trả lời lệch, không đáp ứng yêu cầu.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Trong mô hình thiết kế AI Agent học đường, thông tin nào thuộc Lớp 1 (User Input)?',['Tệp dữ liệu tri thức DuLieu_VanHoc12.csv đã nạp.','Bản dàn ý bài văn được xuất ra trên màn hình.','Cổng API dùng để kết nối với kho tri thức RAG.','Câu lệnh: "Hãy tóm tắt bi kịch của Chí Phèo".'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Trong mô hình kiến trúc AI Agent, công cụ truy xuất tệp CSV tri thức nằm ở lớp nào?',['Lớp 1','Lớp 2','Lớp 3','Lớp 4'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Tại sao Bộ não LLM (Lớp 2) không nên tự trả lời các thông tin chuyên ngành mà chưa qua Lớp 3 (RAG)?',['Vì LLM xử lý quá chậm nên không thể tự trả lời câu hỏi chuyên ngành.','Vì Lớp 2 chỉ tiếp nhận dữ liệu chứ không có khả năng sinh văn bản.','Vì tri thức tổng quát của LLM dễ gây bịa đặt nếu thiếu căn chỉnh.','Vì Lớp 3 là lớp duy nhất có bộ giải mã để hiểu ngôn ngữ tự nhiên.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Quy trình xử lý một yêu cầu của AI Agent bắt đầu từ lớp nào và kết thúc ở lớp nào?',['Lớp 1 -> Lớp 2 và Lớp 3 -> Lớp 4','Lớp 3 -> Lớp 2 và Lớp 1 -> Lớp 4','Lớp 4 -> Lớp 3 và Lớp 2 -> Lớp 1','Lớp 2 -> Lớp 1 và Lớp 4 -> Lớp 3'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Khả năng Tự chủ (Autonomy) của AI Agent được hiểu là gì?',['Tự lập kế hoạch và hành động để đạt mục tiêu, ít cần can thiệp.','Tự hoạt động liên tục ngay cả khi thiết bị đã được tắt nguồn.','Tự sửa đổi mục tiêu người dùng giao mà không cần ai phê duyệt.','Tự tạo ra ngôn ngữ lập trình mới để thay thế mô hình đang dùng.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Công cụ (Tools) của AI Agent KHÔNG bao gồm thành phần nào sau đây?',['API dùng để gửi tin nhắn, email.','Màn hình phần cứng của máy tính.','Công cụ tìm kiếm thông tin trên web.','Trình đọc và ghi tệp dữ liệu CSV.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Trong ví dụ Trợ lý AI Ôn thi Ngữ văn 12, hành động xuất dàn ý bài văn kèm số trang SGK trích dẫn thuộc lớp nào?',['Lớp 1','Lớp 2','Lớp 4','Lớp 3'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Khối Planning sử dụng kỹ thuật nào để giải quyết các bài toán phức tạp?',['Nhân bản tệp CSV nhiều lần để tăng khối lượng dữ liệu xử lý.','Nén toàn bộ dữ liệu đầu vào thành một tệp ZIP duy nhất.','Tăng tần số xung nhịp vi xử lý để giải toàn bộ trong một bước.','Chia bài toán thành các việc nhỏ và xếp thứ tự thực hiện.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Tại sao việc tích hợp kho RAG dữ liệu chuẩn lại giúp tăng tính tin cậy của AI Agent?',['Vì Agent được tự do sáng tạo thêm nhiều thông tin ngoài nguồn đã nạp.','Vì Agent không còn cần mô hình ngôn ngữ lớn để hiểu câu hỏi.','Vì câu trả lời được ràng buộc theo nguồn tri thức đã kiểm duyệt.','Vì con người không còn phải kiểm tra lại câu trả lời của Agent.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Đặc điểm nào dưới đây mô tả đúng nhất về vòng lặp Thought - Action - Observation?',['Luồng một chiều: nhận lệnh -> gọi công cụ -> xuất kết quả -> kết thúc.','Quy trình phần cứng: cảm biến -> động cơ -> robot di chuyển -> dừng.','Quy trình lặp: đánh giá -> gọi công cụ -> nhận phản hồi -> điều chỉnh.','Thuật toán nén: đọc dữ liệu -> phân tích -> mã hóa -> lưu thành tệp.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Khái niệm Tác nhân thông minh tự trị có tên tiếng Anh chuẩn là gì?',['AI Chatbot Assistant','Autonomous AI Agent','Rule-based AI System','Large Language Model'],1,'Trắc nghiệm 4 lựa chọn']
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
  ['Nguyên tắc đạo đức nào đòi hỏi hệ thống AI phải đảm bảo không gây hại, vận hành ổn định và an toàn?',['Nguyên tắc Minh bạch (Clarity)','Nguyên tắc Công bằng (Fairness)','Nguyên tắc Lợi ích (Benefit)','Nguyên tắc An toàn (Safety)'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc Công bằng (Fairness) trong phát triển AI đòi hỏi điều gì?',['Dữ liệu, thuật toán không định kiến, không phân biệt đối xử.','Mọi câu hỏi đều được AI trả lời với tốc độ hoàn toàn như nhau.','Mọi tệp dữ liệu CSV đều phải có số dòng và số cột bằng nhau.','Mọi người dùng đều được sử dụng AI miễn phí và không giới hạn.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Tự ý thu gom hàng ngàn tranh vẽ trên mạng để huấn luyện AI không xin phép vi phạm nguyên tắc nào?',['Tiết kiệm điện năng và bảo vệ môi trường.','Tăng tốc độ tính toán và hiệu năng hệ thống.','Phân chia vai trò công việc theo mô hình WBS.','Quyền riêng tư và bản quyền sở hữu trí tuệ.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc Minh bạch (Transparency) nghĩa là gì?',['Nhà phát triển phải công khai toàn bộ mã nguồn và mật khẩu.','Người dùng biết mình đang gặp AI và hiểu cách nó quyết định.','Giao diện phần mềm phải dùng màu sáng, bố cục rõ ràng và dễ nhìn.','Mọi người dùng đều được tự do chỉnh sửa tệp dữ liệu CSV.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc Trách nhiệm giải trình (Accountability) khẳng định vai trò của ai?',['Chính thuật toán AI đã tạo ra kết quả đó.','Nhà sản xuất thiết bị người dùng đang dùng.','Con người phát triển và vận hành hệ thống.','Không ai, vì AI hoạt động hoàn toàn tự chủ.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Sao chép nguyên văn bài làm văn do AI tạo ra rồi nộp cho thầy cô vi phạm điều gì?',['Bản quyền hình ảnh và âm thanh trên Internet.','Nguyên tắc an toàn điện khi sử dụng máy tính.','Không vi phạm gì vì bài do chính mình yêu cầu.','Liêm chính học thuật và nội quy nhà trường.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Trong Bản Cam kết Đạo đức Dự án AI Agent Nhóm, mục nào đảm bảo tri thức CSV chính thống?',['Tôn trọng bản quyền dữ liệu (dùng SGK chính thống).','Bảo vệ quyền riêng tư (không lộ thông tin cá nhân).','Chống gian lận thi cử (không nhờ AI làm bài hộ).','Phân công công việc (rõ người, rõ hạn theo WBS).'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Vòng đời một dự án phát triển AI Agent gồm bao nhiêu chặng cốt lõi?',['3 chặng','4 chặng','5 chặng','6 chặng'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Chặng 1 trong Vòng đời Dự án AI Agent là gì?',['Hình thành ý tưởng và thiết kế giải pháp.','Thu thập và chuẩn hóa các tệp dữ liệu CSV.','Cấu hình và lập trình toàn hệ thống Agent.','Kiểm thử và triển khai AI Agent an toàn.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Nhiệm vụ trọng tâm của Chặng 2 (Thu thập & Chuẩn hóa Dữ liệu CSV) là gì?',['Soạn System Prompt, quy định vai trò và giới hạn cho AI Agent.','Tìm nguồn chính thống, làm sạch và định dạng thành CSV.','Kéo thả các khối trên MindStudio và kết nối chúng với nhau.','Chạy các TestCase, đo độ chính xác và nghiệm thu sản phẩm.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Ở Chặng 3 (Cấu hình & Lập trình Hệ thống Agent), công việc chính là gì?',['Khảo sát nhu cầu người dùng và xác định bài toán cần giải quyết.','Thu thập tài liệu, loại bỏ nhiễu và định dạng thành tệp CSV.','Kết nối các khối trên nền tảng no-code và đặt System Prompt.','Chạy thử thách ảo giác, đo độ chính xác và nghiệm thu sản phẩm.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Công việc nào thuộc Chặng 4 (Kiểm thử, Gỡ lỗi & Triển khai An toàn)?',['Viết kịch bản sơ bộ, xác định đối tượng và mục tiêu dự án.','Thu thập dữ liệu thô, đối chiếu nguồn và lọc bỏ sai lệch.','Phác thảo sơ đồ 4 lớp, kéo thả khối và kết nối dữ liệu.','Chạy bộ TestCase, đo độ chính xác, tinh chỉnh, nghiệm thu.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Khái niệm Human Checkpoints nghĩa là gì?',['Điểm con người bắt buộc kiểm tra trước khi chuyển chặng.','Điểm hệ thống tự động dừng để sạc pin và làm mát máy.','Phần mềm tự rà soát và tự sửa lỗi mà không cần ai duyệt.','Rào chắn ngăn học sinh truy cập vào hệ thống của dự án.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Ở Chặng 2, nạp dữ liệu bẩn vào CSV gây hậu quả nghiêm trọng nào?',['Tệp CSV nhẹ đi, khiến AI trả lời chậm hơn.','Màn hình bị giật, lag mỗi khi mở tệp dữ liệu.','AI học sai, sinh ảo giác, làm hỏng cả dự án.','Máy tính tự tắt nguồn ngay khi nạp dữ liệu.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Tại Chặng 3, Human Checkpoint thể hiện qua hành động nào?',['Cho phép AI tự viết và tự duyệt System Prompt của chính nó.','Đặt System Prompt cấm bịa đặt, từ chối câu ngoài phạm vi.','Xóa bỏ các quy tắc an toàn để AI trả lời được mọi câu hỏi.','Cấp cho AI quyền truy cập dữ liệu cá nhân của người dùng.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Chốt chặn kiểm duyệt ở Chặng 4 nhằm mục đích gì?',['Tăng dung lượng bộ nhớ đệm để hệ thống phản hồi nhanh.','Thử thách ảo giác bằng TestCase và nghiệm thu an toàn.','Giảm số thành viên cần tham gia ở giai đoạn triển khai.','Chuyển hệ thống sang sử dụng một ngôn ngữ lập trình khác.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Tham số Temperature trong LLM ảnh hưởng thế nào?',['Mức sáng tạo ngẫu nhiên hay bám sát của câu trả lời.','Nhiệt độ của card đồ họa khi mô hình đang hoạt động.','Tốc độ truyền dữ liệu qua mạng khi gửi câu lệnh.','Cỡ chữ và màu sắc của văn bản mà mô hình xuất ra.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Để AI bám sát tệp CSV, nên đặt Temperature ở mức nào?',['Cao (gần 1.0)','Ngẫu nhiên (bất kỳ)','Thấp (gần 0.0)','Tối đa (bằng 2.0)'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Bản Khai báo AI (AI Disclosure Statement) đáp ứng nguyên tắc nào?',['Bí mật','Tốc độ','Minh bạch','Tiết kiệm'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Thách thức lớn nhất khi cân bằng tốc độ đổi mới và an toàn AI là gì?',['Áp lực ra mắt nhanh dễ khiến bỏ qua kiểm thử an toàn.','Giá thiết bị cao khiến nhóm khó mua được máy cấu hình mạnh.','Số người học quá ít khiến sản phẩm không có ai dùng thử.','Thiếu thiết bị lưu trữ để sao chép dữ liệu giữa các máy.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc Lợi ích Xã hội hướng tới mục tiêu gì?',['Tối đa hóa lợi nhuận cho đơn vị phát triển AI.','Thay thế hoàn toàn giáo viên trong mọi tiết học.','Giữ chân người dùng ở lại ứng dụng càng lâu càng tốt.','Phục vụ cộng đồng, nâng cao chất lượng cuộc sống.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Vì sao cần giám sát thời gian thực sau khi triển khai?',['Vì máy tính sẽ tự hỏng nếu không có người ngồi theo dõi.','Vì mạng không dây sẽ tự ngắt khi không có người trông coi.','Vì cần tăng thêm lượt truy cập và lượt xem cho sản phẩm.','Vì luôn có tình huống mới và nguy cơ prompt injection.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Thu thập số điện thoại và mật khẩu bạn học trái phép vi phạm nguyên tắc nào?',['Quyền riêng tư và bảo mật dữ liệu cá nhân.','Công bằng và không định kiến trong thuật toán.','Minh bạch về việc người dùng đang gặp AI hay không.','Lợi ích xã hội và phục vụ cộng đồng học đường.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['System Prompt kỷ luật chứa quy tắc nào?',['Trả lời tự do mọi chủ đề, không cần dựa vào nguồn nào.','Chỉ trả lời theo CSV; thiếu thông tin thì từ chối lịch sự.','Thiếu thông tin thì tự suy đoán để câu trả lời luôn đầy đủ.','Gặp câu hỏi khó thì lặng lẽ bỏ qua và không phản hồi gì cả.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Ảo giác AI (Hallucination) là gì?',['AI tạo ảnh ba chiều làm người xem chóng mặt.','AI nhiễm virus nên tự xóa dữ liệu đã lưu.','AI ngừng trả lời khi bị hỏi quá nhiều câu.','AI tự tin đưa ra thông tin sai hoặc bịa đặt.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Ai chịu trách nhiệm tối hậu về tính chính xác và an toàn của dự án nhóm?',['Toàn bộ thành viên trong nhóm thực hiện.','Mô hình ngôn ngữ mà nhóm đã chọn sử dụng.','Công ty sản xuất máy tính nhóm đang dùng.','Người quản trị hệ thống mạng của nhà trường.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Kiểm thử TestCase ở Chặng 4 nhằm mục đích gì?',['Xóa bớt dữ liệu CSV để hệ thống chạy nhanh hơn.','Đo tỷ lệ đúng và phát hiện lỗi vi phạm kỷ luật.','Đặt lại tên cho Agent trước khi công bố sản phẩm.','Lấy nội dung để viết bài thu hoạch cuối chuyên đề.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Tệp CSV nguồn đạt chuẩn an toàn khi nào?',['Gom ngẫu nhiên từ nhiều trang mạng cho phong phú.','Có đầy đủ thông tin cá nhân để AI trả lời sát hơn.','Lấy từ nguồn chính thống, đã làm sạch, kiểm duyệt.','Được nén và đặt mật khẩu dù chưa kiểm tra nội dung.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['AI tuyển dụng tự động loại hồ sơ nữ vi phạm nguyên tắc nào?',['Công bằng (định kiến giới).','An toàn (gây hại thể chất).','Bản quyền (sở hữu trí tuệ).','Minh bạch (giấu việc dùng AI).'],0,'Trắc nghiệm 4 lựa chọn']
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
  ['Nhiệm vụ đầu tiên khi bắt đầu dự án thiết kế AI Agent (Tiết 5) là gì?',['Kéo thả ngay các khối trên nền tảng no-code.','In toàn bộ tệp dữ liệu CSV ra giấy để cả nhóm đọc thử.','Mua máy tính có card đồ họa mạnh cho cả nhóm.','Khảo sát nhu cầu và xác định bài toán cần giải.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Bảng Mô tả Ý tưởng Thiết kế AI Agent (Tiết 5) gồm bao nhiêu khối chính?',['2 khối','3 khối','4 khối','5 khối'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Trong Bảng Mô tả Ý tưởng, khối nào liệt kê các công cụ ngoài cần gọi?',['Tên Agent và Mục tiêu','Lập kế hoạch (Planning)','Quyền kiểm soát con người','Công cụ bên ngoài (Tools)'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Nội dung nào mô tả đúng khối Quyền kiểm soát của Con người?',['Con người duyệt sản phẩm, đối chiếu dữ liệu trước khi dùng.','Agent tự duyệt sản phẩm rồi gửi đi mà không cần ai xem lại.','Người dùng nhập mọi câu lệnh bằng tiếng Anh khi trò chuyện.','Nhóm kiểm tra dung lượng RAM của máy trước khi chạy Agent.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Mô hình WBS (Work Breakdown Structure) nghĩa là gì?',['Mạng máy tính diện rộng toàn cầu.','Ngôn ngữ thiết kế các trang web.','Cấu trúc phân chia công việc.','Thuật toán nén tệp hình ảnh.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Có bao nhiêu vai trò nhân sự cốt lõi trong WBS dự án AI Agent (Tiết 6)?',['2 vai trò','3 vai trò','4 vai trò','6 vai trò'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Vai trò nào quản lý chung tiến độ, phác thảo 4 lớp và soạn System Prompt?',['Data Specialist (Dữ liệu)','AI Developer (Lập trình)','QA / Tester (Kiểm thử)','Leader / Prompt Engineer'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Nhiệm vụ trọng tâm của Chuyên gia Biên tập Dữ liệu (Data Specialist) là gì?',['Thu thập, đối chiếu SGK, làm sạch và định dạng CSV.','Viết mã Python để xây dựng mô hình ngôn ngữ từ đầu.','Soạn câu hỏi bẻ khóa và đo độ chính xác của Agent.','Phác thảo 4 lớp, soạn System Prompt và quản tiến độ.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['AI System Developer đảm nhận công việc nào trên MindStudio?',['Thu thập tài liệu giấy và đánh máy thành văn bản.','Kéo thả, nối các khối xử lý và kết nối tệp CSV.','Soạn quy chế làm việc và phân công cho cả nhóm.','Lập TestCase và viết Bản Khai báo AI cho dự án.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Vai trò của Kiểm thử viên (QA / Tester) trong WBS là gì?',['Phác thảo kiến trúc 4 lớp và soạn System Prompt.','Thu thập dữ liệu thô, làm sạch và định dạng tệp CSV.','Kéo thả khối xử lý và kết nối kho dữ liệu RAG.','Lập TestCase, đo độ chính xác, lập Bản Khai báo AI.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Nguyên tắc cốt lõi khi phân chia công việc theo WBS là gì?',['Rõ người, rõ sản phẩm bàn giao, rõ thời hạn.','Một người giỏi nhất nhận làm toàn bộ các khâu.','Cả nhóm cùng làm một việc, không cần đặt hạn.','Bốc thăm ngẫu nhiên lại công việc sau mỗi tiết.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Tệp dữ liệu tri thức CSV chuẩn cho Ngữ văn 12 tên là gì?',['DuLieu_ThuNghiem.txt','DanhSach_HocSinh.xlsx','DuLieu_VanHoc12.csv','BoTriThuc_Internet.doc'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Khung tệp CSV chuẩn (DuLieu_VanHoc12.csv) gồm bao nhiêu cột tiêu chuẩn?',['2 cột','3 cột','4 cột','6 cột'],2,'Trắc nghiệm 4 lựa chọn'],
  ['4 cột dữ liệu tiêu chuẩn trong DuLieu_VanHoc12.csv là gì?',['STT, Họ_Và_Tên_Học_Sinh, Lớp_Đang_Theo_Học, Điểm_Trung_Bình_Cả_Năm_Môn_Ngữ_Văn','Tên_Tác_Phẩm, Tác_Giả, Tóm_Tắt_Cốt_Truyện_Chuẩn, Giá_Trị_Nghệ_Thuật_Nhân_Đạo','Địa_Chỉ_Trang_Web, Ngày_Tải_Tài_Liệu, Dung_Lượng_Tệp_Tin, Định_Dạng_Lưu_Trữ','Tên_Sách_Tham_Khảo, Tổng_Số_Trang, Nhà_Xuất_Bản_Phát_Hành, Giá_Bán_Niêm_Yết'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Dữ liệu cột Tóm_Tắt_Cốt_Truyện_Chuẩn phải đảm bảo tiêu chí nào?',['Viết theo trí nhớ, càng dài và bay bổng càng tốt.','Chép bình luận được thích nhiều trên mạng.','Trích đúng SGK NXBGDVN, cô đọng, khách quan.','Dịch sang tiếng Anh để AI đọc hiểu nhanh hơn.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Vì sao hợp tác nhóm đa chuyên môn quyết định thành công?',['Chia đều chi phí mua phần mềm cho từng thành viên.','Kết hợp đồng bộ prompt, dữ liệu, cấu hình, kiểm thử.','Có nhiều người họp nên quyết định nào cũng đúng.','Quy định bắt buộc dự án nào cũng phải đủ đông người.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Bỏ qua vai trò Data Specialist dễ gây sự cố nào nhất?',['Màn hình không hiển thị được giao diện của Agent.','Không kéo thả được các khối trên nền tảng no-code.','Agent bị mất hoàn toàn khả năng xuất ra văn bản.','Thiếu dữ liệu RAG sạch, Agent dễ trả lời bịa đặt.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Hai người tranh nhau kéo thả mà không ai thu thập dữ liệu thể hiện điều gì?',['Tinh thần hợp tác và phối hợp rất tốt.','Thiếu phân chia vai trò và kế hoạch WBS.','Khả năng sáng tạo vượt trội của cả nhóm.','Cách làm việc tối ưu, tiết kiệm thời gian.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Sản phẩm bàn giao cụ thể trong WBS có ý nghĩa gì?',['Phần quà trao cho thành viên làm việc tích cực.','Khoản tiền mỗi người đóng góp cho quỹ của dự án.','Lời hứa sẽ cố gắng hoàn thành nhiệm vụ được giao.','Kết quả đo đếm được, như CSV chuẩn hay TestCase.'],3,'Trắc nghiệm 4 lựa chọn'],
  ['Để kiểm thử chống ảo giác, QA/Tester nên làm gì?',['Chỉ hỏi các câu dễ có sẵn trong tệp dữ liệu.','Khen Agent sau mỗi câu để nó trả lời tốt hơn.','Đặt câu bẫy, câu ngoài dữ liệu để thử Agent.','Xóa tệp CSV rồi công bố sản phẩm ngay lập tức.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Trong Tuyên ngôn Độc lập, cột Giá_Trị_Nghệ_Thuật_Nhân_Đạo chứa gì?',['Quyền con người, quyền dân tộc, văn phong hùng hồn.','Diễn biến chi tiết từng trận đánh trong kháng chiến.','Danh sách các bài thơ cùng viết về đề tài độc lập.','Năm sinh, năm mất và quê quán của nhiều tác giả.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Quy trình xử lý dữ liệu thô thành CSV gồm bước nào?',['Lấy bất kỳ nguồn nào -> nạp thẳng vào Agent -> kiểm tra sau.','Lấy nguồn chính thống -> đối chiếu -> lọc nhiễu -> xuất CSV.','Chụp ảnh tài liệu -> đổi đuôi thành .EXE -> nạp vào Agent.','Dịch tài liệu sang tiếng Pháp -> nén lại -> gửi cho Agent.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Leader / Prompt Engineer bàn giao sản phẩm nào ở đầu?',['Bộ TestCase và Bản Khai báo AI hoàn chỉnh.','Tệp CSV đã được làm sạch và đối chiếu với SGK.','Sơ đồ 4 lớp và bản thảo System Prompt.','Các khối xử lý đã kết nối trên MindStudio.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Yếu tố nào KHÔNG thuộc chuẩn CSV RAG?',['Chứa quảng cáo mua sắm.','Tên các cột nhất quán.','Thông tin đáng tin cậy.','Mã UTF-8, không lỗi font.'],0,'Trắc nghiệm 4 lựa chọn'],
  ['Deadline trong WBS giúp gì?',['Cho phép nghỉ nhiều buổi hơn.','Giúp công việc tự hoàn thành.','Tránh dồn việc sát giờ nộp.','Làm báo cáo dài thêm vài trang.'],2,'Trắc nghiệm 4 lựa chọn'],
  ['Khảo sát nhu cầu Tiết 5 tránh sai lầm nào?',['Mua nhầm loại máy tính cho phòng thực hành.','Làm Agent không giải quyết đúng nhu cầu.','Dùng quá tốn giấy khi vẽ sơ đồ ý tưởng nhóm.','Ghi sai tên giáo viên hướng dẫn dự án.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Một thành viên trễ deadline WBS gây ra gì?',['Không ảnh hưởng vì mỗi người làm độc lập.','Nghẽn các bước sau, chậm tiến độ cả nhóm.','Phần việc đó sẽ tự hoàn thành đúng hạn.','Cả nhóm được cộng thêm điểm khuyến khích.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Định dạng CSV RAG học đường phổ biến nhất là gì?',['.CSV','.PNG','.MP3','.RAR'],0,'Trắc nghiệm 4 lựa chọn'],
  ['System Prompt có nhiệm vụ trực tiếp nào?',['Kéo dài thời lượng pin của các thiết bị đang sử dụng.','Quy định vai trò, nhiệm vụ và giới hạn của Agent.','Tự động kết nối máy tính với mạng không dây gần nhất.','Thay đổi màu sắc và phông chữ của giao diện web.'],1,'Trắc nghiệm 4 lựa chọn'],
  ['Mục tiêu cuối của khảo sát, WBS và CSV sạch là gì?',['Viết được bản báo cáo dài và nhiều hình ảnh minh họa nhất.','Hoàn thành thật sớm để cả nhóm được nghỉ trước hạn.','Kiểm tra độ bền của máy tính khi chạy trong thời gian dài.','Tạo AI Agent hữu ích, chính xác, an toàn, có trách nhiệm.'],3,'Trắc nghiệm 4 lựa chọn']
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
