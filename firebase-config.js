// ============================================================
// LivePrompt - Firebase 설정 파일
// ============================================================
// 아래 값들을 본인 Firebase 콘솔(프로젝트 설정 > 내 앱 > 웹 앱)에서
// 복사한 firebaseConfig 값으로 교체해 주세요.
// 자세한 방법은 README.md를 참고하세요.

export const firebaseConfig = {
  apiKey: "AIzaSyDl4Bduxp0rPtpxN99AOQMgZh4dU_q4prs",
  authDomain: "liveprompt-youngseony.firebaseapp.com",
  projectId: "liveprompt-youngseony",
  storageBucket: "liveprompt-youngseony.firebasestorage.app",
  messagingSenderId: "1002029486597",
  appId: "1:1002029486597:web:ed8c86521755e35db4026c"
};

export function isFirebaseConfigured() {
  return (
    Boolean(firebaseConfig.apiKey) &&
    firebaseConfig.apiKey !== "YOUR_API_KEY" &&
    Boolean(firebaseConfig.projectId) &&
    firebaseConfig.projectId !== "YOUR_PROJECT_ID"
  );
}
