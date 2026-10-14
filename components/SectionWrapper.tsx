import { BackgroundParticles } from "./BackgroundParticles";
import { Container } from "./Container";

type SectionWrapperProps = {
  id: string;
  children: React.ReactNode;
  withParticles?: boolean;
  contained?: boolean; // ✅ default true
  className?: string;
  /** Layer rendered behind the particles (e.g. the hero 3D scene). */
  background?: React.ReactNode;
  /** Layer rendered above the particles but below content (e.g. readability fades). */
  overlay?: React.ReactNode;
};

// Layer order, back to front: background -> particles -> overlay -> content.
// NOTE: overflow-x-hidden only. overflow-hidden breaks whileInView on mobile.
export function SectionWrapper({
  id,
  children,
  withParticles,
  contained = true,
  className = "",
  background,
  overlay,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`relative w-full overflow-x-hidden py-12 md:py-20 scroll-mt-16 ${className}`}
    >
      {background}
      {withParticles && <BackgroundParticles />}
      {overlay}

      <div className="relative z-10">
        {contained ? <Container>{children}</Container> : children}
      </div>
    </section>
  );
}
