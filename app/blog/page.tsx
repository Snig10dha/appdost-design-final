"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import BlogHeader from "@/components/blog-header"
import BlogCard from "@/components/blog-card"
import BlogSidebar from "@/components/blog-sidebar"
import ScrollToTop from "@/components/scroll-to-top"
import NewsletterPopup from "@/components/newsletter-popup"

const blogPosts = [
  {
    id: 1,
    title: "Priyez-Testing",
    author: "AppDost Team",
    date: "Mar 15, 2025",
    category: "Tech",
    image: "/testing-blog.jpg",
    excerpt: "Comprehensive guide to modern testing practices and methodologies for software development.",
    tags: ["Testing", "QA", "Best Practices"],
    readTime: 8,
  },
  {
    id: 2,
    title: "Test 222",
    author: "AppDost Team",
    date: "Mar 10, 2025",
    category: "Development",
    image: "/development-blog.jpg",
    excerpt: "Exploring the latest trends in web development and how to implement them in your projects.",
    tags: ["Development", "Web", "Trends"],
    readTime: 6,
  },
  {
    id: 3,
    title: "Testing2",
    author: "AppDost Team",
    date: "Mar 5, 2025",
    category: "Company",
    image: "/services-blog.jpg",
    excerpt: "How to choose the right development services for your business needs and maximize ROI.",
    tags: ["Services", "Development", "Strategy"],
    readTime: 7,
  },
  {
    id: 4,
    title: "React Best Practices",
    author: "AppDost Team",
    date: "Feb 28, 2025",
    category: "Tech",
    image: "/react-blog.jpg",
    excerpt: "Master React development with these essential best practices and performance optimization tips.",
    tags: ["React", "Frontend", "Performance"],
    readTime: 10,
  },
  {
    id: 5,
    title: "Cloud Migration Guide",
    author: "AppDost Team",
    date: "Feb 20, 2025",
    category: "Cloud",
    image: "/cloud-blog.jpg",
    excerpt: "Step-by-step guide to migrating your applications to the cloud with minimal downtime.",
    tags: ["Cloud", "Migration", "DevOps"],
    readTime: 9,
  },
  {
    id: 6,
    title: "Cybersecurity Essentials",
    author: "AppDost Team",
    date: "Feb 15, 2025",
    category: "Security",
    image: "/security-blog.jpg",
    excerpt: "Essential cybersecurity practices every business should implement to protect their data.",
    tags: ["Security", "Cybersecurity", "Protection"],
    readTime: 8,
  },
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("isLoggedIn") === "true"
    }
    return false
  })

  const filteredPosts =
    selectedCategory === "All" ? blogPosts : blogPosts.filter((post) => post.category === selectedCategory)

  const popularPosts = blogPosts.slice(0, 3)

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation isLoggedIn={isLoggedIn} />
      <ScrollToTop />
      <NewsletterPopup />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/20 to-transparent">
        <div className="max-w-7xl mx-auto text-center space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">Insights & Innovation</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Read the latest updates, tutorials, and product stories from the AppDost team
          </p>
        </div>
      </section>

      {/* Blog Header with Filters */}
      <BlogHeader selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Blog Grid */}
            <div className="lg:col-span-2">
              <div className="grid md:grid-cols-2 gap-8">
                {filteredPosts.map((post) => (
                  <div key={post.id} className="scroll-fade-in">
                    <BlogCard {...post} />
                  </div>
                ))}
              </div>
              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted text-lg">No posts found in this category.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <BlogSidebar popularPosts={popularPosts} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
