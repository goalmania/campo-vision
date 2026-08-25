/**
 * Scrolls to the element with the given id, re-correcting for a few seconds
 * as lazy-loaded images below the fold shift the layout (the section screenshots
 * have no reserved width/height, so their real position keeps moving while they load).
 *
 * Jumps happen with the global smooth-scroll CSS temporarily disabled: relying on
 * `behavior: "smooth"` here would queue an animation for every correction, and each
 * new correction would restart it before the previous one finished.
 */
export function scrollToSection(id: string) {
  const deadline = performance.now() + 6000;
  let lastPos = Infinity;
  let timer: ReturnType<typeof setTimeout>;
  const html = document.documentElement;
  const previousScrollBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";

  const step = () => {
    const el = document.getElementById(id);
    if (el) {
      const pos = el.getBoundingClientRect().top + window.scrollY;
      if (Math.abs(pos - lastPos) > 2) {
        el.scrollIntoView();
        lastPos = pos;
      }
    }
    if (performance.now() < deadline) {
      timer = setTimeout(step, 150);
    } else {
      html.style.scrollBehavior = previousScrollBehavior;
    }
  };

  step();
  return () => {
    clearTimeout(timer);
    html.style.scrollBehavior = previousScrollBehavior;
  };
}
