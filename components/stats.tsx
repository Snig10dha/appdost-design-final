"use client"

import { useEffect, useState } from "react"

const stats = [
  { label: "Projects Delivered", value: "15+", icon: "🚀" },
  { label: "Client Satisfaction", value: "100%", icon: "⭐" },
  { label: "Team Members", value: "20+", icon: "👥" },
  { label: "Years Experience", value: "1+", icon: "📅" },
]

export default function Stats() {
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    const targets = [15, 100, 20, 1]
    const intervals = targets.map((target, idx) => {
      return setInterval(() => {
        setCounts((prev) => {
          const newCounts = [...prev]
          if (newCounts[idx] < target) {
            newCounts[idx] += Math.ceil(target / 20)
          }
          return newCounts
        })
      }, 50)
    })

    return () => intervals.forEach(clearInterval)
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface/30 border-y border-surface-light">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                {counts[idx]}
                {stat.label.includes("Satisfaction") ? "%" : "+"}
              </div>
              <p className="text-muted text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
