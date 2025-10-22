"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ReadingProgress from "@/components/reading-progress"
import ScrollToTop from "@/components/scroll-to-top"
import { User, Clock, Linkedin, Twitter, MessageCircle } from "lucide-react"
import Link from "next/link"

const blogPosts: Record<
  number,
  {
    title: string
    author: string
    date: string
    category: string
    image: string
    readTime: number
    content: string
    sections: Array<{ id: string; title: string }>
    relatedPosts: Array<{ id: number; title: string; image: string }>
  }
> = {
  1: {
    title: "Priyez-Testing",
    author: "AppDost Team",
    date: "Mar 15, 2025",
    category: "Tech",
    image: "/testing-blog.jpg",
    readTime: 8,
    content: `
      <h2>Introduction to Modern Testing</h2>
      <p>Testing is a critical component of software development that ensures your application works as expected. In this comprehensive guide, we'll explore modern testing practices and methodologies.</p>
      
      <h2>Why Testing Matters</h2>
      <p>Quality assurance through testing helps catch bugs early, reduces development costs, and improves user satisfaction. Let's dive into the different types of testing approaches.</p>
      
      <h2>Unit Testing Best Practices</h2>
      <p>Unit tests are the foundation of a solid testing strategy. They test individual components in isolation, making it easier to identify and fix issues.</p>
      
      <h2>Integration Testing</h2>
      <p>Integration tests verify that different components work together correctly. This is crucial for ensuring your application functions as a cohesive whole.</p>
      
      <h2>End-to-End Testing</h2>
      <p>E2E tests simulate real user interactions with your application, providing the highest level of confidence in your application's functionality.</p>
    `,
    sections: [
      { id: "introduction", title: "Introduction to Modern Testing" },
      { id: "why-testing", title: "Why Testing Matters" },
      { id: "unit-testing", title: "Unit Testing Best Practices" },
      { id: "integration", title: "Integration Testing" },
      { id: "e2e", title: "End-to-End Testing" },
    ],
    relatedPosts: [
      { id: 2, title: "Test 222", image: "/development-blog.jpg" },
      { id: 4, title: "React Best Practices", image: "/react-blog.jpg" },
    ],
  },
  2: {
    title: "Test 222",
    author: "AppDost Team",
    date: "Mar 10, 2025",
    category: "Development",
    image: "/development-blog.jpg",
    readTime: 6,
    content: `
      <h2>Latest Web Development Trends</h2>
      <p>The web development landscape is constantly evolving. Stay ahead of the curve with these emerging trends and technologies.</p>
      
      <h2>AI-Powered Development</h2>
      <p>Artificial intelligence is revolutionizing how we build web applications, from code generation to automated testing.</p>
      
      <h2>Edge Computing</h2>
      <p>Edge computing brings computation closer to the data source, reducing latency and improving performance for users worldwide.</p>
      
      <h2>Web3 and Blockchain</h2>
      <p>Decentralized applications are opening new possibilities for building trustless, transparent systems.</p>
    `,
    sections: [
      { id: "trends", title: "Latest Web Development Trends" },
      { id: "ai", title: "AI-Powered Development" },
      { id: "edge", title: "Edge Computing" },
      { id: "web3", title: "Web3 and Blockchain" },
    ],
    relatedPosts: [
      { id: 1, title: "Priyez-Testing", image: "/testing-blog.jpg" },
      { id: 5, title: "Cloud Migration Guide", image: "/cloud-blog.jpg" },
    ],
  },
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const postId = Number.parseInt(params.id)
  const post = blogPosts[postId]
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true")
    }
  }, [])

  if (!post) {
    return (
      <main className="min-h-screen flex flex-col">
        <Navigation isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Post Not Found</h1>
            <Link href="/blog" className="text-accent hover:text-accent/80">
              Back to Blog
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <ReadingProgress />
      <ScrollToTop />

      {/* Featured Image */}
      <div className="w-full h-96 overflow-hidden">
        <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
      </div>

      {/* Article Content */}
      <article className="py-12 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-accent text-primary text-xs font-medium rounded-full">{post.category}</span>
              <span className="text-muted text-sm">{post.date}</span>
            </div>
            <h1 className="text-5xl font-bold text-foreground">{post.title}</h1>
            <div className="flex items-center gap-6 text-muted">
              <div className="flex items-center gap-2">
                <User size={18} />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                {post.readTime} min read
              </div>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
            <span className="text-muted text-sm">Share:</span>
            <button className="p-2 bg-card border border-border rounded-lg hover:border-accent transition-colors">
              <Linkedin size={20} className="text-accent" />
            </button>
            <button className="p-2 bg-card border border-border rounded-lg hover:border-accent transition-colors">
              <Twitter size={20} className="text-accent" />
            </button>
            <button className="p-2 bg-card border border-border rounded-lg hover:border-accent transition-colors">
              <MessageCircle size={20} className="text-accent" />
            </button>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6 prose prose-invert max-w-none">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            {/* Table of Contents */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card border border-border rounded-2xl p-6">
                <h3 className="font-bold text-foreground mb-4">Table of Contents</h3>
                <ul className="space-y-2">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => setActiveSection(section.id)}
                        className={`text-sm transition-colors ${
                          activeSection === section.id
                            ? "text-accent font-semibold"
                            : "text-muted hover:text-foreground"
                        }`}
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16 pt-8 border-t border-border">
            <h2 className="text-3xl font-bold text-foreground mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {post.relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.id}`}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/50 transition-all"
                >
                  <div className="relative overflow-hidden h-40">
                    <img
                      src={relatedPost.image || "/placeholder.svg"}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-foreground group-hover:text-accent transition-colors">
                      {relatedPost.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
