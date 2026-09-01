"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CandidateMark } from "@/components/ui/CandidateMark";

const proposalsFile = "/files/PROPOSTAS_MIRIAN_PORTO.pdf";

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
  const [isDownloadToastVisible, setIsDownloadToastVisible] = useState(false);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleProposalsDownload = () => {
    setIsDownloadToastVisible(true);

    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    toastTimeoutRef.current = setTimeout(() => {
      setIsDownloadToastVisible(false);
    }, 4000);
  };

  return (
    <header
      className={`inset-x-0 z-[100] transition-[top] duration-500 ease-out ${isScrolled ? "fixed top-3" : "absolute top-[3%]"}`}
    >
      <div
        className={`relative mx-auto flex max-w-7xl items-center rounded-full px-6 backdrop-blur-[6px] transition-[width,height,background-color,box-shadow] duration-500 ease-out md:px-10 ${isScrolled ? "h-16 w-[92%] bg-[#8e2177]/95 shadow-[0_12px_35px_rgba(28,49,131,0.3)] md:h-18 md:w-[78%]" : "h-21 w-[90%] bg-[#8e2177]/80 md:w-[73%]"}`}
      >
        <CandidateMark
          className={`h-auto transition-[width] duration-500 ${isScrolled ? "w-24 md:w-28" : "w-28 md:w-32"}`}
        />

        <nav className="ml-auto hidden items-center gap-2 text-[0.86rem] font-semibold tracking-wide text-white md:flex">
          {navItems.map((item, index) => {
            const isProposalsItem = item === "Propostas";

            return (
              <span className="flex items-center gap-2" key={item}>
                {index > 0 ? <i className="h-4 w-px bg-white/90" /> : null}
                <a
                  className="transition-opacity hover:opacity-70"
                  download={
                    isProposalsItem ? "PROPOSTAS_MIRIAN_PORTO.pdf" : undefined
                  }
                  href={
                    isProposalsItem
                      ? proposalsFile
                      : `#${item.toLowerCase().replaceAll(" ", "-")}`
                  }
                  onClick={
                    isProposalsItem ? handleProposalsDownload : undefined
                  }
                >
                  {item}
                </a>
              </span>
            );
          })}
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
          {navItems.map((item) => {
            const isProposalsItem = item === "Propostas";

            return (
              <a
                className="border-b border-white/15 py-3 text-center text-sm font-bold last:border-0"
                download={
                  isProposalsItem ? "PROPOSTAS_MIRIAN_PORTO.pdf" : undefined
                }
                href={
                  isProposalsItem
                    ? proposalsFile
                    : `#${item.toLowerCase().replaceAll(" ", "-")}`
                }
                key={item}
                onClick={() => {
                  setIsMenuOpen(false);

                  if (isProposalsItem) {
                    handleProposalsDownload();
                  }
                }}
              >
                {item}
              </a>
            );
          })}
        </nav>
      ) : null}

      <div
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-5 bottom-6 z-[200] flex justify-center transition-all duration-300 ${
          isDownloadToastVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-3 opacity-0"
        }`}
        role="status"
      >
        <div className="flex items-center gap-3 rounded-2xl bg-[#233b91] px-5 py-4 text-sm font-bold text-white shadow-2xl">
          <Download aria-hidden="true" className="size-5 shrink-0" />
          O download das propostas foi iniciado.
        </div>
      </div>
    </header>
  );
}
