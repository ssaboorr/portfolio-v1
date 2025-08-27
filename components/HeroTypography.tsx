"use client"

import SplitText from "./SplitText"

export default function HeroTypography() {
  const handleAnimationComplete = () => {
    console.log("Animation completed!")
  }

  return (
    <div className="text-center mt-8 mb-12 scroll-animate">
      <SplitText
        text="ANSARI"
        className="text-4xl sm:text-6xl md:text-8xl lg:text-10xl xl:text-[12rem] font-black text-[#2C3E50] leading-none tracking-tight block"
        delay={0.2}
        duration={0.8}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 50 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        // onLetterAnimationComplete={handleAnimationComplete}
      />
      <SplitText
        text="ABDUS SABOOR"
        className="text-4xl sm:text-6xl md:text-8xl lg:text-10xl xl:text-[12rem] font-black text-[#2C3E50] leading-none tracking-tight -mt-2 sm:-mt-4 md:-mt-6 lg:-mt-7 xl:-mt-8 block"
        delay={0.6}
        duration={0.8}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 50 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        // onLetterAnimationComplete={handleAnimationComplete}
      />
    </div>
  )
}
