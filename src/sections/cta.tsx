"use client"

import { motion } from "motion/react"
import { ArrowRight, Github, Linkedin, Mail, Send } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section id="contacto" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-500/[0.03] to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-500/[0.06] rounded-full blur-[120px]" />

      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-teal/10 text-accent-teal text-sm font-medium mb-6">
            Empecemos a trabajar
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6">
            ¿Tenes un proyecto en mente?
            <br />
            <span className="text-gradient">Hagámoslo realidad.</span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Me encanta convertir ideas en productos digitales que la gente disfrute usar.
            Si tenés una idea, escribime y la analizamos juntos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="mailto:javier@example.com"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Enviar email
              <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href="https://github.com/javiercani"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-all duration-300 border border-border"
            >
              Ver GitHub
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6">
            {[
              { icon: Github, href: "https://github.com/javiercani", label: "GitHub" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Mail, href: "mailto:javier@example.com", label: "Email" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl glass hover:bg-primary/10 transition-colors duration-300 group"
                aria-label={item.label}
              >
                <item.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
