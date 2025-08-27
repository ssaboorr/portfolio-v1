"use client"

import { motion } from "framer-motion"
import LargeTitle from "./LargeTitle"

interface ConnectSectionProps {
  title1: string
  title2: string
  title3: string
  leftContent: string
  rightLocation: string
  rightEmail: string
  rightPhone: string
  signature: string
  imageSrc: string
}

const ConnectSection = ({ 
  title1, 
  title2, 
  title3, 
  leftContent, 
  rightLocation, 
  rightEmail, 
  rightPhone, 
  signature, 
  imageSrc 
}: ConnectSectionProps) => {
  return (
    <div className="relative w-full h-full flex justify-center items-center">
      {/* Large Text Overlay */}
      <div className="relative w-full max-w-10xl mx-auto px-8">
        {/* Letter 1 - Far Left */}
        <LargeTitle 
          text={title1}
          position="left"
          delay={0.2}
        />

        {/* Letters 2 - Centered over image */}
        <LargeTitle 
          text={title2}
          position="center"
          delay={0.4}
        />

        {/* Letters 3 - Far Right */}
        <LargeTitle 
          text={title3}
          position="right"
          delay={0.6}
        />

        {/* Central Image - Inverted */}
        <div className="relative opacity-20 mx-auto w-96 h-[500px] md:w-[500px] md:h-[700px] lg:w-[600px] lg:h-[800px] mt-20">
          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            src={imageSrc}
            alt="Central Image"
            className="w-full h-full object-cover rounded-lg transform rotate-180 opacity-20"
          />
        </div>
      </div>

      {/* Left Content Block - Below title1 */}
      <div className="absolute left-8 bottom-1 z-20 max-w-sm">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-white"
        >
          <p className="text-xl leading-relaxed">
            {leftContent}
          </p>
        </motion.div>
      </div>

      {/* Right Content Block - Below title3 */}
      <div className="absolute right-8 top-20 z-20 text-right max-w-xl">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-white"
        >
          <div className="text-xl mb-1">{rightLocation}</div>
          <div className="text-xl underline mb-1">{rightEmail}</div>
          <div className="text-xl underline">{rightPhone}</div>
        </motion.div>
      </div>

      {/* Bottom Signature */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-[#E67E22] text-3xl md:text-4xl font-script"
        >
          {signature}
        </motion.div>
      </div>
    </div>
  )
}

export default ConnectSection
