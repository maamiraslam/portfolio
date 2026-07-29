"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiAlertCircle, FiExternalLink, FiGithub, FiStar, FiUsers } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { useGithubStats } from "@/hooks/useGithubStats";
import { profile } from "@/data/resume";

export function GithubStats() {
  const state = useGithubStats(profile.githubUsername);

  return (
    <section className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="GitHub"
          title="Live activity from GitHub"
          description="Pulled directly from the GitHub REST API at page load."
        />

        {state.status === "loading" && (
          <div className="flex justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-accent-cyan border-t-transparent" />
          </div>
        )}

        {state.status === "error" && (
          <Reveal className="mx-auto max-w-md text-center">
            <div className="glass flex flex-col items-center gap-3 rounded-2xl border border-border p-8">
              <FiAlertCircle className="h-8 w-8 text-accent-purple" />
              <p className="text-sm text-muted">
                GitHub stats could not be loaded right now, likely due to API rate
                limits. Visit the profile directly instead.
              </p>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="interactive"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-cyan"
              >
                <FiGithub size={15} /> {profile.github.replace("https://", "")}
              </a>
            </div>
          </Reveal>
        )}

        {state.status === "success" && (
          <div className="flex flex-col gap-8">
            <StaggerGroup className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              <StaggerItem>
                <GlassCard glowColor="cyan" className="text-center">
                  <FiGithub className="mx-auto mb-2 h-5 w-5 text-accent-cyan" />
                  <p className="font-display text-3xl font-bold">
                    <CountUp value={state.data.publicRepos} />
                  </p>
                  <p className="mt-1 text-xs text-muted">Public Repositories</p>
                </GlassCard>
              </StaggerItem>
              <StaggerItem>
                <GlassCard glowColor="purple" className="text-center">
                  <FiUsers className="mx-auto mb-2 h-5 w-5 text-accent-purple" />
                  <p className="font-display text-3xl font-bold">
                    <CountUp value={state.data.followers} />
                  </p>
                  <p className="mt-1 text-xs text-muted">Followers</p>
                </GlassCard>
              </StaggerItem>
              <StaggerItem>
                <GlassCard glowColor="emerald" className="text-center">
                  <FiStar className="mx-auto mb-2 h-5 w-5 text-accent-emerald" />
                  <p className="font-display text-3xl font-bold">
                    <CountUp value={state.data.stars} />
                  </p>
                  <p className="mt-1 text-xs text-muted">Total Stars</p>
                </GlassCard>
              </StaggerItem>
              <StaggerItem>
                <GlassCard glowColor="cyan" className="text-center">
                  <FiUsers className="mx-auto mb-2 h-5 w-5 text-accent-cyan" />
                  <p className="font-display text-3xl font-bold">
                    <CountUp value={state.data.following} />
                  </p>
                  <p className="mt-1 text-xs text-muted">Following</p>
                </GlassCard>
              </StaggerItem>
            </StaggerGroup>

            <Reveal>
              <GlassCard interactive={false} className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <Image
                  src={state.data.avatarUrl}
                  alt={`${profile.name} on GitHub`}
                  width={72}
                  height={72}
                  className="rounded-2xl border border-border"
                />
                <div className="flex-1">
                  <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent-purple">
                    Most Used Languages
                  </p>
                  {state.data.topLanguages.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {state.data.topLanguages.map((lang) => (
                        <span
                          key={lang.name}
                          className="rounded-full border border-border bg-surface-2 px-3 py-1.5 text-xs text-muted"
                        >
                          {lang.name}
                          <span className="ml-1.5 text-accent-cyan">
                            {lang.count}
                          </span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted">
                      No public repositories with a detected language yet.
                    </p>
                  )}
                </div>
                <motion.a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 3 }}
                  data-cursor="interactive"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-sm font-medium transition-colors hover:text-accent-cyan"
                >
                  View Profile <FiExternalLink size={14} />
                </motion.a>
              </GlassCard>
            </Reveal>
          </div>
        )}
      </Container>
    </section>
  );
}
