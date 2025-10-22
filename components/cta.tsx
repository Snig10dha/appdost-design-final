"use client"

import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-gradient-to-br from-surface to-surface-light border border-accent/30 rounded-2xl p-12 md:p-16 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Ready to Transform Your Business?</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Let's discuss your project and create a roadmap for success. Our team is ready to bring your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-8 py-4 bg-accent text-primary rounded-full font-semibold hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/50 flex items-center justify-center gap-2 group">
              Get Free Consultation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-surface-light border border-accent/30 text-foreground rounded-full font-semibold hover:border-accent transition-all">
              Schedule a Call
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="pt-8 border-t border-surface-light flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted">
            <div className="flex items-center gap-2">
              <span className="text-accent">✓</span>
              <span>100% Client Satisfaction</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent">✓</span>
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent">✓</span>
              <span>Secure & Scalable</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
