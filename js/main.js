// 모바일 메뉴
const menuButton = document.getElementById("menu-button");
const mobileMenu = document.getElementById("mobile-menu");

function setMenu(open) {
  mobileMenu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}

menuButton.addEventListener("click", () => setMenu(mobileMenu.hidden));

mobileMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileMenu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

// 화면이 넓어지면 모바일 메뉴를 닫습니다. (Tailwind의 md 기준: 48rem)
window.matchMedia("(min-width: 48rem)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

// 상단 메뉴 그림자와 현재 영역 강조
const header = document.getElementById("site-header");
const navLinks = document.querySelectorAll(".nav-link");
const sections = ["about", "career", "projects", "clients", "contact"].map((id) => document.getElementById(id));

function updateOnScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);

  // 경력처럼 낮은 영역을 건너뛰지 않도록 기준선을 화면 위쪽(최대 200px)에 둡니다.
  const line = Math.min(window.innerHeight * 0.4, 200);
  let current = sections.filter((section) => section.getBoundingClientRect().top <= line).pop();

  // 맨 위에서는 화면이 아주 길어도 첫 영역을 강조합니다.
  if (window.scrollY <= 8) current = sections[0];

  // 아래쪽 영역은 화면 위까지 올라오지 못할 수 있어, 페이지 끝에서는 직접 지정합니다.
  // 메뉴에서 고른 영역이 화면에 보이면 그 영역을, 아니면 마지막 영역을 강조합니다.
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom && window.scrollY > 0) {
    const chosen = sections.find((section) => `#${section.id}` === window.location.hash);
    current = chosen && chosen.getBoundingClientRect().top >= 0 ? chosen : sections[sections.length - 1];
  }

  navLinks.forEach((link) => {
    if (current && link.hash === `#${current.id}`) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateOnScroll, { passive: true });
window.addEventListener("resize", updateOnScroll);
window.addEventListener("hashchange", updateOnScroll);
window.addEventListener("load", updateOnScroll);
updateOnScroll();

// 스크롤 등장 효과
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

// 이메일 주소 복사
const copyButton = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");
let statusTimer;

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    copyStatus.textContent = "이메일 주소를 복사했습니다.";
  } catch {
    copyStatus.textContent = "복사하지 못했습니다. 주소를 선택해 직접 복사해 주세요.";
  }

  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => (copyStatus.textContent = ""), 4000);
});

// 하단 연도
document.getElementById("year").textContent = new Date().getFullYear();
