import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { navItems, profile, socialLinks } from "@/data/resume";
import { Container } from "@/components/ui/Container";

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border">
      <Container className="flex flex-col gap-10 py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-display text-xl font-semibold tracking-tight"
            >
              <span className="text-gradient">{profile.initials}</span>
              <span> {profile.name}</span>
            </a>
            <p className="mt-3 text-sm text-muted">{profile.tagline}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-muted sm:grid-cols-3"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-accent-cyan"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.icon as keyof typeof socialIcons];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.icon !== "mail" ? "_blank" : undefined}
                  rel={social.icon !== "mail" ? "noreferrer" : undefined}
                  aria-label={social.label}
                  data-cursor="interactive"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-2 text-muted transition-colors hover:text-accent-cyan"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Designed and built with Next.js, TypeScript and Framer Motion.</p>
        </div>
      </Container>
    </footer>
  );
}
