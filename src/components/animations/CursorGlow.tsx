"use client";
import { useRef, useCallback } from "react";
import { useSpring, useMotionValueEvent } from "motion/react";
import { usePointer } from "@/hooks/usePointer";

const spring = { stiffness: 380, damping: 32, mass: 0.45 };
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(-100, spring),
    y = useSpring(-100, spring);
  function draw() {
    if (ref.current)
      ref.current.style.transform =
        "translate3d(" + x.get() + "px," + y.get() + "px,0)";
  }
  useMotionValueEvent(x, "change", draw);
  useMotionValueEvent(y, "change", draw);
  usePointer(
    useCallback(
      (e) => {
        x.set(e.clientX);
        y.set(e.clientY);
        if (ref.current)
          ref.current.dataset.hover = String(
            e.target instanceof Element &&
              !!e.target.closest("a,button,summary,.project,.badge"),
          );
      },
      [x, y],
    ),
  );
  return (
    <div ref={ref} className="cursor" aria-hidden>
      <div />
    </div>
  );
}
