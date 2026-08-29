import Image from "next/image";

type CandidateMarkProps = {
  className?: string;
};

export function CandidateMark({ className = "" }: CandidateMarkProps) {
  return (
    <Image
      aria-label="Deputada Estadual Mirian Porto 55333"
      alt="Deputada Estadual Mirian Porto 55333"
      className={className}
      height={4096}
      src="/assets/logo.png"
      width={4096}
    />
  );
}
