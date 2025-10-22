"use client"

import { useState } from "react"
import { Search, Filter, ChevronDown } from "lucide-react"

interface BlogHeaderProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

const categories = ["All", "Tech", "Design", "Company", "Development", "Security", "Cloud"]

export default function BlogHeader({ selectedCategory, onCategoryChange }: BlogHeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="sticky top-16 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Bar */}
          <div className="w-full md:w-96 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={20} />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-foreground hover:border-accent transition-colors"
            >
              <Filter size={18} />
              <span>{selectedCategory}</span>
              <ChevronDown size={18} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {isOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      onCategoryChange(cat)
                      setIsOpen(false)
                    }}
                    className={`w-full text-left px-4 py-2 hover:bg-primary/20 transition-colors ${
                      selectedCategory === cat ? "text-accent font-semibold" : "text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
