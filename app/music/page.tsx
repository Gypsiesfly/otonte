"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import PasswordProtection from "@/components/PasswordProtection"

export default function MusicPage() {
  const [stripeColor, setStripeColor] = useState("#3B82F6")

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercentage = Math.min(scrollPosition / maxScroll, 1)

      // Interpolate between three colors based on scroll position
      let r, g, b

      if (scrollPercentage < 0.5) {
        // First half: transition from blue (#3B82F6) to red (#F63B3B)
        const localProgress = scrollPercentage * 2
        r = Math.round(59 + (246 - 59) * localProgress)
        g = Math.round(130 + (59 - 130) * localProgress)
        b = Math.round(246 + (59 - 246) * localProgress)
      } else {
        // Second half: transition from red (#F63B3B) to yellow (#FFC03A)
        const localProgress = (scrollPercentage - 0.5) * 2
        r = Math.round(246 + (255 - 246) * localProgress)
        g = Math.round(59 + (192 - 59) * localProgress)
        b = Math.round(59 + (58 - 59) * localProgress)
      }

      setStripeColor(`rgb(${r}, ${g}, ${b})`)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const tabs = [
    { id: "tech", number: "1", label: "tech", href: "/", color: "bg-white text-black" },
    { id: "music", number: "2", label: "music", href: "/music", color: "bg-[#3b82f6] text-white" },
    { id: "books", number: "3", label: "books", href: "/books", color: "bg-[#ffc03a] text-black" },
  ]

  const youtubeVideos = [
    "V7tugPh-U0k",
    "lqBkD4Z7xxY",
    "XjfOghDgwKo",
    "eJs7yxYGdWM",
    "tQ7w4WbMOl8",
    "pTh7KZ3MSrQ",
    "uF3anskx5Fo",
    "vK5xy4g_IaY",
    "QPGqquubZc8",
  ]

  return (
    <PasswordProtection correctPassword="YOUSHALLNOTPASS">
      <div className="min-h-screen bg-white">
      <div
        className="fixed right-0 top-0 bottom-0 w-3 z-50 transition-colors duration-300 ease-out"
        style={{ backgroundColor: stripeColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8">
        <div className="flex gap-1 sm:gap-2 items-end relative ml-4 sm:ml-8 lg:ml-12 overflow-x-auto">
          {/* Tech tab - behind music tab */}
          <Link
            href={tabs[0].href}
            className="px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 font-mono text-xs sm:text-sm border border-black border-b-0 rounded-tl-lg sm:rounded-tl-xl rounded-tr-lg sm:rounded-tr-xl bg-white text-black relative z-10 whitespace-nowrap"
          >
            <span className="font-bold">{tabs[0].number}</span>
            <span className="ml-2 sm:ml-3 lg:ml-4">{tabs[0].label}</span>
          </Link>

          {/* Music tab - active, highest z-index */}
          <Link
            href={tabs[1].href}
            className="px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 font-mono text-xs sm:text-sm border border-black border-b-0 rounded-tl-lg sm:rounded-tl-xl rounded-tr-lg sm:rounded-tr-xl bg-[#3b82f6] text-white relative z-30 whitespace-nowrap"
          >
            <span className="font-bold">{tabs[1].number}</span>
            <span className="ml-2 sm:ml-3 lg:ml-4">{tabs[1].label}</span>
          </Link>

          {/* Film tab - behind music tab */}
          <Link
            href={tabs[2].href}
            className="px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 font-mono text-xs sm:text-sm border border-black border-b-0 rounded-tl-lg sm:rounded-tl-xl rounded-tr-lg sm:rounded-tr-xl bg-[#ffc03a] text-black relative z-10 whitespace-nowrap"
          >
            <span className="font-bold">{tabs[2].number}</span>
            <span className="ml-2 sm:ml-3 lg:ml-4">{tabs[2].label}</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="border border-black p-6 sm:p-8 lg:p-12 -mt-[1px] grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <Image
                src="/SITE ICON.jpg"
                alt="Music Icon"
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>
          </div>

          {/* Right: Text and Button */}
          <div className="space-y-4 md:space-y-6 text-center lg:text-left">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-[81px] leading-tight text-balance">
              I make music for fun in my spare time
            </h2>
            <p className="text-[#3b82f6] text-lg md:text-xl font-handwriting leading-relaxed">
              Pretty unhinged stuff but i hope you like it
            </p>
            <div className="flex justify-center lg:justify-start">
              <a
                href="https://www.youtube.com/@OtonteBriggs"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "border border-black hover:bg-black hover:text-white bg-transparent rounded-none"
                )}
              >
                Listen to my music
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Videos Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="font-serif text-3xl md:text-5xl text-center mb-8 md:mb-12">Music videos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {youtubeVideos.map((videoId, index) => (
            <div key={index} className="aspect-video w-full">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={`YouTube video ${index + 1}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg shadow-lg"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
    </PasswordProtection>
  )
}
