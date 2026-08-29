"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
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

  return (
    <header className="absolute inset-x-0 top-[3%] z-20">
      <div className="relative mx-auto flex h-21 w-[80%] max-w-7xl items-center rounded-full bg-[#8e2177]/80 px-6 backdrop-blur-[2px] md:h-21 md:w-[73%] md:px-10">
        <CandidateMark className="h-auto w-28 md:w-32" />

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
          className="ml-auto grid size-14 place-items-center rounded-full bg-[#6d1c73] text-white md:hidden"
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
