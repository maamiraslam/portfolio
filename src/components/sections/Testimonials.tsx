"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiMessageSquare, FiStar } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/resume";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const hasTestimonials = testimonials.length > 0;

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What colleagues say"
          description="Feedback from teammates and clients I have worked alongside."
        />

        {hasTestimonials ? (
          <div className="relative mx-auto max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-2xl border border-border p-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface-2 font-display text-lg font-semibold">
                  {testimonials[index].name.charAt(0)}
                </div>
                <div className="mb-3 flex justify-center gap-1 text-accent-cyan">
                  {Array.from({ length: testimonials[index].rating }).map(
                    (_, i) => (
                      <FiStar key={i} className="h-4 w-4 fill-current" />
                    )
                  )}
                </div>
                <p className="text-pretty text-base text-muted">
                  &ldquo;{testimonials[index].feedback}&rdquo;
                </p>
                <p className="mt-4 font-semibold">{testimonials[index].name}</p>
                <p className="text-sm text-muted">
                  {testimonials[index].position}, {testimonials[index].company}
                </p>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              data-cursor="interactive"
              className="absolute left-0 top-1/2 flex h-10 w-10 -translate-x-4 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface-2"
            >
              <FiChevronLeft />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              data-cursor="interactive"
              className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 translate-x-4 items-center justify-center rounded-full border border-border bg-surface-2"
            >
              <FiChevronRight />
            </button>
          </div>
        ) : (
          <Reveal className="mx-auto max-w-xl">
            <div className="glass flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border p-12 text-center">
              <FiMessageSquare className="h-8 w-8 text-accent-cyan" />
              <p className="text-sm text-muted">
                Testimonials from colleagues and clients will appear here soon.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
