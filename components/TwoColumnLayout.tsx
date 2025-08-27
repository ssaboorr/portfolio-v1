"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import PixelCard from "./PixelCard"

interface TwoColumnLayoutProps {
  imageSrc: string
  imageAlt: string
  secondaryText?: string
  primaryText: string
  description: string
  imagePosition?: "left" | "right"
  accentColor?: string
  className?: string
}

export default function TwoColumnLayout({
  imageSrc,
  imageAlt,
  secondaryText,
  primaryText,
  description,
  imagePosition = "left",
  accentColor = "#E67E22",
  className = ""
}: TwoColumnLayoutProps) {
  const [showFullDescription, setShowFullDescription] = useState(false)
  
  // Split description into half and full
  const halfDescription = description.length > 150 ? description.substring(0, 150) + "..." : description
  const displayDescription = showFullDescription ? description : halfDescription
  const hasMoreContent = description.length > 150

  const ImageSection = () => (
    <div className="relative w-full h-full min-h-[400px] max-h-[800px]">
      <PixelCard 
              variant="default"
              backgroundImage={imageSrc}
              className="w-full h-[350px] lg:h-[800px]"
            />
      {secondaryText && (
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-800">
          {secondaryText}
        </div>
      )}
    </div>
  )

  const TextSection = () => (
    <div className="relative w-full h-full flex flex-col justify-center px-6 py-4 md:px-8 lg:px-10">
      {/* Main heading */}
      <div className="mb-4">
        <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-black text-[#2C3E50] leading-none tracking-tight">
          {primaryText.split('\n').map((line, index) => (
            <span key={index} className="block">
              {line}
            </span>
          ))}
        </h2>   
      </div>

      {/* Description */}
      <div className="max-w-lg">
        <motion.div
          initial={{ height: "auto" }}
          animate={{ 
            height: showFullDescription ? "auto" : "auto",
            opacity: 1
          }}
          transition={{ 
            duration: 0.4, 
            ease: "easeInOut",
            opacity: { duration: 0.3 }
          }}
          className="overflow-hidden"
        >
          <motion.p 
            key={showFullDescription ? "full" : "half"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm md:text-base text-gray-700 leading-relaxed"
          >
            {displayDescription}
          </motion.p>
        </motion.div>
        
        {/* More/Less Toggle Text */}
        {hasMoreContent && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-3"
          >
            <motion.span
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="inline-block cursor-pointer text-sm font-medium transition-colors duration-200 hover:opacity-80"
              style={{ color: accentColor }}
            >
              {showFullDescription ? "Show Less" : "Show More"}
            </motion.span>
          </motion.div>
        )}
      </div>

      {/* Right accent bar */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1"
        style={{ backgroundColor: accentColor }}
      />
    </div>
  )

  return (
    <div className={`mt-10 w-full grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 min-h-[400px] max-h-[800px] ${className}`}>
      {imagePosition === "left" ? (
        <>
          {/* Image Column - Takes 3/5 of the width on large screens */}
          <div className="lg:col-span-3">
            <ImageSection />
          </div>
          {/* Text Column - Takes 2/5 of the width on large screens */}
          <div className="lg:col-span-2 relative">
            <TextSection />
          </div>
        </>
      ) : (
        <>
          {/* Text Column - Takes 2/5 of the width on large screens */}
          <div className="lg:col-span-2 relative">
            <TextSection />
          </div>
          {/* Image Column - Takes 3/5 of the width on large screens */}
          <div className="lg:col-span-3">
            <ImageSection />
          </div>
        </>
      )}
    </div>
  )
}
