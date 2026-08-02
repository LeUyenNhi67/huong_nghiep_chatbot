import 'package:flutter_test/flutter_test.dart';
import 'package:huong_nghiep_chatbot/main.dart';

void main() {
  testWidgets('shows the Vietnamese career guidance chat', (tester) async {
    await tester.pumpWidget(const CareerCompassApp());

    expect(find.text('La Bàn Ngành Học'), findsOneWidget);
    expect(find.textContaining('Chào bạn!'), findsOneWidget);
    expect(find.byTooltip('Gửi tin nhắn'), findsOneWidget);
  });
}
