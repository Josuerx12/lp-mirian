"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CandidateMark } from "@/components/ui/CandidateMark";

const navItems = [
  "Início",
  "Mirian",
  "Experiência",
  "Propostas",
  "Nossa Região",
  "Contato",
];

export function HeroNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`inset-x-0 z-[100] transition-[top] duration-500 ease-out ${isScrolled ? "fixed top-3" : "absolute top-[3%]"}`}
    >
      <div
        className={`relative mx-auto flex max-w-7xl items-center rounded-full px-6 backdrop-blur-[6px] transition-[width,height,background-color,box-shadow] duration-500 ease-out md:px-10 ${isScrolled ? "h-16 w-[92%] bg-[#8e2177]/95 shadow-[0_12px_35px_rgba(28,49,131,0.3)] md:h-18 md:w-[78%]" : "h-21 w-[80%] bg-[#8e2177]/80 md:w-[73%]"}`}
      >
        <CandidateMark
          className={`h-auto transition-[width] duration-500 ${isScrolled ? "w-24 md:w-28" : "w-28 md:w-32"}`}
        />

        <nav className="ml-auto hidden items-center gap-2 text-[0.86rem] font-semibold tracking-wide text-white md:flex">
          {navItems.map((item, index) => (
            <span className="flex items-center gap-2" key={item}>
              {index > 0 ? <i className="h-4 w-px bg-white/90" /> : null}
              <a
                className="transition-opacity hover:opacity-70"
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              >
                {item}
              </a>
            </span>
          ))}
        </nav>

        <button
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          className="ml-auto grid size-10 place-items-center rounded-full bg-[#6d1c73] text-white md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMenuOpen ? (
        <nav className="absolute left-[10%] right-[10%] top-[calc(100%+0.75rem)] flex flex-col overflow-hidden rounded-3xl bg-[#233b91] p-5 shadow-2xl md:hidden">
          {navItems.map((item) => (
            <a
              className="border-b border-white/15 py-3 text-center text-sm font-bold last:border-0"
              href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              key={item}
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
