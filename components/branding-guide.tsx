"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

export default function BrandingGuide() {
  const { ref, isVisible } = useScrollAnimation()
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const colors = [
    { name: "Primary Blue", hex: "#3b82f6", rgb: "59, 130, 246" },
    { name: "Accent Cyan", hex: "#06b6d4", rgb: "6, 182, 212" },
    { name: "Secondary Indigo", hex: "#6366f1", rgb: "99, 102, 241" },
    { name: "Dark Background", hex: "#0f172a", rgb: "15, 23, 42" },
    { name: "Card Background", hex: "#1e293b", rgb: "30, 41, 59" },
    { name: "Muted Text", hex: "#64748b", rgb: "100, 116, 139" },
  ]

  return (
    <section
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 ${isVisible ? "scroll-fade-in" : ""}`}
      style={{ animationDelay: isVisible ? "0s" : undefined }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Brand Guidelines</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Our design system and branding standards for consistency across all platforms
          </p>
        </div>

        {/* Logo Section */}
        <div className="mb-16 bg-card/50 backdrop-blur-xl border border-border rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-foreground mb-8">Logo & Icon</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                <span className="text-4xl font-bold text-white">AD</span>
              </div>
              <p className="text-sm text-muted text-center">Primary Logo</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-white">A</span>
              </div>
              <p className="text-sm text-muted text-center">Icon Mark</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-slate-700/50 rounded-2xl flex items-center justify-center">
                <span className="text-4xl font-bold text-cyan-400">AD</span>
              </div>
              <p className="text-sm text-muted text-center">Monochrome</p>
            </div>
          </div>
        </div>

        {/* Color Palette */}
        <div className="mb-16 bg-card/50 backdrop-blur-xl border border-border rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-foreground mb-8">Color Palette</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {colors.map((color) => (
              <div
                key={color.hex}
                className="group cursor-pointer"
                onClick={() => copyToClipboard(color.hex, color.hex)}
              >
                <div
                  className="w-full h-32 rounded-lg mb-4 border-2 border-border hover:border-accent transition-all"
                  style={{ backgroundColor: color.hex }}
                />
                <h4 className="font-semibold text-foreground mb-2">{color.name}</h4>
                <div className="space-y-1 text-sm text-muted">
                  <div className="flex items-center justify-between">
                    <span>HEX: {color.hex}</span>
                    {copied === color.hex ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </div>
                  <div>RGB: {color.rgb}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="bg-card/50 backdrop-blur-xl border border-border rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-foreground mb-8">Typography</h3>
          <div className="space-y-8">
            <div>
              <p className="text-xs text-muted uppercase tracking-widest mb-2">Heading 1</p>
              <h1 className="text-5xl font-bold text-foreground">Transform Your Ideas Into Digital Reality</h1>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-widest mb-2">Heading 2</p>
              <h2 className="text-3xl font-bold text-foreground">Our Services</h2>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-widest mb-2">Body Text</p>
              <p className="text-base text-foreground leading-relaxed">
                Your trusted partner for comprehensive IT solutions. From innovative web apps to powerful mobile
                experiences, we bring excellence to every project.
              </p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-widest mb-2">Small Text</p>
              <p className="text-sm text-muted">Supporting text for additional information and details</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
