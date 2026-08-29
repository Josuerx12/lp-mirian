import type { ReactNode } from "react";

type CampaignButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
};

export function CampaignButton({
  children,
  href = "#historia",
  className = "",
}: CampaignButtonProps) {
  return (
    <a
      className={`inline-flex min-h-13 items-center justify-center rounded-full bg-[#1C3183] px-9 text-center text-base font-black text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1d327c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
      href={href}
    >
      {children}
    </a>
  );
}
