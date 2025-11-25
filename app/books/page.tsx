"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function BooksPage() {
  const [stripeColor, setStripeColor] = useState("#FFC03A")

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercentage = Math.min(scrollPosition / maxScroll, 1)

      // Interpolate between three colors based on scroll position
      let r, g, b

      if (scrollPercentage < 0.5) {
        // First half: transition from yellow (#FFC03A) to blue (#3B82F6)
        const localProgress = scrollPercentage * 2
        r = Math.round(255 + (59 - 255) * localProgress)
        g = Math.round(192 + (130 - 192) * localProgress)
        b = Math.round(58 + (246 - 58) * localProgress)
      } else {
        // Second half: transition from blue (#3B82F6) to red (#F63B3B)
        const localProgress = (scrollPercentage - 0.5) * 2
        r = Math.round(59 + (246 - 59) * localProgress)
        g = Math.round(130 + (59 - 130) * localProgress)
        b = Math.round(246 + (59 - 246) * localProgress)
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

  const books = [
    {
      id: 1,
      name: "Don't come to school tommorow",
      description: "A gripping tale of unexpected events",
      cover: "/Books/don-t-come-to-school-tomm.jpeg",
      link: "https://selar.co/87auc7",
    },
    {
      id: 2,
      name: "College diary (A breakfast club situation)",
      description: "Stories from college life",
      cover: "/Books/College diary.png",
      link: "https://collegediary.netlify.app",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <div
        className="fixed right-0 top-0 bottom-0 w-3 z-50 transition-colors duration-300 ease-out"
        style={{ backgroundColor: stripeColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8">
        <div className="flex gap-1 sm:gap-2 items-end relative ml-4 sm:ml-8 lg:ml-12 overflow-x-auto">
          {/* Tech tab */}
          <Link
            href={tabs[0].href}
            className="px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 font-mono text-xs sm:text-sm border border-black border-b-0 rounded-tl-lg sm:rounded-tl-xl rounded-tr-lg sm:rounded-tr-xl bg-white text-black relative z-10 whitespace-nowrap"
          >
            <span className="font-bold">{tabs[0].number}</span>
            <span className="ml-2 sm:ml-3 lg:ml-4">{tabs[0].label}</span>
          </Link>

          {/* Music tab */}
          <Link
            href={tabs[1].href}
            className="px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 font-mono text-xs sm:text-sm border border-black border-b-0 rounded-tl-lg sm:rounded-tl-xl rounded-tr-lg sm:rounded-tr-xl bg-[#3b82f6] text-white relative z-10 whitespace-nowrap"
          >
            <span className="font-bold">{tabs[1].number}</span>
            <span className="ml-2 sm:ml-3 lg:ml-4">{tabs[1].label}</span>
          </Link>

          {/* Books tab - active, highest z-index */}
          <Link
            href={tabs[2].href}
            className="px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 font-mono text-xs sm:text-sm border border-black border-b-0 rounded-tl-lg sm:rounded-tl-xl rounded-tr-lg sm:rounded-tr-xl bg-[#ffc03a] text-black relative z-30 whitespace-nowrap"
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
                src="/Books hero.png"
                alt="Books Hero"
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>
          </div>

          {/* Right: Text */}
          <div className="space-y-4 md:space-y-6 text-center lg:text-left">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-[81px] leading-tight text-balance">
              I write books in my free time, its my own form of self expression
            </h2>
            <p className="text-[#ffc03a] text-lg md:text-xl font-handwriting leading-relaxed">
              The books are pretty weird but, i hope y'all like em
            </p>
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="font-serif text-3xl md:text-5xl text-center mb-8 md:mb-12">My Books</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {books.map((book) => (
            <a
              key={book.id}
              href={book.link}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black hover:shadow-2xl transition-all duration-300 group cursor-pointer overflow-hidden"
            >
              <div className="flex flex-col">
                {/* Book Cover Image */}
                <div className="relative w-full aspect-[3/4] bg-gray-100">
                  <Image
                    src={book.cover}
                    alt={book.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                {/* Book Info */}
                <div className="p-6 bg-white group-hover:bg-[#ffc03a] transition-colors duration-300">
                  <h3 className="font-serif text-xl md:text-2xl leading-tight mb-3">
                    {book.name}
                  </h3>
                  
                  <p className="text-gray-600 font-handwriting text-base mb-4">
                    {book.description}
                  </p>
                  
                  <span className="inline-block border-2 border-black px-4 py-2 font-mono text-sm bg-white group-hover:bg-black group-hover:text-white transition-colors duration-300">
                    Read Book →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
