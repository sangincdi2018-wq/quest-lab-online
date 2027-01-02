# Quest Lab Online · Firebase 연결 방법

학생 결과·녹음을 선생님께 보내려면 Firebase 프로젝트를 한 번 만들어 연결해요. 구글 계정 **sangincdi2018** 로 진행해요. 30분쯤 걸려요.

> 보호자 동의를 받기 전에는 실제 학생 정보를 넣지 않아요. 연결 시험은 가상 학생(예: TEST01)으로 해요.

## 1. 프로젝트 만들기
1. https://console.firebase.google.com 에 sangincdi2018 계정으로 들어가요.
2. **프로젝트 추가** → 이름 `quest-lab-online` → Google 애널리틱스는 **사용 안 함** → 만들기.

## 2. 요금제 (녹음 저장에 필요)
- 녹음 파일 저장소(Cloud Storage)는 새 프로젝트에서 **Blaze(종량제)** 요금제가 있어야 켜져요. 카드 등록이 필요해요.
- 시범 규모(학생 수십 명, 녹음 수백 개)는 서울 리전 기준으로 한 달 몇백 원 수준이에요. 퀴즈·글·로그인(Firestore·Authentication)은 무료 범위 안이에요.
- 왼쪽 아래 **업그레이드** → Blaze → 결제 계정 연결. 이어서 **예산 알림**을 1만 원 정도로 걸어 두면 예상보다 많이 쓰일 때 메일이 와요.

## 3. 로그인 켜기
1. 빌드 → **Authentication** → 시작하기.
2. 로그인 방법에서 **이메일/비밀번호** 사용 설정 (학생용, 실제 메일은 가지 않아요).
3. 같은 곳에서 **Google** 사용 설정 (선생님용, 지원 이메일은 sangincdi2018 계정).
4. Authentication → 설정 → **승인된 도메인** → 도메인 추가: `sangincdi2018-wq.github.io`

## 4. 데이터베이스 (Firestore)
1. 빌드 → **Firestore Database** → 데이터베이스 만들기.
2. 위치 **asia-northeast3 (서울)** → **프로덕션 모드**로 시작.
3. **규칙** 탭 → 이 저장소의 `firestore.rules` 내용을 통째로 붙여 넣고 **게시**.
4. **데이터** 탭 → 컬렉션 시작 → 컬렉션 ID `staff` → 문서 ID에 원장님 구글 주소(소문자, 예 `sangincdi2018@gmail.com`) → 필드 `admin`(boolean) = `true`, `name`(string) = 원장님 이름 → 저장.
   다른 선생님은 나중에 검토 화면 '선생님 · 레슨 관리' 탭에서 추가해요.

## 5. 녹음 저장소 (Storage)
1. 빌드 → **Storage** → 시작하기 → 위치 **asia-northeast3 (서울)** → 프로덕션 모드.
2. **규칙** 탭 → `storage.rules` 내용을 붙여 넣고 **게시**.

## 6. 앱 연결
1. 프로젝트 개요 옆 톱니바퀴 → **프로젝트 설정** → 내 앱 → 웹(`</>`) 아이콘 → 앱 닉네임 `quest-lab-web` → 등록 (호스팅은 체크하지 않아요).
2. 화면에 나오는 `firebaseConfig = { ... }` 값을 복사해서 Claude에게 붙여 주면 `js/firebase-config.js`에 넣어 드려요. (이 값은 공개돼도 괜찮은 값이에요. 데이터는 위 보안 규칙이 지켜요.)

## 7. 확인
1. https://sangincdi2018-wq.github.io/quest-lab-online/teacher.html → 구글 로그인 → 학생 계정 탭에서 가상 학생 `TEST01, 테스트, Test, SD1 TEST` 추가 → 동의 체크 → 계정 만들기.
2. 휴대폰으로 https://sangincdi2018-wq.github.io/quest-lab-online/ → TEST01 + 비밀번호로 로그인 → '소리 내어 읽기' 녹음 보내기.
3. 검토 화면에서 녹음이 들리고 승인·WCPM이 저장되면 끝이에요.

