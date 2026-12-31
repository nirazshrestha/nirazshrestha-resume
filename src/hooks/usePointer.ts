import { useEffect } from "react";
export function usePointer(track: (event: PointerEvent) => void) {
  useEffect(() => {
    const media = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    const hero = document.querySelector<HTMLElement>(".hero");
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (hero) observer.observe(hero);
    function move(e: PointerEvent) {
      if (!media.matches || e.pointerType === "touch") return;
      track(e);
      if (visible && hero) {
        const box = hero.getBoundingClientRect();
        const x = e.clientX - box.left,
          y = e.clientY - box.top;
        hero.style.setProperty("--x", x + "px");
        hero.style.setProperty("--y", y + "px");
        hero.style.setProperty("--dx", (x / box.width - 0.5) * 25 + "px");
        hero.style.setProperty("--dy", (y / box.height - 0.5) * 25 + "px");
      }
      const pill =
        e.target instanceof Element && e.target.closest<HTMLElement>(".pill");
      if (pill) {
        const box = pill.getBoundingClientRect();
        pill.style.setProperty(
          "--mx",
          (e.clientX - box.left - box.width / 2) * 0.055 + "px",
        );
        pill.style.setProperty(
          "--my",
          (e.clientY - box.top - box.height / 2) * 0.13 + "px",
        );
      }
    }
    function enter(e: PointerEvent) {
      if (!media.matches || !(e.target instanceof Element)) return;
      const b = e.target.closest<HTMLElement>(".pill");
      if (!b || b.contains(e.relatedTarget as Node | null)) return;
      const rect = b.getBoundingClientRect();
      b.style.setProperty("--ox", e.clientX - rect.left + "px");
      b.style.setProperty("--oy", e.clientY - rect.top + "px");
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", enter);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", enter);
    };
  }, [track]);
}
