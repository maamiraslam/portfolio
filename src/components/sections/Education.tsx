import { FiAward, FiBookOpen, FiCalendar, FiMapPin } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { education } from "@/data/resume";

export function Education() {
  return (
    <section id="education" className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="The formal grounding behind the hands-on infrastructure work."
        />

        <StaggerGroup className="mx-auto grid max-w-3xl grid-cols-1 gap-6">
          {education.map((item) => (
            <StaggerItem key={item.institution}>
              <GlassCard glowColor="cyan">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent-cyan">
                      {item.institution}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs text-muted sm:text-right">
                    <span className="flex items-center gap-1.5 sm:justify-end">
                      <FiCalendar size={13} /> {item.duration}
                    </span>
                    <span className="flex items-center gap-1.5 sm:justify-end">
                      <FiMapPin size={13} /> {item.location}
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-purple">
                      <FiBookOpen size={13} /> Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-emerald">
                      <FiAward size={13} /> Achievements
                    </p>
                    <ul className="flex flex-col gap-1.5 text-sm text-muted">
                      {item.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
