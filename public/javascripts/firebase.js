// 파이어베이스 API를 활용하여 웹 서비스를 제공 받기 위하 초기화 잡업
//변수 앞에 export 를 붙여서 외부에서 사용 가능하도록 구현함.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';

const firebaseConfig = {
  apiKey: "AIzaSyAJXH5D10rOrYW2HuCPUstGgp2Q8YtW5xI",
  authDomain: "piyonoky-21c19.firebaseapp.com",
  projectId: "piyonoky-21c19",
  storageBucket: "piyonoky-21c19.firebasestorage.app",
  messagingSenderId: "587782143217",
  appId: "1:587782143217:web:cb6c28a93eccdd60bd7d50"
};

export const app = initializeApp(firebaseConfig);

