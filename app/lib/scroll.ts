import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null) {
  lenisInstance = lenis;
}

export function scrollToId(id: string) {
  const target = document.querySelector(id) as HTMLElement | null;
  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -72, duration: 1.6 });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function lockScroll(lock: boolean) {
  if (lenisInstance) {
    if (lock) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = lock ? "hidden" : "";
}
