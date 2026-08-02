# La Bàn Ngành Học

Chatbot hướng nghiệp tiếng Việt dành cho học sinh THPT. Ứng dụng có giao diện chat dạng bubble, gợi ý câu hỏi, tự cuộn cuộc trò chuyện và trạng thái chờ khi Gemini phản hồi.

## Cấu hình Gemini

1. Tạo API key trong [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Mở [gemini_config.dart](lib/config/gemini_config.dart) và dán key vào `apiKey`.
3. Nếu cần, đổi tên model trong biến `model` tại chính file này.
4. Chạy ứng dụng bình thường bằng nút Run của IDE — không cần `--dart-define`.

File cấu hình thật được Git bỏ qua. File [gemini_config.example.dart](lib/config/gemini_config.example.dart) là mẫu để các thành viên khác tạo cấu hình cục bộ của họ.

Ứng dụng gọi Gemini `generateContent` qua HTTP và gửi lịch sử cuộc trò chuyện để tư vấn liên tục. Với ứng dụng phát hành thực tế, hãy gọi Gemini qua backend của bạn để không đưa API key vào bản cài khách.

## GitHub Pages

Workflow [deploy-pages.yml](.github/workflows/deploy-pages.yml) sẽ tự build Flutter Web và triển khai khi có push lên nhánh `main`. Sau lần chạy thành công, ứng dụng ở `https://leuyennhi67.github.io/huong_nghiep_chatbot/`.

Để bật Gemini cho bản Pages, thêm repository secret `GEMINI_API_KEY` trong **Settings → Secrets and variables → Actions**. Workflow dùng secret này lúc biên dịch và không lưu key trong Git.
