"use client"

import type React from "react"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Users, TrendingUp, Lightbulb, ALargeSmall as BalanceScale, Award, BookOpen } from "lucide-react"

const benefits = [
  {
    icon: Users,
    title: "Expert Team",
    description: "Work alongside 20+ talented developers with diverse expertise",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Continuous learning opportunities and career advancement programs",
  },
  {
    icon: Lightbulb,
    title: "Innovative Projects",
    description: "Work on cutting-edge projects using latest technologies",
  },
  {
    icon: BalanceScale,
    title: "Work-Life Balance",
    description: "Flexible working hours, remote options, and wellness programs",
  },
  {
    icon: Award,
    title: "Recognition",
    description: "Performance-based rewards, bonuses, and recognition programs",
  },
  {
    icon: BookOpen,
    title: "Learning Culture",
    description: "Regular training sessions, workshops, and skill development",
  },
]

export default function CareersPage() {
  const [isLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("isLoggedIn") === "true"
    }
    return false
  })

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    resume: null as File | null,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Resume submitted:", formData)
    alert("Thank you for submitting your resume! We'll review it shortly.")
    setFormData({ fullName: "", email: "", phone: "", position: "", resume: null })
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation isLoggedIn={isLoggedIn} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/20 to-transparent">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">Join Our Team</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Be part of our 20+ developer team and shape the future of IT
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">Why Work With Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <div
                  key={idx}
                  className="p-8 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">Current Openings</h2>
          <div className="bg-card border border-border rounded-2xl p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
              <Award className="text-accent" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground">No Current Openings</h3>
            <p className="text-muted max-w-md mx-auto">
              We don't have any job openings at the moment, but we're always looking for talented individuals. Feel free
              to submit your resume!
            </p>
            <button className="px-8 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors">
              Submit Your Resume
            </button>
          </div>
        </div>
      </section>

      {/* Resume Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground text-center mb-4">Submit Your Resume</h2>
          <p className="text-muted text-center mb-12">
            We're always looking for talented professionals. Submit your resume and we'll keep it on file for future
            opportunities.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border rounded-2xl p-8">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
                className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                required
              />
            </div>

            {/* Position */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Area of Interest *</label>
              <select
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                required
              >
                <option value="">Select a position</option>
                <option value="frontend">Frontend Developer</option>
                <option value="backend">Backend Developer</option>
                <option value="fullstack">Full Stack Developer</option>
                <option value="mobile">Mobile Developer</option>
                <option value="designer">UI/UX Designer</option>
                <option value="devops">DevOps Engineer</option>
              </select>
            </div>

            {/* Resume Upload */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Resume *</label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent transition-colors cursor-pointer">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setFormData({ ...formData, resume: e.target.files?.[0] || null })}
                  className="hidden"
                  id="resume-upload"
                  required
                />
                <label htmlFor="resume-upload" className="cursor-pointer">
                  <p className="text-muted mb-2">
                    {formData.resume ? formData.resume.name : "Drag and drop your resume here or click to browse"}
                  </p>
                  <p className="text-sm text-muted">Supported formats: PDF, DOC, DOCX</p>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-accent text-primary rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              Submit Resume
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
