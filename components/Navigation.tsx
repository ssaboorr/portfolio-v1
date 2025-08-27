"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface NavigationProps {
  activeSection: string
  onNavClick: (section: string) => void
}

export default function Navigation({ activeSection, onNavClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 50)
    }

    if (typeof window !== 'undefined') {
      window.addEventListener("scroll", handleScroll, { passive: true })
      return () => window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-16">
          <div className="relative flex space-x-4 px-8 py-4 m-4 mt-10">
            <AnimatePresence>
              {isScrolled && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute inset-0 bg-[#8B7355]/40 backdrop-blur-md rounded-xl"
                  style={{ zIndex: -1 }}
                />
              )}
            </AnimatePresence>
            
            <button
              onClick={() => onNavClick("index")}
              className={`text-[#2C3E50] font-medium hover:opacity-70 transition-opacity ${activeSection === "index" ? "opacity-100" : "opacity-60"}`}
            >
              INDEX
            </button>
            <button
              onClick={() => onNavClick("work")}
              className={`text-[#2C3E50] font-medium hover:opacity-70 transition-opacity ${activeSection === "work" ? "opacity-100" : "opacity-60"}`}
            >
              WORK
            </button>
            <button
              onClick={() => onNavClick("about")}
              className={`text-[#2C3E50] font-medium hover:opacity-70 transition-opacity ${activeSection === "about" ? "opacity-100" : "opacity-60"}`}
            >
              ABOUT
            </button>
            <button
              onClick={() => onNavClick("contact")}
              className={`text-[#2C3E50] font-medium hover:opacity-70 transition-opacity ${activeSection === "contact" ? "opacity-100" : "opacity-60"}`}
            >
              CONTACT
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
