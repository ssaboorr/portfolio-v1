"use client"

import { motion } from "framer-motion"

interface TitleHeaderProps {
  title1: string
  title2: string
  title3: string
}

const TitleHeader = ({ title1, title2, title3 }: TitleHeaderProps) => {
  return (
    <div className="w-full flex justify-around items-center py-8 px-4">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl sm:text-6xl md:text-8xl lg:text-10xl xl:text-[12rem] font-black text-[#2C3E50] leading-none tracking-tight">
        {title1}
      </motion.h2>
      
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl sm:text-6xl md:text-8xl lg:text-10xl xl:text-[12rem] font-black text-[#2C3E50] leading-none tracking-tight">
        {title2}
      </motion.h2>
      
       <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl sm:text-6xl md:text-8xl lg:text-10xl xl:text-[12rem] font-black text-[#2C3E50] leading-none tracking-tight">
        {title3}
      </motion.h2>
    </div>
  )
}

export default TitleHeader
