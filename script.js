// ========= 1) ナビ：現在地ハイライト =========
const sections = document.querySelectorAll("#greeting, #menu, #access");
const navLinks = document.querySelectorAll(".quick-nav a");

function setActive(id) {
  navLinks.forEach((a) => {
    a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActive(visible.target.id);
  },
  { threshold: [0.3, 0.6, 0.9] }
);

sections.forEach((sec) => observer.observe(sec));

// ========= 2) ナビ：スクロールで自動表示/非表示（かぶり対策） =========
const quickNav = document.querySelector(".quick-nav");
let lastY = window.scrollY;

window.addEventListener("scroll", () => {
  const nowY = window.scrollY;
  const goingDown = nowY > lastY;

  // 下にスクロール中は隠す / 上に戻すと表示
  if (quickNav) {
    if (goingDown && nowY > 120) quickNav.classList.add("is-hidden");
    else quickNav.classList.remove("is-hidden");
  }

  lastY = nowY;
});

// ========= 3) トップへ戻るボタン =========
const toTop = document.createElement("button");
toTop.className = "to-top";
toTop.type = "button";
toTop.textContent = "↑";
document.body.appendChild(toTop);

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  toTop.classList.toggle("is-show", window.scrollY > 500);
});
