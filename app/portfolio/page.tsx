"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const projects = [
  {
    id: 1,
    title: "BEU Mate - Bihar Engineering",
    category: "Educational Platform",
    tags: ["React Native", "Node.js", "AI/ML"],
    image: "/educational-platform.jpg",
    description:
      "An AI-powered study companion for B.Tech students offering personalized learning, career guidance, and placement preparation.",
  },
  {
    id: 2,
    title: "Devskillquest",
    category: "Learning Platform",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    image: "/learning-platform.jpg",
    description:
      "An interactive learning platform designed for aspiring developers to master coding skills through hands-on projects.",
  },
  {
    id: 3,
    title: "The Weddings Chapter",
    category: "Wedding Planning",
    tags: ["PHP", "Laravel", "MySQL"],
    image: "/wedding-planning.jpg",
    description: "A premium wedding planning platform connecting couples with top vendors, venues, and services.",
  },
  {
    id: 4,
    title: "E-Commerce Platform",
    category: "E-Commerce",
    tags: ["React", "Node.js", "Stripe"],
    image: "/ecommerce-platform.jpg",
    description: "A full-featured e-commerce solution with payment integration and inventory management.",
  },
  {
    id: 5,
    title: "CRM Management System",
    category: "Business Software",
    tags: ["Vue.js", "Python", "PostgreSQL"],
    image: "/crm-system.jpg",
    description: "A comprehensive CRM system for managing customer relationships and sales pipelines.",
  },
  {
    id: 6,
    title: "Mobile Banking App",
    category: "FinTech",
    tags: ["React Native", "Firebase", "Security"],
    image: "/banking-app.jpg",
    description: "A secure mobile banking application with real-time transactions and account management.",
  },
]

const categories = ["All Projects", "Web Development", "Mobile Apps", "E-commerce", "UI/UX Design"]

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Projects")
  const [isLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("isLoggedIn") === "true"
    }
    return false
  })

  const filteredProjects =
    selectedCategory === "All Projects" ? projects : projects.filter((p) => p.category.includes(selectedCategory))

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation isLoggedIn={isLoggedIn} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/20 to-transparent">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">Our Portfolio</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Real projects. Real results. See how we've helped businesses transform their digital presence.
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-accent text-primary"
                    : "bg-card border border-border text-foreground hover:border-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
              >
                <div className="relative overflow-hidden h-48 bg-gradient-to-br from-primary to-secondary">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-accent font-medium mb-2">{project.category}</p>
                    <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  </div>
                  <p className="text-muted text-sm">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-primary/50 text-accent text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="w-full py-2 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
