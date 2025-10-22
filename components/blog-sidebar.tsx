"use client"

import type React from "react"

import { useState } from "react"
import { Mail } from "lucide-react"

interface PopularPost {
  id: number
  title: string
  image: string
}

interface BlogSidebarProps {
  popularPosts: PopularPost[]
}

export default function BlogSidebar({ popularPosts }: BlogSidebarProps) {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setTimeout(() => {
        setSubscribed(false)
        setEmail("")
      }, 3000)
    }
  }

  return (
    <aside className="space-y-8">
      {/* Newsletter Card */}
      <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-accent/30 rounded-2xl p-6 backdrop-blur-sm">
        <h3 className="text-lg font-bold text-foreground mb-2">Subscribe to Newsletter</h3>
        <p className="text-sm text-muted mb-4">Get the latest insights and updates delivered to your inbox.</p>
        <form onSubmit={handleSubscribe} className="space-y-3">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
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
        {subscribed && (
          <div className="mt-3 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-sm">
            Thanks for subscribing!
          </div>
        )}
      </div>

      {/* Popular Posts */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">Popular Posts</h3>
        <div className="space-y-4">
          {popularPosts.map((post) => (
            <a key={post.id} href={`/blog/${post.id}`} className="group flex gap-3 hover:opacity-80 transition-opacity">
              <img
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                className="w-16 h-16 rounded-lg object-cover group-hover:scale-105 transition-transform"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {["Tech", "Design", "Company", "Development", "Security", "Cloud"].map((cat) => (
            <button
              key={cat}
              className="px-3 py-1 bg-primary/50 text-accent text-xs rounded-full hover:bg-primary/70 transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
