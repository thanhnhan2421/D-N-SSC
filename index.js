import { auth } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// DOM
const signupDiv = document.getElementById("signupDiv");
const loginDiv = document.getElementById("loginDiv");
const homeDiv = document.getElementById("homeDiv");

// Switch form
document.getElementById("goLogin").addEventListener("click", () => {
  signupDiv.classList.add("hidden");
  loginDiv.classList.remove("hidden");
});
document.getElementById("goSignup").addEventListener("click", () => {
  loginDiv.classList.add("hidden");
  signupDiv.classList.remove("hidden");
});

// Signup
document.getElementById("signupBtn").addEventListener("click", async () => {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  try {
    await createUserWithEmailAndPassword(auth, email, password);
  } catch (err) {
    alert(err.message);
  }
});

// Login
document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    alert(err.message);
  }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
});

// Theo dõi trạng thái
onAuthStateChanged(auth, (user) => {
  if (user) {
    signupDiv.classList.add("hidden");
    loginDiv.classList.add("hidden");
    homeDiv.classList.remove("hidden");
  } else {
    homeDiv.classList.add("hidden");
    signupDiv.classList.add("hidden");
    loginDiv.classList.remove("hidden");
  }
});
export function generateCalendar(year, month) {
  let days = [];
  let date = new Date(year, month, 1);
  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return days;
}
// index.js
document.getElementById("btn-yes").addEventListener("click", () => {
  window.location.href = "guide.html";
});

document.getElementById("btn-no").addEventListener("click", () => {
  document.getElementById("notif").style.display = "none";
});
// Trả về danh sách ngày trong tháng
export function generateCalendar(year, month) {
  const days = [];
  let date = new Date(year, month, 1);

  while (date.getMonth() === month) {
    days.push({
      day: date.getDate(),
      month: date.getMonth() + 1,
      year: date.getFullYear(),
      iso: date.toISOString().split("T")[0] // dạng "2025-08-29"
    });
    date.setDate(date.getDate() + 1);
  }

  return days;
}
import { generateCalendar } from "./calendar.js"; // nếu tách ra file riêng
import { saveLesson } from "./lesson.js"; // ví dụ
import { auth } from "./firebase-config.js";

const calendarDiv = document.getElementById("calendar");
days.forEach(d => {
  const btn = document.createElement("button");
  btn.textContent = d.day + "/" + d.month;
  btn.addEventListener("click", () => {
    saveLesson("Bài học demo", "Nội dung...", d.iso);
  });
  calendarDiv.appendChild(btn);
});
// Trả về danh sách ngày trong tháng
function generateCalendar(year, month) {
  const days = [];
  let date = new Date(year, month, 1);

  while (date.getMonth() === month) {
    days.push({
      day: date.getDate(),
      month: date.getMonth() + 1,
      year: date.getFullYear(),
      iso: date.toISOString().split("T")[0] // dạng "2025-08-29"
    });
    date.setDate(date.getDate() + 1);
  }

  return days;
}

// index.js
document.getElementById("btn-yes").addEventListener("click", () => {
  window.location.href = "guide.html";
});

document.getElementById("btn-no").addEventListener("click", () => {
  document.getElementById("notif").style.display = "none";
});
function generateCalendar(year, month) {
  const days = [];
  let date = new Date(year, month, 1);
  while (date.getMonth() === month) {
    days.push({
      day: date.getDate(),
      month: date.getMonth() + 1,
      year: date.getFullYear(),
      iso: date.toISOString().split("T")[0]
    });
    date.setDate(date.getDate() + 1);
  }
  return days;
}
import { auth, db } from "./firebase-config.js";
import { doc, addDoc, collection } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let timerDuration = 0; // tổng số giây
let timerRemaining = 0;
let timerInterval = null;

// Elements
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

// Chọn thời gian
document.querySelectorAll(".time-buttons button").forEach(btn => {
  btn.addEventListener("click", () => {
    const min = parseInt(btn.dataset.min);
    timerDuration = min * 60;
    timerRemaining = timerDuration;
    updateDisplay();
  });
});

// Nút start
startBtn.addEventListener("click", () => {
  if (!timerRemaining) return;
  if (timerInterval) return; // tránh bấm 2 lần

  timerInterval = setInterval(() => {
    if (timerRemaining > 0) {
      timerRemaining--;
      updateDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      savePomodoroSession(timerDuration / 60); // lưu số phút
      alert("Hết giờ rồi!");
    }
  }, 1000);
});

// Nút pause
pauseBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

// Nút reset
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRemaining = timerDuration;
  updateDisplay();
});

// Cập nhật hiển thị
function updateDisplay() {
  const min = Math.floor(timerRemaining / 60);
  const sec = timerRemaining % 60;
  minutesEl.textContent = String(min).padStart(2, "0");
  secondsEl.textContent = String(sec).padStart(2, "0");
}
const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");
const toggleBtn = document.getElementById("toggleSidebar");
const closeBtn = document.getElementById("closeSidebar");

// Mở sidebar
toggleBtn.addEventListener("click", () => {
  sidebar.classList.remove("hidden");
  mainContent.classList.remove("fullscreen");
});

// Đóng sidebar
closeBtn.addEventListener("click", () => {
  sidebar.classList.add("hidden");
  mainContent.classList.add("fullscreen");
});
function showLogin() {
  document.getElementById("signupDiv").style.display = "none";
  document.getElementById("loginDiv").style.display = "block";
}

function showSignup() {
  document.getElementById("loginDiv").style.display = "none";
  document.getElementById("signupDiv").style.display = "block";
}
onAuthStateChanged(auth, (user) => {
  console.log("Auth state changed:", user);
  if (user) {
    signupDiv.classList.add("hidden");
    loginDiv.classList.add("hidden");
    homeDiv.classList.remove("hidden");
  } else {
    homeDiv.classList.add("hidden");
    loginDiv.classList.remove("hidden");
    signupDiv.classList.add("hidden");
  }
});