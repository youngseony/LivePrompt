# LivePrompt

강의·워크숍 현장에서 강사가 프롬프트를 전송하면, 수강생 화면에 **실시간으로 표시되고 원클릭으로 복사**할 수 있는 초경량 웹앱입니다.  
별도 서버나 빌드 과정 없이 **GitHub Pages + Firebase Firestore**만으로 무료 운영할 수 있습니다.

---

## 1. 파일 구성

- `index.html`: **수강생용 실시간 뷰어** (`index.html?id=보드ID`)
- `admin.html`: **강사용 프롬프트 전송 화면**
- `firebase-config.js`: Firebase 연결 설정 파일 (본인 키 입력 필요)
- `README.md`: 설정 및 배포 안내 문서

---

## 2. Firebase 설정 방법 (최초 1회, 약 3분)

1. [Firebase 콘솔](https://console.firebase.google.com/)에 로그인 후 **프로젝트 추가**를 클릭해 새 프로젝트(예: `live-prompt`)를 만듭니다.
2. 왼쪽 메뉴 **빌드 > Firestore Database**로 이동해 **데이터베이스 만들기**를 클릭합니다.
   - 위치: `asia-northeast3 (서울)` 선택
   - 보안 규칙: 우선 **테스트 모드에서 시작** 선택
3. 왼쪽 상단 톱니바퀴(프로젝트 설정) > **내 앱**에서 **웹(`</>`) 아이콘**을 눌러 앱을 등록합니다.
4. 화면에 나오는 `firebaseConfig` 코드를 복사해, 이 폴더의 `firebase-config.js` 파일 안에 붙여넣고 저장합니다.

> **참고:** 테스트 모드는 생성 후 30일 뒤에 만료됩니다. 계속 사용하려면 Firestore > **규칙(Rules)** 탭에서 `boards` 컬렉션의 읽기/쓰기 기간을 연장하거나 필요에 맞게 규칙을 설정해 주세요.

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /boards/{boardId} {
      allow read, write: if true;
    }
  }
}
```

---

## 3. GitHub Pages로 무료 배포하기

1. GitHub에서 새 저장소(Repository)를 만듭니다. (예: `LivePrompt`, Public 선택)
2. 이 폴더의 파일(`index.html`, `admin.html`, `firebase-config.js`, `README.md`)을 저장소에 업로드(push)합니다.
3. 저장소 상단 **Settings > Pages** 메뉴로 이동합니다.
4. **Build and deployment > Branch**에서 `main` 브랜치와 `/ (root)` 폴더를 선택한 뒤 **Save**를 누릅니다.
5. 1~2분 뒤 아래 주소로 접속할 수 있습니다.
   - 강사용 화면: `https://내아이디.github.io/LivePrompt/admin.html`
   - 수강생 화면: `https://내아이디.github.io/LivePrompt/index.html?id=보드ID`

---

## 4. 강의 현장에서 사용하는 방법

1. 강사가 `admin.html`에 접속해 원하는 **보드 ID**(예: `class-01`)와 **강의 제목**을 입력하고 **보드 열기**를 누릅니다.
2. 화면에 표시된 **수강생 공유 링크**를 복사해 수강생에게 공유합니다.
3. 프롬프트를 입력하고 **실시간 전송**(`Ctrl + Enter`)을 누르면 수강생 화면에 즉시 표시됩니다.
   - `[직무]`, `[주제]`처럼 대괄호(`[...]`)로 감싸면 수강생 화면에서 **빨간색 빈칸 배지**로 강조됩니다.
