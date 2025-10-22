"use client"

import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "BEU Mate - AI Educational Platform",
    description:
      "An AI-powered study companion for B.Tech students offering personalized learning and career guidance.",
    tags: ["React Native", "Node.js", "AI/ML"],
    image: "🎓",
    links: { playstore: "#", website: "#" },
  },
  {
    title: "Devskillquest - Learning Platform",
    description: "Interactive learning platform for aspiring developers to master coding through hands-on projects.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    image: "💻",
    links: { website: "#" },
  },
  {
    title: "The Weddings Chapter",
    description: "Premium wedding planning platform connecting couples with top vendors and services.",
    tags: ["PHP", "Laravel", "MySQL"],
    image: "💍",
    links: { website: "#" },
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Featured Projects</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Real solutions for real businesses - explore our successful projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-surface/50 border border-surface-light rounded-xl overflow-hidden hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/10"
            >
              {/* Project Image */}
              <div className="aspect-video bg-gradient-to-br from-surface to-surface-light flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                {project.image}
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                <p className="text-muted text-sm">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tidx) => (
                    <span
                      key={tidx}
                      className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-surface-light">
                  {project.links.website && (
                    <a
                      href={project.links.website}
                      className="flex-1 px-4 py-2 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                    >
                      <ExternalLink size={16} />
                      Visit
                    </a>
                  )}
                  {project.links.playstore && (
                    <a
                      href={project.links.playstore}
                      className="flex-1 px-4 py-2 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                    >
                      <ExternalLink size={16} />
                      Play Store
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-surface border border-accent/30 text-foreground rounded-full font-medium hover:border-accent hover:bg-surface-light transition-all">
            View All Projects →
          </button>
        </div>
      </div>
    </section>
  )
}
