import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/icons";
import { profile, stats, strengths } from "@/data/resume";

export function About() {
  return (
    <section id="about" className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="Building the systems behind the software"
          description="A quick look at how I think about infrastructure, automation, and the craft of DevOps."
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <p className="text-pretty text-base leading-relaxed text-muted sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <StaggerGroup className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="glass rounded-2xl border border-border p-5 text-center">
                    <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                      <CountUp value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-2 text-xs text-muted sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {strengths.map((strength, index) => (
              <StaggerItem key={strength.title} direction={index % 2 === 0 ? "up" : "down"}>
                <GlassCard
                  glowColor={index % 2 === 0 ? "cyan" : "purple"}
                  className="h-full"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent-cyan">
                    <TechIcon name={strength.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">
                    {strength.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {strength.description}
                  </p>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
