"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { SplitText as GSAPSplitText } from "gsap/SplitText"

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  duration?: number
  ease?: string
  splitType?: "chars" | "words" | "lines"
  from?: gsap.TweenVars
  to?: gsap.TweenVars
  threshold?: number
  rootMargin?: string
  textAlign?: "left" | "center" | "right"
  onLetterAnimationComplete?: () => void
}

const SplitText = ({
  text,
  className = "",
  delay = 0,
  duration = 0.6,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "left",
  onLetterAnimationComplete
}: SplitTextProps) => {
  const textRef = useRef<HTMLDivElement>(null)
  const splitTextRef = useRef<GSAPSplitText | null>(null)

  useEffect(() => {
    if (!textRef.current) return

    // Create SplitText instance
    splitTextRef.current = new GSAPSplitText(textRef.current, {
      type: splitType,
      charsClass: "char",
      wordsClass: "word",
      linesClass: "line"
    })

    // Set initial state
    gsap.set(splitTextRef.current[splitType], from)

    // Create intersection observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate text
            gsap.to(splitTextRef.current![splitType], {
              ...to,
              duration,
              ease,
              stagger: 0.02,
              delay,
              onComplete: onLetterAnimationComplete
            })
            
            // Unobserve after animation
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(textRef.current)

    // Cleanup
    return () => {
      if (splitTextRef.current) {
        splitTextRef.current.revert()
      }
      observer.disconnect()
    }
  }, [text, delay, duration, ease, splitType, from, to, threshold, rootMargin, onLetterAnimationComplete])

  return (
    <div 
      ref={textRef}
      className={className}
      style={{ textAlign }}
    >
      {text}
    </div>
  )
}

export default SplitText
