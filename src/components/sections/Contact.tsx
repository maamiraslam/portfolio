"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiCheckCircle,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile } from "@/data/resume";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = { name: "", email: "", subject: "", message: "" };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactCards = [
  { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}` },
  { icon: FiMapPin, label: "Location", value: profile.location, href: undefined },
  { icon: FiLinkedin, label: "LinkedIn", value: "muhammad-aamir-shehzad", href: profile.linkedin },
  { icon: FiGithub, label: "GitHub", value: profile.githubUsername, href: profile.github },
];

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name";
    if (!values.email.trim()) next.email = "Please enter your email";
    else if (!emailPattern.test(values.email)) next.email = "Enter a valid email address";
    if (!values.subject.trim()) next.subject = "Please add a subject";
    if (!values.message.trim()) next.message = "Please write a short message";
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSubmitted(true);
    setForm(initialState);
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something reliable together"
          description="Open to DevOps, cloud, and platform engineering opportunities and collaborations."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-4">
            {contactCards.map((card, index) => (
              <Reveal key={card.label} delay={index * 0.06}>
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                    data-cursor="interactive"
                    className="glass flex items-center gap-4 rounded-2xl border border-border p-5 transition-colors hover:border-accent-cyan/50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent-cyan">
                      <card.icon size={18} />
                    </span>
                    <span>
                      <span className="block text-xs text-muted">{card.label}</span>
                      <span className="block text-sm font-medium">{card.value}</span>
                    </span>
                  </a>
                ) : (
                  <div className="glass flex items-center gap-4 rounded-2xl border border-border p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent-cyan">
                      <card.icon size={18} />
                    </span>
                    <span>
                      <span className="block text-xs text-muted">{card.label}</span>
                      <span className="block text-sm font-medium">{card.value}</span>
                    </span>
                  </div>
                )}
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="glass overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="Location map"
                  src="https://www.google.com/maps?q=Karachi,Pakistan&output=embed"
                  className="h-48 w-full grayscale-[40%] contrast-125"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>

          <Reveal direction="right">
            <GlassCard interactive={false} className="relative">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    label="Name"
                    value={form.name}
                    error={errors.name}
                    onChange={(value) => handleChange("name", value)}
                    placeholder="Your name"
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    error={errors.email}
                    onChange={(value) => handleChange("email", value)}
                    placeholder="you@example.com"
                  />
                </div>
                <Field
                  label="Subject"
                  value={form.subject}
                  error={errors.subject}
                  onChange={(value) => handleChange("subject", value)}
                  placeholder="What is this about?"
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-muted">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(event) => handleChange("message", event.target.value)}
                    rows={5}
                    placeholder="Tell me a bit about the opportunity or project"
                    className={cn(
                      "w-full resize-none rounded-xl border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60",
                      errors.message
                        ? "border-red-400/60"
                        : "border-border focus:border-accent-cyan"
                    )}
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1 text-xs text-red-400"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <MagneticButton type="submit" variant="primary" className="w-full sm:w-fit">
                  <FiSend size={16} /> Send Message
                </MagneticButton>
              </form>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4 flex items-center gap-2 rounded-xl border border-accent-emerald/40 bg-accent-emerald/10 px-4 py-3 text-sm text-accent-emerald"
                  >
                    <FiCheckCircle size={16} /> Opening your email client to send
                    the message.
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-muted">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-xl border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60",
          error ? "border-red-400/60" : "border-border focus:border-accent-cyan"
        )}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1 text-xs text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
