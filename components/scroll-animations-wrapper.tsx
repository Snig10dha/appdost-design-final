"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import type { ReactNode } from "react"

interface ScrollAnimationsWrapperProps {
  children: ReactNode
  animation?: "fade-in" | "slide-left" | "slide-right" | "scale-in"
  delay?: number
}

export default function ScrollAnimationsWrapper({
  children,
  animation = "fade-in",
  delay = 0,
}: ScrollAnimationsWrapperProps) {
  const { ref, isVisible } = useScrollAnimation()

  const animationClass = {
    "fade-in": "scroll-fade-in",
    "slide-left": "scroll-slide-in-left",
    "slide-right": "scroll-slide-in-right",
    "scale-in": "scroll-scale-in",
  }[animation]

  return (
    <div
      ref={ref}
      className={isVisible ? animationClass : ""}
      style={{ animationDelay: isVisible ? `${delay}ms` : undefined }}
    >
      {children}
    </div>
  )
}
