import Image from "next/image";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { urlFor } from "@/lib/sanity.image";
import { Reveal } from "./Reveal";

export type Certification = {
  _id: string;
  title: string;
  issuer?: string;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
  logo?: any;
};

type Props = {
  certifications?: Certification[];
};

const fallbackCerts: Certification[] = [
  {
    _id: "cert1",
    title: "Certified Kubernetes Administrator",
    issuer: "The Linux Foundation",
  },
];

export function CertificationsSection({ certifications }: Props) {
  const items = certifications?.length ? certifications : fallbackCerts;

  return (
    <SectionWrapper
      id="certifications"
      withParticles
      contained={false}
      className="py-8 md:py-16"
    >
      <Container>
        <Reveal>
          <h2 className="text-white text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em] pb-8 md:pb-10 pt-2 text-center">
            Certifications
          </h2>
        </Reveal>

        {/* 1 col mobile, 2 col sm, 3 col md */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {items.map((cert, i) => {
            const logoUrl = cert.logo
              ? urlFor(cert.logo).width(120).height(120).url()
              : null;

            return (
              <Reveal key={cert._id} delay={i * 0.08}>
                <article className="p-3 sm:p-4 flex items-center gap-4 sm:gap-5 bg-white/5 border border-primary/20 rounded-xl overflow-hidden shadow-soft transition-all duration-300 ease-out hover:border-primary hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(6,249,6,0.14)]">
                  <div className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-md bg-white/10 border border-white/10 overflow-hidden flex items-center justify-center">
                    {logoUrl ? (
                      <Image
                        src={logoUrl}
                        alt={`${cert.issuer || cert.title} logo`}
                        width={56}
                        height={56}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="material-symbols-outlined text-primary/70 text-xl sm:text-2xl">
                        workspace_premium
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-primary font-semibold text-sm sm:text-base leading-snug">
                      {cert.title}
                    </h3>
                    {cert.issuer && (
                      <p className="text-white/60 text-xs sm:text-sm mt-0.5 sm:mt-1">
                        {cert.issuer}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
}