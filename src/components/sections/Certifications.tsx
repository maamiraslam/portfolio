import { FiCalendar, FiExternalLink } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/icons";
import { certifications } from "@/data/resume";
import { cn } from "@/lib/utils";

const accents: Array<"cyan" | "purple" | "emerald"> = [
  "cyan",
  "purple",
  "emerald",
];

export function Certifications() {
  return (
    <section id="certifications" className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials that back the experience"
          description="From networking fundamentals to cloud architecture and Kubernetes administration."
        />

        <StaggerGroup
          stagger={0.08}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          {certifications.map((cert, index) => (
            <StaggerItem key={cert.title}>
              <GlassCard
                glowColor={accents[index % accents.length]}
                className="flex h-full flex-col"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent-cyan">
                    <TechIcon name={cert.icon} className="h-6 w-6" />
                  </div>
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium",
                      cert.inProgress
                        ? "border-accent-purple/40 bg-accent-purple/10 text-accent-purple"
                        : "border-accent-emerald/40 bg-accent-emerald/10 text-accent-emerald"
                    )}
                  >
                    {cert.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{cert.issuer}</p>

                <div className="mt-4 flex flex-1 items-end justify-between pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <FiCalendar size={13} /> {cert.date}
                  </span>
                  <a
                    href={cert.issuerUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="interactive"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-cyan transition-colors hover:text-accent-purple"
                  >
                    Issuer <FiExternalLink size={12} />
                  </a>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
