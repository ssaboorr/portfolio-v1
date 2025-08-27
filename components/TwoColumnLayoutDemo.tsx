"use client"

import TwoColumnLayout from "./TwoColumnLayout"

const TwoColumnLayoutDemo = () => {
  return (
    <div className="space-y-16">
      {/* Example 1: Image on left, text on right */}
      <TwoColumnLayout
        imageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_C105AF253974-1-zU5lWnLuepHZXmPsMDlXszNZyrrZOJ.jpeg"
        imageAlt="Full Stack Developer"
        secondaryText="Full Stack Developer"
        primaryText={`EXTENSIVE\nEXPERIENCE IN\nTHE\nDIGITAL\nWORLD`}
        description="With over a decade of experience in the digital realm, I excel at connecting brands with their audiences through innovative and impactful digital solutions."
        imagePosition="left"
        accentColor="#E67E22"
      />

      {/* Example 2: Image on right, text on left */}
      <TwoColumnLayout
        imageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_C105AF253974-1-zU5lWnLuepHZXmPsMDlXszNZyrrZOJ.jpeg"
        imageAlt="Design Expertise"
        secondaryText="Design Expert"
        primaryText={`CREATIVE\nDESIGN\nSOLUTIONS\nFOR\nMODERN\nBRANDS`}
        description="Specializing in user-centered design that creates meaningful connections between brands and their audiences through intuitive interfaces and compelling visual experiences."
        imagePosition="right"
        accentColor="#2C3E50"
      />

      {/* Example 3: Custom styling */}
      <TwoColumnLayout
        imageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_C105AF253974-1-zU5lWnLuepHZXmPsMDlXszNZyrrZOJ.jpeg"
        imageAlt="Development Skills"
        secondaryText="Full Stack Developer"
        primaryText={`BUILDING\nTHE FUTURE\nOF THE\nWEB`}
        description="Creating robust, scalable web applications using cutting-edge technologies and best practices to deliver exceptional user experiences."
        imagePosition="left"
        accentColor="#8B5CF6"
        className="my-20"
      />
    </div>
  )
}

export default TwoColumnLayoutDemo
