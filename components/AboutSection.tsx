"use client"

import { useRef, useEffect, useState } from "react"
import { motion } from "framer-motion"
import ImageTextOverlay from "./ImageTextOverlay"
import TwoColumnLayout from "./TwoColumnLayout"

const AboutSection = () => {
  const [isAboutLoaded, setIsAboutLoaded] = useState(false)
  const aboutRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAboutLoaded(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative w-full min-h-screen bg-[#F8F6F3] overflow-hidden">
      {/* Background Pattern - Full Page */}
      <div className="fixed inset-0 z-0 opacity-20">
        <div
          className="w-full h-full bg-[#EAA221]/60"
          style={{
            backgroundImage: 'url(/bg.gif)',
            backgroundRepeat: 'repeat',
            backgroundSize: '500px 500px'
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header Section */}
        <div className="px-6 py-8">
          <div className="text-center mb-8 scroll-animate">
            <h2 className="text-[8rem] font-black text-[#2C3E50] leading-none tracking-tight">ABOUT</h2>
            <div className="relative text-[8rem] font-black text-[#2C3E50] leading-none tracking-tight -mt-8">
              <div className="flex items-center justify-center">
                <span
                  className={`inline-block transition-transform duration-1000 ${isAboutLoaded ? "translate-x-[-100px]" : ""}`}
                >
                  ABDUS
                </span>
                <span
                  className={`inline-block mx-4 text-[#E67E22] text-4xl font-script transition-opacity duration-1000 delay-500 ${isAboutLoaded ? "opacity-100" : "opacity-0"}`}
                >
                  Full Stack Developer
                </span>
                <span
                  className={`inline-block transition-transform duration-1000 ${isAboutLoaded ? "translate-x-[100px]" : ""}`}
                >
                  SABOOR
                </span>
              </div>
            </div>
          </div>


        </div>

        {/* Main Banner Section with Image and Text Overlays */}
        <div className="relative w-full min-h-[800px] mb-16 scroll-animate">
          {/* Large Banner Image */}
          <div className="relative w-full h-[1000px] overflow-hidden rounded-lg">
            <img
              src="/IMG_0074.jpg"
              alt="Full Stack Developer Banner"
              className="w-full h-full object-contain"
            />

            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/20">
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
            </div>
          </div>

          {/* "Full Stack Developer" Text Overlay - Top Center */}
          {/* <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-30">
            <div className="text-[#E67E22] text-6xl md:text-7xl font-script text-center">
              Full Stack Developer
            </div>
          </div> */}

          {/* Left Side Text - "M./" and Description */}
          <div className="absolute left-8 top-1/3 z-30 max-w-sm">
            <div className="text-[#2C3E50] text-lg font-medium mb-3 px-4 py-2 rounded-lg backdrop-blur-sm">
              M./
            </div>
            <div className="px-4 py-3 rounded-lg backdrop-blur-sm">
              <p className="text-[#2C3E50] text-sm leading-relaxed">
                Expertise in interactive animations and detailed design enables the creation of websites that
                stand out and leave a lasting impact.
              </p>
            </div>
          </div>

          {/* Right Side Description Text */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-30 max-w-sm">
            <div className="px-4 py-3 rounded-lg backdrop-blur-sm">
              <p className="text-[#2C3E50] text-sm leading-relaxed">
                Experienced Full Stack Developer seeking to leverage 4 years of expertise in React.js, Next.js, and Express.js to
                build scalable applications and drive technical innovation in a collaborative team environment.
              </p>
            </div>
          </div>

          {/* Large Typography Text - Bottom Left Overlay */}
          <div className="absolute top-150 bottom-2 left-8 z-30 max-w-2xl">
            <div className="text-[#2C3E50] text-4xl md:text-5xl lg:text-6xl font-black leading-none">
              SINCE 2022 I'VE
              <br />
              BEEN WORKING
              <br />
              ON BUILDING
              <br />
              DIGITAL
              <br />
              STORIES, WITH
              <br />
              A STRONG
              <br />
              FOCUS ON
              <br />
              PRODUCT
              <br />
              DEVELOPMENT.
            </div>
          </div>

          {/* Additional Description - Bottom Right */}
          {/* <div className="absolute bottom-8 right-8 z-30 max-w-sm">
            <div className="px-4 py-3 rounded-lg backdrop-blur-sm">
              <p className="text-[#2C3E50] text-sm leading-relaxed mb-3">
                By delivering unique and impressive websites, clients can confidently showcase their brand and
                communicate in the digital space. Every vision deserves to shine online, and that's the goal.
              </p>
              <p className="text-[#2C3E50] text-sm leading-relaxed">
                Over the years, I've developed expertise in interactive animations and design, creating websites
                that stand out and leave a lasting impression.
              </p>
            </div>
          </div> */}
        </div>
      </div>

      {/* Awards Section - Positioned below the banner */}
      {/* <div className="px-6 py-16 scroll-animate">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between scroll-animate">
            <div className="awards-text text-[#2C3E50]">A WWWARDS</div>
            <div className="text-right">
              <div className="awards-text text-[#2C3E50]">W</div>
            </div>
          </div>
          <div className="mt-8 max-w-md scroll-animate">
            <p className="text-[#2C3E50] text-sm leading-relaxed">
              Proudly serving as an <span className="italic">Awwwards jury member</span>, I evaluate the finest
              websites globally. With a keen eye for micro animations and transitions, I find immense joy in
              recognizing excellence in design.
            </p>
          </div>
        </div>
      </div> */}


      {/* Image and Text Overlay Component */}
      {/* <div className="bg-black h-300px w-full"></div> */}

      {/* Services Section */}
      <div className="px-6 py-16 services-section scroll-animate mt-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between mb-8 scroll-animate">
            <div className="text-[#2C3E50] text-sm font-medium">Services</div>
            <div className="text-[#2C3E50] text-sm font-medium">Info</div>
            <div className="text-[#2C3E50] text-2xl cursor-pointer">×</div>
          </div>

          {/* Service Items */}
          <div className="space-y-0">
            <div className="service-item py-8 flex items-start scroll-animate">
              <div className="service-number text-[#2C3E50] text-sm mr-8 min-w-[3rem]">01</div>
              <div className="text-[#2C3E50] text-4xl font-bold mr-16 min-w-[20rem]">Design</div>
              <div className="text-[#2C3E50] text-sm leading-relaxed max-w-2xl">
                Delivering strong, user-friendly designs exclusively paired with development. This ensures your
                website is both beautiful and functional, perfectly reflecting your brand.
              </div>
            </div>

            <div className="service-item py-8 flex items-start scroll-animate">
              <div className="service-number text-[#2C3E50] text-sm mr-8 min-w-[3rem]">02</div>
              <div className="text-[#2C3E50] text-4xl font-bold mr-16 min-w-[20rem]">Development</div>
              <div className="text-[#2C3E50] text-sm leading-relaxed max-w-2xl">
                I specialize in building dynamic, animated websites that captivate and engage users. With a
                focus on custom development, I bring unique design visions to life without relying on standard
                templates. Each website is crafted to meet specific needs, ensuring a distinctive and impactful
                online presence.
              </div>
            </div>

            <div className="service-item py-8 flex items-start scroll-animate">
              <div className="service-number text-[#2C3E50] text-sm mr-8 min-w-[3rem]">03</div>
              <div className="text-[#2C3E50] text-4xl font-bold mr-16 min-w-[20rem]">Digital advice</div>
              <div className="text-[#2C3E50] text-sm leading-relaxed max-w-2xl">
                Struggling with a digital project? I provide advice to navigate through digital challenges.
                Acting as an intermediary, I ensure smooth and efficient project execution by bridging any gaps
                in digital knowledge.
              </div>
            </div>

            <div className="service-item py-8 flex items-start border-b-0 scroll-animate">
              <div className="service-number text-[#2C3E50] text-sm mr-8 min-w-[3rem]">04</div>
              <div className="text-[#2C3E50] text-4xl font-bold mr-16 min-w-[20rem]">Project management</div>
              <div className="text-[#2C3E50] text-sm leading-relaxed max-w-2xl">
                Projects are efficiently managed with a focus on clear communication and organization. If
                needed, project management can be provided for clients to ensure smooth execution.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Components After Services Section */}

      {/* ImageTextOverlay Component */}
      <div className=" h-300px w-full">
        
        <div className="px-6 py-16 flex justify-start">
          <ImageTextOverlay
            imageSrc="/IMG_0072.jpg"
            imageAlt="Creative Developer Portrait"
            title="High-traffic Application Development"
            description="Successfully architected and deployed scalable applications for high-
traffic environments including Republic World, Republic Business and the Republic TV App, serving millions of
users with 99.9% uptime and exceptional performance."
          />
          <div className="bg-white h-300px w-full">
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
          </div>
          <ImageTextOverlay
            imageSrc="/IMG_0073.jpg"
            imageAlt="Creative Developer Portrait"
            title="OTT Platform Development."
            description="Spearheaded the launch of Mzaalo, a cutting-edge live OTT streaming platform
using React.js, delivering seamless streaming experiences to 100K+ concurrent users with real-time content delivery
and enhanced user engagement."
          />
          <div className="bg-white h-300px w-full"></div>
        </div>
      </div>


      <div className=" h-300px w-full">
        <div className="px-6 py-16 flex justify-start">
          <div className="bg-white h-300px w-full"></div>
          <ImageTextOverlay
            imageSrc="/IMG_0077.jpg"
            imageAlt="Creative Developer Portrait"
            title="Payment Gateway Integration"
            description="Engineered robust and secure payment gateway solutions processing $100K+
monthly transactions with zero security breaches, implementing advanced encryption and fraud detection mecha-
nisms across multiple platforms."
          />
          <div className="bg-white h-300px w-full"></div>

        </div>
      </div>

      <div className=" h-300px w-full">

        <div className="px-6 py-16 flex justify-start">
          <div className="bg-white h-300px w-full"></div>

          <ImageTextOverlay
            imageSrc="/IMG_0075.jpg"
            imageAlt="Creative Developer Portrait"
            title="Performance Optimization."
            description="Achieved remarkable performance improvements through Redis caching imple-
mentation, reducing database load by 60% and optimizing API response times from 800ms to 200ms, resulting in
significantly enhanced user experience."
          />
          <div className="bg-white h-300px w-full"></div>
          <ImageTextOverlay
            imageSrc="/IMG_0076.jpg"
            imageAlt="Creative Developer Portrait"
            title="Cross-platform Development"
            description="Demonstrated exceptional versatility by successfully developing and deploying
applications across web (React.js/Next.js) and mobile platforms (React Native), with Play Store app and App
Store."
          />
          <div className="bg-white h-300px w-full">
            
          </div>
          <div className="bg-white h-300px w-full">
            
            </div>

        </div>
      </div>

    </section>
  )
}

export default AboutSection
