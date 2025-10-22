"use client"

import { Code2, Smartphone, Palette, Database, Cloud, Shield } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Responsive and scalable web applications built with cutting-edge technologies.",
    features: ["React & Next.js", "Full-stack Solutions", "Progressive Web Apps"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    features: ["React Native", "Native Development", "App Store Deployment"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that enhance user experience and engagement.",
    features: ["User Research", "Wireframing", "Brand Identity"],
  },
  {
    icon: Database,
    title: "CRM Solutions",
    description: "Comprehensive CRM systems to manage customer relationships effectively.",
    features: ["Custom Development", "Integration Services", "Training & Support"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services for modern businesses.",
    features: ["AWS, Azure, GCP", "Migration Services", "Performance Tuning"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Robust security solutions to protect your business and data.",
    features: ["Security Audits", "Penetration Testing", "Compliance"],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Services</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            End-to-end IT solutions that drive business growth and digital transformation
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className="group p-8 bg-surface/50 border border-surface-light rounded-xl hover:border-accent/50 hover:bg-surface/80 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
              >
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                  <Icon className="text-accent" size={24} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="text-sm text-muted flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
