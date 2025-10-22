"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X, Mail } from "lucide-react"

export default function NewsletterPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      if (scrollPercent > 70 && !isVisible && !submitted) {
        setIsVisible(true)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isVisible, submitted])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => {
        setIsVisible(false)
        setEmail("")
        setSubmitted(false)
      }, 2000)
    }
  }

  return (
    <>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl animate-fade-in-up">
            <button
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 text-muted hover:text-foreground transition-colors"
            >
              <X size={24} />
            </button>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Stay Updated</h2>
              <p className="text-muted">Subscribe to our newsletter for the latest insights and updates.</p>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <Mail size={18} />
                    Subscribe
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-center">
                  Thanks for subscribing!
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
