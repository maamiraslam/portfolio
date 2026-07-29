import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/icons";
import { achievements } from "@/data/resume";

const accents: Array<"cyan" | "purple" | "emerald"> = [
  "cyan",
  "purple",
  "emerald",
];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="Achievements"
          title="Moments that shaped the work"
          description="Leadership, training, and impact beyond the day-to-day ticket queue."
        />

        <StaggerGroup
          stagger={0.08}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {achievements.map((achievement, index) => (
            <StaggerItem key={achievement.title}>
              <GlassCard
                glowColor={accents[index % accents.length]}
                className="h-full"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent-cyan">
                  <TechIcon name={achievement.icon} className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent-purple">
                  {achievement.category}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold">
                  {achievement.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {achievement.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