## 구조 (참고)
| 곳 | 내용 | 누가 읽나 |
| --- | --- | --- |
| `staff/{구글주소}` | 선생님 목록 (`admin` 이면 목록 편집) | 선생님 |
| `students/{원생ID}` | 학생 명단·비밀번호·보호자 동의 | 선생님만 |
| `members/{uid}` | 로그인 계정 → 원생ID·이름·반 | 본인, 선생님 |
| `logins/{원생ID}` | 로그인 버전 번호만 (개인정보 없음) | 누구나(하나씩) |
| `subs/{id}` | 제출물(퀴즈 점수·글·녹음 경로·WCPM), 검토 결과 | 본인, 선생님 |
| `grades/{반_L레슨}` | 선생님이 정한 포인트북 등급 | 선생님만 |
| `content/{과정id}` | 레슨 내용 JSON (예: `SP1-2`, 교재 지문 포함) | 로그인한 학생, 선생님 (올리기는 관리자) |
| `content/voice_{과정}_L{레슨}` 과 `…_{버전}_{번호}` | 레슨 음성(Kira) 목록과 mp3 조각. 레슨 내용과 같은 곳에서 음성 파일(.json)을 올려요. 올린 레슨과 올린 때는 그 화면의 권마다 보여요 | 로그인한 학생, 선생님 (올리기는 관리자) |
| Storage `rec/{uid}/…` | 녹음 파일 | 본인, 선생님 |

학생은 자기 제출물만 만들고 읽을 수 있고, 검토 결과를 고칠 수 없어요. 직원 데이터(운영 시스템)는 Firebase에 없어요.

## 과정 추가 (SP1부터)
- 저장소가 공개라서 교재 지문이 든 레슨 내용은 여기에 넣지 않아요. 검토 화면 '선생님 · 레슨 관리' 탭에서 관리자가 레슨 내용 파일(.json)을 올려요.
- 과정은 반 이름(단계)과 오늘 날짜(권)로 정해져요. `SD1`, `Seed 1`, `SP1`~`SP3`, `Sprout 1`처럼 단계가 들어 있으면 그 단계, 없으면 `SD1`이에요. (`js/cloud.js`의 `QL.levelOf`, `QL.booksOf`)
- 권은 `js/schedule.js`의 수업일로 정해요. 새 권은 첫 수업 3일 전부터 먼저 열리고, 학생은 Star Map에서 지난 권도 고를 수 있어요. 반 이름에 요일이 없으면 2권이에요.
- 그 권을 아직 안 올렸으면 같은 단계의 가까운 권이 대신 열려요. 한 권도 없으면 "준비하고 있어요"가 보여요.
- 과정id는 `단계-권`이에요. 예: `SD1-1`, `SD1-3`, `SP2-1`. 음성은 `voice_과정id_…`로 올라가요.
- 올린 뒤 `index.html?preview=SP1-2`를 선생님 계정으로 열면 제출 없이 학생 화면을 볼 수 있어요.
- 퇴원생: 선생님 화면 → 학생 계정 → '로그인 막기'. `members/{uid}`를 지워 로그인·레슨 내용·제출을 막고, 제출물과 성적은 남겨요. '로그인 다시 열기'를 누르면 쓰던 비밀번호로 다시 들어와요.
- `firestore.rules`가 바뀌면 Firebase 콘솔에서 다시 게시해야 해요.

## 클로드 쓰기 채점
- 예약 작업이 하루 한 번 `subs` 중 `kind=writing`, `status=new`, `ai.status=wait` 인 글만 읽고 `review`·`ai`·`status`만 적어요. 선생님이 먼저 채점한 글은 규칙이 막아서 덮어쓰지 않아요.
- 순서: `firestore.rules` 게시 → 검토 화면 '선생님 · 레슨 관리'의 '채점 계정 만들기' → 나온 한 줄을 프로젝트 환경 변수 `QL_GRADER`에 저장 → `js/firebase-config.js`의 `QL_AI`를 `{ when: '매일 밤' }`로 바꾸기.
- 'AI' 동의를 체크한 학생의 글만 `ai.status=wait`로 들어와요. `QL_AI`가 `null`이면 모두 선생님이 채점해요.
- 녹음 자동채점(아직 꺼 둠): `QL_AI`에 `rec`을 더하면 녹음도 `ai.status=wait`로 들어와요. `'trial'`은 점수만 적어 선생님 평가와 비교하고, `true`는 자동으로 끝내요. 켜기 전에 `firestore.rules`와 `storage.rules`를 게시하고, 녹음 AI 채점까지 적힌 동의서를 받아요.
- `graders/{uid}`: 채점 계정 목록(관리자만). 이 저장소는 공개라서 계정 값은 여기에 절대 넣지 않아요.

## 로컬 시험 (개발용)
`firebase emulators:start --project demo-questlab` 후 `http://127.0.0.1:8000/index.html?emu=1`, `teacher.html?emu=1` 로 열면 에뮬레이터에 붙어요.
