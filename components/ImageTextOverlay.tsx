"use client"

import { motion } from "framer-motion"
import PixelCard from "./PixelCard"

interface ImageTextOverlayProps {
  imageSrc: string
  imageAlt: string
  title: string
  description: string
  className?: string
}

export default function ImageTextOverlay({
  imageSrc,
  imageAlt,
  title,
  description,
  className = ""
}: ImageTextOverlayProps) {
  return (
    <div className={` px-6 ${className} mb-70`}>
      <div className="max-w-6xl mx-auto">
        <div className="relative w-[600px] h-[500px] max-w-[600px] max-h-[500px] mx-auto">
          {/* Image Background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="absolute inset-0"
          >
             <PixelCard 
              variant="default"
              backgroundImage={imageSrc}
              className="w-full h-[350px] lg:h-[800px]"
            />
          </motion.div>

          {/* Text Overlay - Right Side, Half on Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="absolute left-80 top-1/2 transform -translate-y-1/2 z-10"
          >
            <div className="bg-black/20  rounded-l-lg p-4 border border-white/30 shadow-lg">
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl font-black text-white leading-tight mb-3  whitespace-nowrap"
              >
                {title}
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
                className="text-sm md:text-base text-white leading-relaxed  max-w-xs"
              >
                {description}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
