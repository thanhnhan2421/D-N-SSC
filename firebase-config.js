// Import Firebase SDK (dùng qua CDN hoặc npm nếu bạn build bằng Vite/Webpack)
// Ví dụ dùng CDN, thêm vào index.html:
// <script type="module" src="firebase-config.js"></script>

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Config Firebase (lấy từ Firebase console)
const firebaseConfig = {
  apiKey: "AIzaSyByuZzMJqLPnhpqeHWxfjuztHJ_YvqRgRg",
  authDomain: "ssc-d9bcc.firebaseapp.com",
  databaseURL: "https://ssc-d9bcc-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ssc-d9bcc",
  storageBucket: "ssc-d9bcc.firebasestorage.app",
  messagingSenderId: "239000946928",
  appId: "1:239000946928:web:701f6bbf54f1bbc183da35",
  measurementId: "G-DRYGGGEK88"
};
// Init Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
import { db, auth } from "./firebase-config.js";
import { doc, setDoc, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Lưu 1 bài học kèm ngày tháng
async function saveLesson(title, content, date) {
  try {
    const user = auth.currentUser;
    if (!user) {
      alert("Bạn cần đăng nhập trước!");
      return;
    }

    // Lưu theo user -> lessons -> auto id
    await addDoc(collection(db, "users", user.uid, "lessons"), {
      title: title,
      content: content,
      date: date, // dạng chuỗi ISO "2025-08-29"
      createdAt: new Date()
    });

    alert("Lưu bài học thành công!");
  } catch (err) {
    console.error("Error saving: ", err);
  }
}
import { db, auth } from "./firebase-config.js";
import { doc, setDoc, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


