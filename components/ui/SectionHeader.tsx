import { DecodeText } from "./DecodeText";
import { Reveal } from "../Reveal";

type SectionHeaderProps = {
  index: string; // e.g. "01"
  label: string; // e.g. "PROJECTS"
  title: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  index,
  label,
  title,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <Reveal
      className={`flex flex-col ${centered ? "items-center text-center" : "items-start"} ${className}`}
    >
      <span aria-hidden="true" className="index-label">
        {`// ${index}. ${label}`}
      </span>
      <h2 className="mt-2 font-display text-headline-lg-mobile text-ink md:text-headline-lg">
        <DecodeText text={title} />
      </h2>
      <div
        aria-hidden="true"
        className={`divider-glow mt-4 max-w-[240px] ${centered ? "mx-auto" : ""}`}
      />
    </Reveal>
  );
}
