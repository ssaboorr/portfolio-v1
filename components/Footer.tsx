"use client"

import { motion } from "framer-motion"
import ConnectSection from "./ConnectSection"

const Footer = () => {
  return (
    <footer className="relative min-h-screen bg-[#1e3a8a] overflow-hidden">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px), repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px)'
          }}
        />
      </div>

      {/* Top Header - Skills Marquee */}
      <div className="absolute top-0 left-0 w-full overflow-hidden whitespace-nowrap py-4">
        <div className="inline-flex animate-marquee">
          <span className="text-[#E67E22] text-lg mx-8">Developer</span>
          <span className="text-[#E67E22] text-lg mx-2">+</span>
          <span className="text-[#E67E22] text-lg mx-8">Designer</span>
          <span className="text-[#E67E22] text-lg mx-2">+</span>
          <span className="text-[#E67E22] text-lg mx-8">Freelance</span>
          <span className="text-[#E67E22] text-lg mx-2">x</span>
          <span className="text-[#E67E22] text-lg mx-8">Creative</span>
          <span className="text-[#E67E22] text-lg mx-2">+</span>
          <span className="text-[#E67E22] text-lg mx-8">Developer</span>
          <span className="text-[#E67E22] text-lg mx-2">+</span>
          <span className="text-[#E67E22] text-lg mx-8">Designer</span>
          <span className="text-[#E67E22] text-lg mx-2">+</span>
          <span className="text-[#E67E22] text-lg mx-8">Freelance</span>
          <span className="text-[#E67E22] text-lg mx-2">x</span>
          <span className="text-[#E67E22] text-lg mx-8">Creative</span>
        </div>
      </div>

      {/* Connect Section */}
      <ConnectSection 
        title1="C"
        title2="ON"
        title3="NECT"
        leftContent="Ready to take your digital project to the next level? Feel free to reach out to me for inquiries, collaborations, or just to say hello!"
        rightLocation="Dubai"
        rightEmail="info@sabooransari.com"
        rightPhone="+971 50 738 6763"
        signature="Saboor Ansari"
        imageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_C105AF253974-1-zU5lWnLuepHZXmPsMDlXszNZyrrZOJ.jpeg"
      />
    </footer>
  )
}

export default Footer
