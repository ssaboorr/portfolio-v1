"use client"

import { motion } from "framer-motion"
import PixelCard from "./PixelCard"
import { Animator, ScrollContainer, ScrollPage, batch, Fade, FadeIn, FadeOut, Move, MoveIn, MoveOut, Sticky, StickyIn, StickyOut, Zoom, ZoomIn, ZoomOut } from "react-scroll-motion";
const HeroSection = () => {
  const ZoomInScrollOut = batch(StickyIn(), FadeIn(), ZoomIn());
  const FadeUp = batch(Fade(), Move(), Sticky());
  return (
    <ScrollContainer>
      <ScrollPage>
      <section className="relative w-full min-h-screen mb-32 scroll-animate">
      <div className="relative w-full h-full">
        
        {/* Left Section - Contact Info */}
      
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 flex flex-col items-start space-y-8 scroll-animate z-30">
          {/* Top Left Line */}
          <div className="w-px h-8 bg-[#2C3E50] self-start"></div>
          
          {/* Barcode with Animation */}

          
          <div className="flex space-x-1 animate-pulse">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="bg-[#2C3E50]"
                style={{
                  width: Math.random() > 0.5 ? "2px" : "1px",
                  height: "60px",
                }}
              />
            ))}
          </div>
         
          {/* Phone Number */}
          <div className="text-[#2C3E50] text-sm font-medium">
            
           +971 50 738 6763</div>
          
          {/* Description */}
          <div className="text-[#2C3E50] text-sm italic max-w-xs">
            Skilled in both
            <br />
            <span className="italic">developing</span> and <span className="italic">design</span>
          </div>
          
          {/* Bottom Left Line */}
          <div className="w-px h-8 bg-[#2C3E50] self-start mt-auto"></div>
        </div>

        {/* Center Section - Image with Overlay */}
        <div className="relative w-full h-full flex justify-center items-center overflow-visible">
          <div className="relative overflow-visible rounded-lg bg-[#E8DDD4] p-4 w-[40%] max-w-6xl">
            <PixelCard 
              variant="default"
              backgroundImage="/IMG_0071.jpg"
              className="w-full h-[350px] lg:h-[800px]"
            />
            
            {/* Overlay Text - Half on image, half outside */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-8 -left-37 z-50"
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-[#E67E22] text-4xl lg:text-5xl font-script leading-tight whitespace-nowrap"
              >
                
                Full Stack Developer
              </motion.div>
            </motion.div>
            
            
          </div>
        </div>

        {/* Right Section - Descriptive Text - Positioned on top of center */}
        <div className="absolute right-50 top-1/2 transform -translate-y-1/2 flex flex-col items-end space-y-8 scroll-animate z-40">
          {/* Top Right Line */}
          <div className="w-px h-8 bg-[#2C3E50] self-start"></div>
          
          {/* Text Content */}
          <div className="space-y-4 text-right max-w-xl">
  
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[#2C3E50] text-xl leading-relaxed"
            >
             Hi, Im , a Full Stack Developer with 4 years of experience specializing in building scalable and high-performance web and mobile applications using React.js, React Native,Node js  and JavaScript.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-[#2C3E50] text-xl leading-relaxed"
            >
             I have a strong foundation in creating responsive, user-friendly interfaces, optimizing performance, and working with REST APIs. Throughout my career, I have collaborated with cross-functional teams to develop and maintain complex applications, ensuring a seamless user experience.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-[#2C3E50] text-xl leading-relaxed"
            >
              By delivering unique and impressive websites, clients can confidently showcase their brand and communicate
              in the digital space. Every vision deserves to shine online, and that's the goal.
            </motion.p>
          </div>
          
          {/* Coordinates */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-[#2C3E50] text-xl font-mono"
          >
            / 51.5270258 // 5.9753635
          </motion.div>
          
          {/* Bottom Right Line */}
          <div className="w-px h-8 bg-[#2C3E50] self-start mt-auto"></div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="block lg:hidden mt-8 px-6">
        <div className="space-y-6">
          <h2 className="text-[#E67E22] text-4xl font-script mb-4 leading-tight">Developer</h2>

          <p className="text-[#2C3E50] text-base leading-relaxed">
            With a strong focus on creative development, digital stories are crafted to engage. Expertise in interactive
            animations and detailed design enables the creation of websites that stand out and leave a lasting impact.
          </p>

          <p className="text-[#2C3E50] text-base leading-relaxed">
            Specializing in impressive online experiences, clients receive tailored solutions to elevate their digital
            presence. Each project aims to capture attention and engage audiences effectively.
          </p>

          <p className="text-[#2C3E50] text-base leading-relaxed">
            By delivering unique and impressive websites, clients can confidently showcase their brand and communicate
            in the digital space. Every vision deserves to shine online, and that's the goal.
          </p>
        </div>
      </div>
    </section>
      </ScrollPage>
    </ScrollContainer>
   
  )
}

export default HeroSection
