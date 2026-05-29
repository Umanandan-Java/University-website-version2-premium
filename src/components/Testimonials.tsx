import React from "react";
import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Student Voice",
    role: "Postgraduate Sciences",
    quote:
      "ANU gave me the room to work across classroom learning, seminars, and practical research conversations with faculty mentors.",
  },
  {
    name: "Alumni Voice",
    role: "Engineering Graduate",
    quote:
      "The university culture helped me build confidence for technical interviews, project work, and a professional career beyond campus.",
  },
  {
    name: "Research Scholar",
    role: "Doctoral Programme",
    quote:
      "The strongest part of the experience is the academic community: peer discussions, reviews, and access to interdisciplinary departments.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-16 md:py-24" id="testimonials-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-[10px] font-extrabold uppercase tracking-[4px] text-anu-gold-dark">
            Community Voices
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-anu-blue md:text-5xl">
            Student & Alumni Stories
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-anu-gold" />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink/65">
            Placeholder quotes for layout validation. Replace these with verified student and alumni testimonials when available.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.22 } }}
              className="anu-lux-card border border-ink/8 bg-bg-cream/45 p-6 shadow-sm"
            >
              <div className="mb-5 flex items-center justify-between">
                <Quote className="h-7 w-7 text-anu-gold" />
                <div className="flex gap-1 text-anu-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="font-serif text-base italic leading-relaxed text-anu-blue">"{item.quote}"</p>
              <div className="mt-6 border-t border-ink/8 pt-4">
                <strong className="block text-xs font-extrabold uppercase tracking-widest text-ink/80">{item.name}</strong>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-anu-gold">{item.role}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
