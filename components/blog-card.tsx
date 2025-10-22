"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, User, ArrowRight, Clock } from "lucide-react"

interface BlogCardProps {
  id: number
  title: string
  author: string
  date: string
  category: string
  image: string
  excerpt: string
  tags: string[]
  readTime?: number
}

export default function BlogCard({
  id,
  title,
  author,
  date,
  category,
  image,
  excerpt,
  tags,
  readTime = 5,
}: BlogCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/blog/${id}`}>
      <article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300 cursor-pointer h-full flex flex-col"
      >
        {/* Image Container */}
        <div className="relative overflow-hidden h-48 bg-gradient-to-br from-primary to-secondary">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-accent text-primary text-xs font-medium rounded-full">{category}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="text-muted text-sm line-clamp-2 flex-1">{excerpt}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 2).map((tag) => (
              <span key={tag} className="px-2 py-1 bg-primary/50 text-accent text-xs rounded">
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-sm text-muted pt-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <User size={14} />
                <span className="truncate">{author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>{date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>{readTime} min</span>
              </div>
            </div>
            <ArrowRight
              size={18}
              className={`text-accent transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
            />
          </div>
        </div>
      </article>
    </Link>
  )
}
