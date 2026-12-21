# Quest Lab Online

학생 온라인 학습 화면 (SD1 2권). Firebase 연결 전에는 시험 모드(이 기기에만 저장)로 돌아요.

- 학생 화면: `index.html` — 원생 ID + 비밀번호 6자리로 로그인, 퀴즈·쓰기·녹음 제출
- 선생님 검토 화면: `teacher.html` — 녹음 재생, WCPM 수정, 쓰기 승인·피드백, 레슨 등급(포인트북), 학생 계정
- 연결 설정: `js/firebase-config.js`, 보안 규칙: `firestore.rules`, `storage.rules`
- 설정 방법: [SETUP.md](SETUP.md)
