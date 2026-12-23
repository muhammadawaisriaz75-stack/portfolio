import { gsap } from "./gsap.js";

const MIN_VISIBLE_MS = 900;
const MAX_WAIT_MS = 4000;

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image.decode();
}

const wait = (ms) => new Promise((resolve) => { window.setTimeout(resolve, ms); });

// The markup lives in index.html so it paints before this bundle arrives.
// Resolves when the curtain starts to lift, which is the cue for the hero animation.
async function runPreloader() {
  const root = document.getElementById("preloader");
  if (!root) return;

  const page = document.documentElement;
  const count = root.querySelector(".preloader-count");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = { value: 0 };
  page.style.overflow = "hidden";

  function showProgress(value, duration) {
    return gsap.to(progress, {
      value,
      duration: reducedMotion ? 0 : duration,
      ease: "power2.out",
      overwrite: true,
      onUpdate: () => {
        root.style.setProperty("--progress", `${progress.value}%`);
        count.textContent = `${Math.round(progress.value)}%`;
      },
    });
  }

  const font = document.fonts.load('800 1em "Archivo"').catch(() => {});
  // Show the name in its real typeface, but do not hold it back on a slow connection.
  Promise.race([font, wait(700)]).then(() => root.classList.add("is-named"));

  const tasks = [font, loadImage("/portrait-formal.webp"), loadImage("/portrait-casual.webp")];
  let finished = 0;
  tasks.forEach((task) => task.catch(() => {}).then(() => {
    finished += 1;
    showProgress((finished / tasks.length) * 90, 0.5);
  }));

  // A failed or slow file must never keep visitors out of the site.
  await Promise.all([
    Promise.race([Promise.allSettled(tasks), wait(MAX_WAIT_MS)]),
    wait(reducedMotion ? 0 : MIN_VISIBLE_MS),
  ]);
  await showProgress(100, 0.35);

  page.style.overflow = "";
  if (reducedMotion) {
    root.remove();
    return;
  }
  gsap.timeline({ onComplete: () => root.remove() })
    .to(root.querySelector(".preloader-panel"), { yPercent: -100, duration: 0.75, ease: "power4.inOut" })
    .to(root, { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, 0.12);
  await wait(400);
}

export const introReady = runPreloader();
