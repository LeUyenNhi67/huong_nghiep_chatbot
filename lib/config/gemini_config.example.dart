/// Mẫu cấu hình Gemini cho CI/CD. Workflow GitHub Pages sẽ sao chép file này
/// thành `gemini_config.dart` và có thể truyền key bằng --dart-define.
class GeminiConfig {
  static const String apiKey = String.fromEnvironment('GEMINI_API_KEY');
  static const String model = 'gemini-3.5-flash';
}
