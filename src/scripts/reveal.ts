/**
 * Scroll-reveal: adds `.is-visible` to every [data-reveal] element as it
 * enters the viewport. Styling lives in global.css. Children of a
 * [data-reveal-stagger] parent animate one after another.
 */
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Stagger: give each revealing child of a [data-reveal-stagger] parent an increasing delay.
document.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
  const step = Number(group.dataset.revealStagger) || 90;
  group.querySelectorAll<HTMLElement>(":scope > [data-reveal]").forEach((el, i) => {
    el.style.setProperty("--reveal-delay", `${i * step}ms`);
  });
});

const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");

if (prefersReduced || !("IntersectionObserver" in window)) {
  targets.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  targets.forEach((el) => io.observe(el));
}

// Subtle parallax for elements with [data-parallax="0.15"] (subtle depth on scroll).
const parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
if (parallax.length && !prefersReduced) {
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    for (const el of parallax) {
      el.style.transform = `translate3d(0, ${y * Number(el.dataset.parallax)}px, 0)`;
    }
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true },
  );
}
