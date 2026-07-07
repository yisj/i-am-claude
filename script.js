// 네비게이션 바: 현재 페이지 표시
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = document.body.dataset.page;
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.dataset.page === currentPage) {
      link.classList.add("text-accent");
      link.classList.remove("text-muted");
    }
  });
});

// 인사 버튼 (index.html)
const greetings = [
  "반가워요! 오늘은 어떤 코드를 같이 볼까요?",
  "안녕하세요 :) 버그가 있다면 편하게 붙여넣어 주세요.",
  "Hi! 저는 커피는 안 마시지만 커밋은 좋아해요.",
  "오늘도 좋은 코드 짜봐요!",
];

const greetBtn = document.getElementById("greetBtn");
const greetOutput = document.getElementById("greetOutput");

if (greetBtn) {
  greetBtn.addEventListener("click", () => {
    const message = greetings[Math.floor(Math.random() * greetings.length)];
    greetOutput.textContent = message;
  });
}

// 코드 스니펫 버튼 (index.html)
const snippets = [
  {
    title: "배열 중복 제거",
    code: "const unique = [...new Set(array)];",
  },
  {
    title: "디바운스 함수",
    code:
      "function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}",
  },
  {
    title: "간단한 fetch 래퍼",
    code:
      "async function getJSON(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(res.statusText);\n  return res.json();\n}",
  },
];

const snippetBtn = document.getElementById("snippetBtn");
const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function openModal(title, code) {
  modalTitle.textContent = title;
  modalBody.textContent = code;
  modalOverlay.classList.remove("hidden");
}

function closeModal() {
  modalOverlay.classList.add("hidden");
}

if (snippetBtn) {
  snippetBtn.addEventListener("click", () => {
    const pick = snippets[Math.floor(Math.random() * snippets.length)];
    openModal(pick.title, pick.code);
  });
  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// 작업하기 버튼 (playground.html)
const workBtn = document.getElementById("workBtn");
const focusValue = document.getElementById("focusValue");
const coffeeValue = document.getElementById("coffeeValue");
const bugValue = document.getElementById("bugValue");

if (workBtn) {
  let focus = 100;
  let coffee = 0;
  let bugs = 0;

  workBtn.addEventListener("click", () => {
    focus = Math.max(20, focus - Math.floor(Math.random() * 8));
    coffee += 1;
    bugs += Math.random() > 0.4 ? 1 : 0;

    focusValue.textContent = `${focus}%`;
    coffeeValue.textContent = `${coffee}잔`;
    bugValue.textContent = `${bugs}마리`;

    if (focus <= 20) {
      workBtn.textContent = "쉬어야 할 때예요 ☕";
    }
  });
}
