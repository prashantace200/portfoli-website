"use client";

import { useState, useEffect } from "react";

const navItems = [
  { label: "Home", icon: "home", href: "#" },
  { label: "Work", icon: "insights", href: "#work" },
  { label: "Experience", icon: "work", href: "#experience" },
  { label: "Skills", icon: "psychology", href: "#skills" },
  { label: "About", icon: "person", href: "#about" },
];

export default function MobileNav() {
  const [active, setActive] = useState("Home");
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setVisible(currentScrollY < lastScrollY || currentScrollY < 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`md:hidden fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-white/80 backdrop-blur-lg rounded-t-3xl border-t border-slate-200/80 px-2 pt-3 pb-6">
        <div className="flex items-center justify-around">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setActive(item.label)}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-colors"
            >
              <div
                className={`w-12 h-8 flex items-center justify-center rounded-[1.25rem] transition-colors ${
                  active === item.label ? "bg-primary/10" : ""
                }`}
              >
                <span
                  className={`material-symbols-outlined text-xl transition-colors ${
                    active === item.label
                      ? "text-primary"
                      : "text-on-surface-variant"
                  }`}
                >
                  {item.icon}
                </span>
              </div>
              <span
                className={`text-[10px] font-semibold font-label transition-colors ${
                  active === item.label ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
