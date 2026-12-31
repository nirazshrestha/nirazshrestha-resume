"use client";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
export function Header({
  brand,
  children,
  links,
}: {
  brand: ReactNode;
  children: ReactNode;
  links: string[];
}) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = links.map((label) =>
      document.getElementById(label.toLowerCase()),
    );
    function update() {
      const last =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 2;
      setActive(
        sections
          .filter((s) => s && (last || s.getBoundingClientRect().top <= 130))
          .at(-1)?.id ?? "",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [links]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <div className="wrap bar">
        {brand}
        {links.length > 0 && (
          <>
            <button
              className="toggle"
              aria-expanded={open}
              aria-controls="navigation"
              aria-label="Menu"
              ref={toggle}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
            <nav id="navigation" aria-label="Main" data-open={open}>
              {links.map((label) => (
                <a
                  key={label}
                  href={"#" + label.toLowerCase()}
                  aria-current={
                    active === label.toLowerCase() ? "location" : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
            </nav>
          </>
        )}
        {children}
      </div>
    </header>
  );
}
