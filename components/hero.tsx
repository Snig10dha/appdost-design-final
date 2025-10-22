"use client"

import { ArrowRight, Sparkles } from "lucide-react"

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center space-y-8 animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface rounded-full border border-accent/30">
            <Sparkles size={16} className="text-accent" />
            <span className="text-sm text-accent font-medium">Digital Transformation Experts</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
            Transform Your Ideas Into
            <span className="block bg-gradient-to-r from-accent via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Digital Reality
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
            Your trusted partner for comprehensive IT solutions. From innovative web apps to powerful mobile
            experiences, we bring excellence to every project.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-8 py-4 bg-accent text-primary rounded-full font-semibold hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/50 flex items-center justify-center gap-2 group">
              Explore Services
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-surface border border-accent/30 text-foreground rounded-full font-semibold hover:border-accent hover:bg-surface-light transition-all">
              Schedule Consultation
            </button>
          </div>
        </div>

        {/* Hero Image Placeholder */}
        <div className="mt-20 relative">
          <div className="aspect-video bg-gradient-to-br from-surface to-surface-light rounded-2xl border border-accent/20 overflow-hidden glow-accent">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="text-accent" size={40} />
                </div>
                <p className="text-muted">Showcase your digital solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
