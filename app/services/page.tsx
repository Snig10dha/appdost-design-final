"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Code2, Smartphone, Palette, Database, Cloud, Shield, CheckCircle } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Responsive and scalable web applications built with cutting-edge technologies.",
    features: ["React & Next.js", "Full-stack Solutions", "Progressive Web Apps", "API Development"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    features: ["React Native", "Native Development", "App Store Deployment", "Push Notifications"],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that enhance user experience and engagement.",
    features: ["User Research", "Wireframing", "Brand Identity", "Prototyping"],
    color: "from-pink-500 to-red-500",
  },
  {
    icon: Database,
    title: "CRM Solutions",
    description: "Comprehensive CRM systems to manage customer relationships effectively.",
    features: ["Custom Development", "Integration Services", "Training & Support", "Data Migration"],
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services for modern businesses.",
    features: ["AWS, Azure, GCP", "Migration Services", "Performance Tuning", "DevOps"],
    color: "from-green-500 to-teal-500",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Robust security solutions to protect your business and data.",
    features: ["Security Audits", "Penetration Testing", "Compliance", "Threat Detection"],
    color: "from-red-500 to-orange-500",
  },
]

export default function ServicesPage() {
  const [isLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("isLoggedIn") === "true"
    }
    return false
  })

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation isLoggedIn={isLoggedIn} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/20 to-transparent">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">Our Services</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Comprehensive IT solutions tailored to your business needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon
              return (
                <div
                  key={idx}
                  className="group p-8 bg-card border border-border rounded-2xl hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
                >
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="text-sm text-muted flex items-center gap-3">
                        <CheckCircle size={16} className="text-accent flex-shrink-0" />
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

      {/* Development Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Development Process</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">A structured approach to deliver excellence</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "1", title: "Discovery", desc: "We understand your requirements and goals" },
              { num: "2", title: "Design", desc: "Creating beautiful and functional designs" },
              { num: "3", title: "Development", desc: "Building robust and scalable solutions" },
              { num: "4", title: "Testing", desc: "Ensuring quality and performance" },
              { num: "5", title: "Deployment", desc: "Launching your solution to production" },
              { num: "6", title: "Support", desc: "Ongoing maintenance and improvements" },
            ].map((step, idx) => (
              <div key={idx} className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-primary">{step.num}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                <p className="text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
