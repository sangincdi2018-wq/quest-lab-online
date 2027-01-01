/* Quest Lab Online — Firebase 연결 설정
   Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에서 보이는 firebaseConfig 값을 아래 null 자리에 붙여 넣어요.
   null 이면 앱은 지금처럼 '시험 모드'(이 기기에만 저장)로 돌아요. */
window.QL_FIREBASE = {
  apiKey: "AIzaSyBiHxboiqS0w7nDi-e-HdLhd5OBHjHoEh0",
  authDomain: "quest-lab-online.firebaseapp.com",
  projectId: "quest-lab-online",
  storageBucket: "quest-lab-online.firebasestorage.app",
  messagingSenderId: "975710764558",
  appId: "1:975710764558:web:114312e8952f41bf46865f"
};
/* 예시
window.QL_FIREBASE = {
  apiKey: "AIza...",
  authDomain: "quest-lab-online.firebaseapp.com",
  projectId: "quest-lab-online",
  storageBucket: "quest-lab-online.firebasestorage.app",
  messagingSenderId: "...",
  appId: "..."
};
*/

/* 클로드 쓰기 채점. null 이면 선생님이 직접 채점해요.
   채점 계정과 예약 작업을 연결한 뒤 { when: '매주 일요일 밤' } 처럼 채점하는 때를 적으면 켜져요.
   rec: 'trial' 을 더하면 녹음도 채점하되 점수는 선생님 평가와 비교만 하고, rec: true 면 자동으로 끝내요 (firestore.rules 와 storage.rules 를 다시 게시하고, 녹음까지 적힌 동의서를 받은 뒤에만). */
window.QL_AI = { when: '매일 밤' };

/* 교재 정보: 제출물에 함께 저장돼요 */
window.QL_BOOK = 'SD1-2';
