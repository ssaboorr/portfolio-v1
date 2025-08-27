"use client"

import { Instagram, Linkedin } from "lucide-react"
import { useState, useEffect, useRef } from "react"

import HeroSection from "@/components/HeroSection"
import Navigation from "@/components/Navigation"
import HeroTypography from "@/components/HeroTypography"
import Footer from "@/components/Footer"
import ContactSection from "@/components/ContactSection"
import AboutSection from "@/components/AboutSection"
import TwoColumnLayout from "@/components/TwoColumnLayout"
import SplitText from "@/components/SplitText"
import ImageStackLayout from "@/components/ImageStackLayout"
import { Animator, ScrollContainer, ScrollPage, batch, Fade, FadeIn, FadeOut, Move, MoveIn, MoveOut, Sticky, StickyIn, StickyOut, Zoom, ZoomIn, ZoomOut } from "react-scroll-motion";

export default function Home() {
  const ZoomInScrollOut = batch(StickyIn(), FadeIn(), ZoomIn());
  const FadeUp = batch(Fade(), Move(), Sticky());
  const [activeSection, setActiveSection] = useState("index")
  const [isTransitioning, setIsTransitioning] = useState(false)

  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down")
  const [isFooterAnimated, setIsFooterAnimated] = useState(false)
  const footerRef = useRef<HTMLDivElement>(null)

  const handleNavClick = (section: string) => {
    if (section === activeSection) return

    setIsTransitioning(true)
    setTimeout(() => {
      setActiveSection(section)
      setIsTransitioning(false)

    }, 300)
  }

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return
      const currentScrollY = window.scrollY
      setScrollDirection(currentScrollY > lastScrollY ? "down" : "up")
      setLastScrollY(currentScrollY)
    }

    if (typeof window !== 'undefined') {
      window.addEventListener("scroll", handleScroll, { passive: true })
      return () => window.removeEventListener("scroll", handleScroll)
    }
  }, [lastScrollY])

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (scrollDirection === "down") {
            entry.target.classList.remove("animate-slide-out-down")
            entry.target.classList.add("animate-slide-in-up")
          } else {
            entry.target.classList.remove("animate-slide-out-down")
            entry.target.classList.add("animate-slide-in-up")
          }
        } else {
          if (scrollDirection === "up") {
            entry.target.classList.remove("animate-slide-in-up")
            entry.target.classList.add("animate-slide-out-down")
          }
        }
      })
    }, observerOptions)

    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsFooterAnimated(true)
          }
        })
      },
      { threshold: 0.3 },
    )

    const animatedElements = document.querySelectorAll(".scroll-animate")
    animatedElements.forEach((el) => observer.observe(el))

    if (footerRef.current) {
      footerObserver.observe(footerRef.current)
    }

    return () => {
      observer.disconnect()
      footerObserver.disconnect()
    }
  }, [activeSection, scrollDirection])



  return (
    <div className="min-h-screen bg-[#E8DDD4] relative overflow-hidden">
      <div className="fixed inset-0 opacity-20">
        <div className="terminal-background w-full h-full"></div>
      </div>

      {/* Fixed Navigation */}
      <Navigation
        activeSection={activeSection}
        onNavClick={handleNavClick}
      />

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6 pt-20">
        {/* Logo */}
        <div className="w-12 h-12">
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <rect x="8" y="8" width="4" height="4" fill="#2C3E50" />
            <rect x="12" y="8" width="4" height="4" fill="#2C3E50" />
            <rect x="16" y="8" width="4" height="4" fill="#2C3E50" />
            <rect x="20" y="8" width="4" height="4" fill="#2C3E50" />
            <rect x="4" y="12" width="4" height="4" fill="#2C3E50" />
            <rect x="8" y="12" width="4" height="4" fill="#2C3E50" />
            <rect x="12" y="12" width="4" height="4" fill="#2C3E50" />
            <rect x="16" y="12" width="4" height="4" fill="#2C3E50" />
            <rect x="20" y="12" width="4" height="4" fill="#2C3E50" />
            <rect x="24" y="12" width="4" height="4" fill="#2C3E50" />
            <rect x="4" y="16" width="4" height="4" fill="#2C3E50" />
            <rect x="8" y="16" width="4" height="4" fill="#FFFFFF" />
            <rect x="12" y="16" width="4" height="4" fill="#2C3E50" />
            <rect x="16" y="16" width="4" height="4" fill="#2C3E50" />
            <rect x="20" y="16" width="4" height="4" fill="#2C3E50" />
            <rect x="24" y="16" width="4" height="4" fill="#2C3E50" />
            <rect x="4" y="20" width="4" height="4" fill="#2C3E50" />
            <rect x="8" y="20" width="4" height="4" fill="#2C3E50" />
            <rect x="12" y="20" width="4" height="4" fill="#2C3E50" />
            <rect x="16" y="20" width="4" height="4" fill="#2C3E50" />
            <rect x="20" y="20" width="4" height="4" fill="#2C3E50" />
            <rect x="24" y="20" width="4" height="4" fill="#2C3E50" />
            <rect x="8" y="24" width="4" height="4" fill="#2C3E50" />
            <rect x="12" y="24" width="4" height="4" fill="#2C3E50" />
            <rect x="16" y="24" width="4" height="4" fill="#2C3E50" />
            <rect x="20" y="24" width="4" height="4" fill="#2C3E50" />
            <rect x="12" y="28" width="4" height="4" fill="#2C3E50" />
            <rect x="16" y="28" width="4" height="4" fill="#2C3E50" />
            <rect x="16" y="32" width="4" height="4" fill="#2C3E50" />
            <rect x="12" y="36" width="4" height="4" fill="#2C3E50" />
            <rect x="16" y="36" width="4" height="4" fill="#2C3E50" />
            <rect x="20" y="36" width="4" height="4" fill="#2C3E50" />
          </svg>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-4">
          <Instagram className="w-5 h-5 text-[#2C3E50] hover:opacity-70 transition-opacity cursor-pointer" />
          <Linkedin className="w-5 h-5 text-[#2C3E50] hover:opacity-70 transition-opacity cursor-pointer" />
        </div>
      </header>

      <div className={`transition-opacity duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>


        {/* Main Content - INDEX Section */}
        {activeSection === "index" && (
          <>
            <main className="relative z-10 px-6">
              <div className="fixed inset-0 z-0 opacity-10">
                <div
                  className="w-full h-full bg-[#EAA221]/60"
                  style={{
                    backgroundImage: 'url(/bg.gif)',
                    backgroundRepeat: 'repeat',
                    backgroundSize: '500px 500px'
                  }}
                />
              </div>
              <HeroTypography />
              <HeroSection />




            </main>
            <Footer />
          </>
        )}

        {/* Work Section */}
        {activeSection === "work" && (
          <>
            <main className="relative z-10 px-6 py-20">
              <div className="text-center mt-8 mb-12 scroll-animate">
                <SplitText
                  text="WORK"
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
                />
              </div>

              <TwoColumnLayout
                imageSrc="/lifesmile.png"
                imageAlt="Full Stack Developer"
                secondaryText="Full Stack Developer"
                primaryText={`EXTENSIVE\nEXPERIENCE IN\nTHE\nECOMMERCE\nWORLD`}
                description=" Developed a full-featured CMS for managing products\n categories, orders, users,\n banners, and dynamic content\n across web and mobile platforms. Frontend: Built with Next.js and Redux for state management, dynamic routing, and seamless UX.

Backend: Node.js/Express with PostgreSQL/MySQL for relational data storage.

Security: JWT authentication and RBAC for admins, vendors, and customers.

Optimization: Integrated Redis caching to boost performance and reduce database load.

Best practices: Emphasized clean code structure, secure configuration, and efficient deployment."
                imagePosition="right"
                accentColor="#E67E22"
              />

              <TwoColumnLayout
                imageSrc="/republic.png"
                imageAlt="Full Stack Developer"
                secondaryText="Full Stack Developer"
                primaryText={`EXTENSIVE\nEXPERIENCE IN\nTHE\nDIGITAL\nWORLD`}
                description="Full Stack Developer
Republic TV, Led end-to-end React web app development for Republic World, focusing on scalability, responsive design, API integration, and cross-team collaboration to optimize performance and meet business goals.

Built feature-rich React Native mobile app on Play Store with third-party APIs, push notifications, deep linking, real-time updates, secure navigation, and SaaS best practices for enhanced user engagement."
                imagePosition="left"
                accentColor="#E67E22"
              />

              {/* <div className="w-full px-6 py-12">
      <ImageStackLayout
        leftImageSrc="/republicApp.png"
        leftImageAlt="Full Stack Developer Portrait"
        rightImageSrc="/rbussinessApp.png"
        rightImageAlt="Full Stack Developer Portrait"
        leftImageLabel="Full Stack Developer"
        rightImageLabel="Portfolio"
        className="max-w-7xl mx-auto"
      />
    </div> */}


              {/* <TwoColumnLayout
        imageSrc="/eros.png"
        imageAlt="Development Skills"
        secondaryText="Full Stack Developer"
        primaryText={`BUILDING\nTHE FUTURE\nOF THE\nWEB`}
        description="Creating robust, scalable web applications using cutting-edge technologies and best practices to deliver exceptional user experiences."
        imagePosition="center"
        accentColor="#8B5CF6"
        className="my-20"
      /> */}
              <div className="mt-10">
                {/* <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Center Image Layout</h2> */}
                <ImageStackLayout
                  leftImageSrc="/republicApp.png"
                  leftImageAlt="Full Stack Developer Portrait"
                  rightImageSrc="/republicApp.png"
                  // rightImageAlt="Full Stack Developer Portrait"
                  // leftImageLabel="Full Stack Developer"
                  primaryText={"Mobile App Development"}
                  rightImageLabel="Portfolio"
                  imagePosition="center"
                  className="max-w-7xl mx-auto" rightImageAlt={""}
                  description="Collaborated with cross-functional teams to integrate APIs, optimize workflows, and achieve business objectives.

Designed and built a feature-rich React Native mobile app on the Play Store, incorporating third-party APIs, push notifications, deep linking, and real-time updates.

Enhanced user engagement with secure, high-performance features, streamlined navigation, and SaaS best practices for mobile UX." />
              </div>

              <TwoColumnLayout
                imageSrc="/eros.png"
                imageAlt="Full Stack Developer"
                // secondaryText="Full Stack Developer"
                primaryText={`EXTENSIVE\nEXPERIENCE IN\nTHE\nOTT\nWORLD`}
                description="Contributed to the development of Mzaalo, a live OTT streaming platform, built using React for the web
interface.
• Collaborated with backend teams to integrate APIs, ensuring real-time data streaming and efficient content
delivery."
                imagePosition="left"
                accentColor="#E67E22"
              />
            </main>
            <Footer />
          </>
        )}

        {/* About Section */}
        {activeSection === "about" && (
          <>
            <AboutSection />
            <Footer />
          </>
        )}

        {/* Contact Section */}
        {activeSection === "contact" && (
          <>
            <ContactSection />
            <Footer />
          </>
        )}
      </div>
    </div>
  )
}


//  <div className="bg-[#2C3E50] px-6 py-16 mb-32 scroll-animate">
//  <div className="max-w-7xl mx-auto">
//    <div className="text-center mb-16 scroll-animate">
//      <div className="text-[8rem] font-black text-[#E67E22] leading-none tracking-tight">CLI</div>
//      <div className="text-[8rem] font-black text-[#E67E22] leading-none tracking-tight -mt-8">ENTS</div>

//      <div className="my-16">
//        <div className="text-[#E67E22] text-lg mb-4 max-w-md mx-auto border border-[#E67E22] rounded-full py-4 px-8">
//          "Thank you to all my clients for their trust and collaboration."
//        </div>
//      </div>
//    </div>

//    <div className="grid grid-cols-3 gap-8 text-center mb-16 scroll-animate">
//      <div>
//        <div className="text-[#E67E22] text-lg font-medium mb-4">Support and partnership</div>
//      </div>
//      <div>
//        <p className="text-[#E67E22] text-sm leading-relaxed">
//          Over the years, I've had the opportunity to collaborate with a diverse range of clients, each
//          bringing unique challenges and exciting projects.
//        </p>
//      </div>
//      <div>
//        <p className="text-[#E67E22] text-sm leading-relaxed">
//          Below is a selection of some of the clients I've had the privilege to work with, helping them
//          achieve their digital goals through tailored solutions and creative innovation.
//        </p>
//        <div className="text-[#E67E22] text-2xl mt-4 cursor-pointer">×</div>
//      </div>
//    </div>

//    <div className="relative h-64 scroll-animate">
//      <div className="absolute top-0 left-0 text-[#E67E22] text-2xl font-bold">LOVELLA TELESFORD</div>
//      <div className="absolute top-8 left-64 text-[#E67E22] text-sm">Laura Heijgen, Young Marco</div>
//      <div className="absolute top-16 left-32 text-[#E67E22] text-sm">Forever Records, Nimmahacks</div>
//      <div className="absolute top-24 left-0 text-[#E67E22] text-sm">VMH Ontwikkeling</div>
//      <div className="absolute top-32 left-48 text-[#E67E22] text-sm">JOON Music, New Wave</div>
//      <div className="absolute top-40 left-16 text-[#E67E22] text-sm">Tugendhaft, Ownit</div>
//      <div className="absolute top-48 left-80 text-[#E67E22] text-sm">Pepflow B.V., Schagen + Helder</div>

//      <div className="absolute top-0 right-0 text-[#E67E22] text-2xl font-bold">TURFY GANG</div>
//      <div className="absolute top-8 right-64 text-[#E67E22] text-sm">Frontier BV, Three Ace</div>
//      <div className="absolute top-16 right-32 text-[#E67E22] text-sm">
//        Huys van Eeghen, Jesse Jewelry
//      </div>
//      <div className="absolute top-24 right-0 text-[#E67E22] text-sm">Octopus Agents</div>
//      <div className="absolute top-32 right-48 text-[#E67E22] text-sm">Logistieke Roadshow</div>
//      <div className="absolute top-48 right-16 text-[#E67E22] text-sm">Nickms</div>
//      <div className="absolute top-56 right-80 text-[#E67E22] text-sm">CBW Woonweken</div>

//      <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[#E67E22] text-3xl font-bold">
//        BOOMBOOM CLUB
//      </div>
//      <div className="absolute top-32 left-1/2 -translate-x-1/2 text-[#E67E22] text-2xl font-bold">
//        NAMAM
//      </div>
//      <div className="absolute top-44 left-1/2 -translate-x-1/2 text-[#E67E22] text-lg">
//        Aya Nijmegen, Bruxelles House
//      </div>
//      <div className="absolute top-52 left-1/2 -translate-x-1/2 text-[#E67E22] text-lg">
//        Willemsparkweg 12, ETEL DC, Grobi
//      </div>
//      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[#E67E22] text-3xl font-bold">
//        EETCAFE VAN HOUTEN
//      </div>

//      <div className="absolute bottom-16 right-1/4 text-[#E67E22] text-2xl font-bold">BVAO</div>
//      <div className="absolute bottom-8 right-1/3 text-[#E67E22] text-2xl font-bold">FITTERGY GROUP</div>
//    </div>
//  </div>
// </div>