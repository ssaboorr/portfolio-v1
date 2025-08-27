"use client"

import { motion } from "framer-motion"

interface LargeTitleProps {
  text: string
  position: "left" | "center" | "right"
  delay: number
  className?: string
}

const LargeTitle = ({ text, position, delay, className = "" }: LargeTitleProps) => {
  const getPositionClasses = () => {
    switch (position) {
      case "left":
        return "absolute left-0 top-1/2 transform -translate-y-1/2 z-20"
      case "center":
        return "absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
      case "right":
        return "absolute right-8 top-1/2 transform -translate-y-1/2 z-20"
      default:
        return ""
    }
  }

  const getAnimationProps = () => {
    switch (position) {
      case "left":
        return { initial: { opacity: 0, x: -100 }, animate: { opacity: 1, x: 0 } }
      case "center":
        return { initial: { opacity: 0, y: -50 }, animate: { opacity: 1, y: 0 } }
      case "right":
        return { initial: { opacity: 0, x: 100 }, animate: { opacity: 1, x: 0 } }
      default:
        return { initial: { opacity: 0 }, animate: { opacity: 1 } }
    }
  }

  return (
    <motion.div
      {...getAnimationProps()}
      transition={{ duration: 0.8, delay }}
      className={`${getPositionClasses()} ${className}`}
    >
      <h1 className="text-8xl md:text-9xl lg:text-[12rem] xl:text-[12rem] font-black text-[#E67E22] leading-none tracking-tight">
        {text}
      </h1>
    </motion.div>
  )
}

export default LargeTitle
