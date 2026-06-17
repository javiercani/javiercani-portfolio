"use client"

import { motion } from "motion/react"
import { Code, Database, Globe, Palette, Server, Smartphone } from "lucide-react"

const skills = [
  {
    icon: Code,
    title: "Frontend Development",
    description: "React, Next.js, TypeScript, Tailwind CSS. Interfaces pixel-perfect y accesibles.",
    color: "bg-brand-500",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description: "Node.js, Python, REST/GraphQL APIs. Arquitecturas escalables.",
    color: "bg-accent-violet",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Diseño visual moderno, micro-interacciones y experiencias memorables.",
    color: "bg-accent-pink",
  },
  {
    icon: Globe,
    title: "SEO & Performance",
    description: "Optimización Core Web Vitals, SSR/SSG, lighthouse score 90+.",
    color: "bg-accent-orange",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Diseño responsive, PWA, experiencias táctiles optimizadas.",
    color: "bg-accent-teal",
  },
  {
    icon: Database,
    title: "Data & Integración",
    description: "PostgreSQL, MongoDB, Redis, Stripe, Auth. Integración de servicios.",
    color: "bg-brand-600",
  },
]

export function SkillsSection() {
  return (
    <section id="habilidades" className="section-padding relative">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-500/10 text-brand-600 text-sm font-medium mb-4">
            Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Skills <span className="text-gradient">& Stack</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tecnologías y herramientas que domino para crear productos digitales de alto impacto.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group card-elevated p-6 sm:p-8"
            >
              <div className={`w-12 h-12 ${skill.color} rounded-xl flex items-center justify-center mb-5 text-white shadow-lg`}>
                <skill.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {skill.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
