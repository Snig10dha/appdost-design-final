"use client"

import { useState, useEffect } from "react"
import LoadingScreen from "@/components/loading-screen"
import AuthPage from "@/components/auth-page"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Stats from "@/components/stats"
import Services from "@/components/services"
import Process from "@/components/process"
import Projects from "@/components/projects"
import InteractiveCharts from "@/components/interactive-charts"
import BrandingGuide from "@/components/branding-guide"
import CTA from "@/components/cta"
import Footer from "@/components/footer"
import NotificationBell from "@/components/notification-bell"
import ChatAssistant from "@/components/chat-assistant"
import ThemeToggle from "@/components/theme-toggle"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [theme, setTheme] = useState<"light" | "dark">("dark")

  useEffect(() => {
    // Simulate loading screen
    const timer = setTimeout(() => setIsLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Apply theme
    const root = document.documentElement
    if (theme === "light") {
      root.classList.remove("dark")
    } else {
      root.classList.add("dark")
    }
  }, [theme])

  if (isLoading) {
    return <LoadingScreen />
  }

  if (!isLoggedIn) {
    return <AuthPage setIsLoggedIn={setIsLoggedIn} />
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <NotificationBell />
      <ChatAssistant />
      <Hero />
      <Stats />
      <Services />
      <InteractiveCharts />
      <Process />
      <Projects />
      <BrandingGuide />
      <CTA />
      <Footer />
    </main>
  )
}
