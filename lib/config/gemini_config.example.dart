/// Cấu hình công khai cho ứng dụng. Gemini API key không được đặt ở đây.
class GeminiConfig {
  static const String proxyUrl = String.fromEnvironment('SUPABASE_URL');
  static const String supabaseAnonKey =
      String.fromEnvironment('SUPABASE_ANON_KEY');
}
