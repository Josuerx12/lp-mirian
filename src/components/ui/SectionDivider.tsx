type SectionDividerProps = {
  color: "blue" | "pink";
  position?: "top" | "bottom";
  inverted?: boolean;
  className?: string;
};

const colorClasses = {
  blue: "bg-[#1C3183]",
  pink: "bg-[#CD147C]",
} as const;

const positionClasses = {
  top: "-top-16",
  bottom: "-bottom-6",
} as const;

const shapeClasses = {
  default: "[clip-path:polygon(0_0,50%_78%,100%_0,100%_100%,0_100%)]",
  inverted: "[clip-path:polygon(0_78%,50%_0,100%_78%,100%_100%,0_100%)]",
} as const;

export function SectionDivider({
  color,
  position = "bottom",
  inverted = false,
  className = "",
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-10 hidden h-20 md:block ${colorClasses[color]} ${positionClasses[position]} ${inverted ? shapeClasses.inverted : shapeClasses.default} ${className}`}
    />
  );
}
