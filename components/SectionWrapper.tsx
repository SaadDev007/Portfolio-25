import { BackgroundParticles } from "./BackgroundParticles";
import { Container } from "./Container";

type SectionWrapperProps = {
  id: string;
  children: React.ReactNode;
  withParticles?: boolean;
  contained?: boolean; // ✅ default true
  className?: string;
};

export function SectionWrapper({
  id,
  children,
  withParticles,
  contained = true,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`relative w-full overflow-x-hidden py-12 md:py-20 scroll-mt-24 ${className}`}
    >
      {withParticles && <BackgroundParticles />}

      <div className="relative z-10">
        {contained ? <Container>{children}</Container> : children}
      </div>
    </section>
  );
}
