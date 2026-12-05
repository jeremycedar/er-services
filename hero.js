const heroTrack = document.querySelector(".hero-track");
const slideButtons = [...document.querySelectorAll(".hero-controls button")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function visibleSlide() {
  return Math.round(heroTrack.scrollLeft / heroTrack.clientWidth);
}

function showSlide(index) {
  const nextIndex = Math.min(Math.max(index, 0), slideButtons.length - 1);
  heroTrack.scrollTo({
    left: nextIndex * heroTrack.clientWidth,
    behavior: reducedMotion.matches ? "instant" : "smooth",
  });
}

slideButtons.forEach((button, index) => {
  button.addEventListener("click", () => showSlide(index));
});

heroTrack.addEventListener("scroll", () => {
  const currentIndex = visibleSlide();
  slideButtons.forEach((button, index) => {
    if (currentIndex === index) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}, { passive: true });

heroTrack.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  showSlide(visibleSlide() + (event.key === "ArrowRight" ? 1 : -1));
});
