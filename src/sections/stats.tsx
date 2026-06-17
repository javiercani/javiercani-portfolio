"use client"

import { motion } from "motion/react"
import { MapPin, Rocket, TrendingUp, Users } from "lucide-react"

const stats = [
  { icon: Rocket, value: "50+", label: "Proyectos entregados", suffix: "" },
  { icon: Users, value: "30+", label: "Clientes satisfechos", suffix: "" },
  { icon: TrendingUp, value: "99", label: "Uptime promedio", suffix: "%" },
  { icon: MapPin, value: "ARG", label: "Base en Argentina", suffix: "" },
]

export function StatsSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-brand" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-500/[0.06] rounded-full blur-[100px]" />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-1">
                {stat.value}
                <span className="text-gradient">{stat.suffix}</span>
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
