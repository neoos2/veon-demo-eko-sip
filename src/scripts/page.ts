// Header border on scroll, mobile menu, mobile call bar. Progressive: without scripts the menu is open and the bar is shown.
const root = document.documentElement;

const onScroll = (): void => { root.classList.toggle("is-scrolled", window.scrollY > 8); };
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const btn = document.querySelector<HTMLButtonElement>(".menu-btn");
const nav = document.getElementById("site-nav");
if (btn && nav) {
  const setOpen = (open: boolean): void => {
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Закрити меню" : "Меню");
    nav.classList.toggle("is-open", open);
  };
  btn.addEventListener("click", () => setOpen(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { setOpen(false); btn.focus(); }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", () => setOpen(false));
}

// Call bar: shown after the hero, hidden while the contacts or the footer are on screen.
const bar = document.querySelector<HTMLElement>(".callbar");
const hero = document.getElementById("hero");
const ends = [document.getElementById("contacts"), document.querySelector(".site-footer")].filter(Boolean) as Element[];
if (bar && hero && "IntersectionObserver" in window) {
  let heroOn = true;
  const endOn = new Set<Element>();
  const update = (): void => { bar.classList.toggle("is-on", !heroOn && endOn.size === 0); };
  new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; update(); }).observe(hero);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) { if (e.isIntersecting) endOn.add(e.target); else endOn.delete(e.target); }
    update();
  });
  ends.forEach((el) => io.observe(el));
} else if (bar) {
  bar.classList.add("is-on");
}
