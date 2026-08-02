# La Bàn Ngành Học

Chatbot hướng nghiệp tiếng Việt dành cho học sinh THPT. Ứng dụng có giao diện chat dạng bubble, gợi ý câu hỏi, tự cuộn cuộc trò chuyện và trạng thái chờ khi Gemini phản hồi.

## Cấu hình Gemini

1. Tạo API key trong [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Mở [gemini_config.dart](lib/config/gemini_config.dart) và dán key vào `apiKey`.
3. Nếu cần, đổi tên model trong biến `model` tại chính file này.
4. Chạy ứng dụng bình thường bằng nút Run của IDE — không cần `--dart-define`.

File cấu hình thật được Git bỏ qua. File [gemini_config.example.dart](lib/config/gemini_config.example.dart) là mẫu để các thành viên khác tạo cấu hình cục bộ của họ.

Ứng dụng gọi Gemini thông qua Supabase Edge Function. Gemini API key chỉ được lưu bằng Supabase Secret, không đặt trong Flutter Web hoặc Git.

## GitHub Pages

Workflow [deploy-pages.yml](.github/workflows/deploy-pages.yml) sẽ tự build Flutter Web và triển khai khi có push lên nhánh `main`. Sau lần chạy thành công, ứng dụng ở `https://leuyennhi67.github.io/huong_nghiep_chatbot/`.

Để bật proxy cho bản Pages, thêm `SUPABASE_URL` và `SUPABASE_ANON_KEY` trong **Settings → Secrets and variables → Actions**. Đây là các giá trị kết nối công khai; Gemini API key chỉ đặt trong Supabase Secret `GEMINI_API_KEY`.

## Supabase Auth và Gemini proxy

Edge Function `gemini-chat` yêu cầu người dùng đăng nhập bằng email magic link. Trong Supabase Dashboard, thêm `https://leuyennhi67.github.io/huong_nghiep_chatbot/` vào **Authentication → URL Configuration → Redirect URLs**.

Tạo Gemini API key mới, rồi lưu bằng **Edge Functions → Secrets** với tên `GEMINI_API_KEY` (có thể thêm `GEMINI_MODEL` nếu muốn đổi model). Không dùng lại key cũ đã từng nằm trong cấu hình local.
