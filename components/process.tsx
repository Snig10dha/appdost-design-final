"use client"

const steps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "We deep dive into your requirements, understand your business goals, and create a comprehensive project roadmap.",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description: "Our design team creates intuitive wireframes, stunning UI mockups, and interactive prototypes.",
  },
  {
    number: "03",
    title: "Development & Testing",
    description: "Expert developers write clean, scalable code while our QA team performs rigorous testing.",
  },
  {
    number: "04",
    title: "Deployment & Support",
    description: "We handle complete deployment and provide ongoing maintenance, updates, and 24/7 support.",
  },
]

export default function Process() {
  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface/30 border-y border-surface-light">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Development Process</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A proven methodology that ensures quality, efficiency, and client satisfaction
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-24 -right-4 w-8 h-0.5 bg-gradient-to-r from-accent to-transparent"></div>
              )}

              <div className="p-8 bg-surface/50 border border-surface-light rounded-xl hover:border-accent/50 transition-all">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-gradient-to-br from-accent to-accent-dark">
                      <span className="text-2xl font-bold text-primary">{step.number}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted">{step.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
