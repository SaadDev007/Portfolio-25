import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { urlFor } from "@/lib/sanity.image";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui/SectionHeader";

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
      className="py-16 md:py-24"
    >
      <Container>
        <SectionHeader
          index="03"
          label="CERTIFICATIONS"
          title="Certifications"
          className="mb-10 md:mb-14"
        />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map((cert, i) => {
            const logoUrl = cert.logo
              ? urlFor(cert.logo).width(120).height(120).url()
              : null;
            const hasFooter = cert.credentialId || cert.credentialUrl;

            return (
              <li key={cert._id} className="h-full">
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <article className="card-interactive flex h-full flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-tag border border-line bg-white/5">
                        {logoUrl ? (
                          <Image
                            src={logoUrl}
                            alt={`${cert.issuer || cert.title} logo`}
                            width={48}
                            height={48}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <Award aria-hidden="true" className="h-6 w-6 text-primary/70" />
                        )}
                      </div>
                      {cert.date && (
                        <span className="font-mono text-label-md uppercase text-ink-muted">
                          {cert.date}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-headline-sm font-semibold text-ink">
                      {cert.title}
                    </h3>
                    {cert.issuer && (
                      <p className="mt-1 font-mono text-label-lg text-ink-muted">{cert.issuer}</p>
                    )}

                    {hasFooter && (
                      <div className="mt-auto pt-6">
                        <div aria-hidden="true" className="divider-glow mb-4" />
                        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-label-md uppercase">
                          {cert.credentialId && (
                            <span className="text-ink-muted">ID: {cert.credentialId}</span>
                          )}
                          {cert.credentialUrl && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="-my-3 inline-flex items-center gap-1.5 rounded-tag py-3 text-primary transition-colors hover:text-ink"
                            >
                              View credential
                              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                              <span className="sr-only">{` for ${cert.title}`}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </SectionWrapper>
  );
}
