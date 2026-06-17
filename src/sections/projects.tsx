"use client"

import { motion } from "motion/react"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "CPT Backend",
    description: "Sistema backend robusto para gestión de contenido y operaciones. API REST escalable con Node.js y PostgreSQL.",
    tags: ["Node.js", "Express", "PostgreSQL", "Docker"],
    href: "https://github.com/javiercani/cpt-backend",
    color: "from-brand-500/20 to-accent-violet/20",
  },
  {
    title: "N8N Curso Vivo",
    description: "Plataforma educativa interactiva para aprender automatizaciones con n8n. Contenido dinámico y comunidad integrada.",
    tags: ["Next.js", "Tailwind", "MDX", "Vercel"],
    href: "https://github.com/javiercani/n8n-curso-vivo",
    color: "from-accent-pink/20 to-accent-orange/20",
  },
  {
    title: "Cursos Digitales",
    description: "Ecosistema de cursos online con tracking de progreso, pagos y certificados. Experiencia de aprendizaje inmersiva.",
    tags: ["React", "Stripe", "Firebase", "TypeScript"],
    href: "https://github.com/javiercani/cursos-digitales",
    color: "from-accent-teal/20 to-brand-500/20",
  },
]

export function ProjectsSection() {
  return (
    <section id="proyectos" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />

      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-pink/10 text-accent-pink text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Proyectos <span className="text-gradient">Destacados</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Una selección de proyectos donde combiné tecnología, diseño y estrategia para crear soluciones reales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <article className="card-elevated h-full p-6 sm:p-8 relative overflow-hidden">
                  {/* Gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent-violet/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <ExternalLink className="w-5 h-5 text-primary" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                    </div>

                    <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="https://github.com/javiercani"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4"
          >
            Ver todos los proyectos en GitHub
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
