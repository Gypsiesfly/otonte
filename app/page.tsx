"use client"

import type React from "react"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Folder, Twitter } from "lucide-react"
import Image from "next/image"
import SoundTogglePopup from "@/components/SoundTogglePopup"

import { projects } from "@/lib/projects"

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("tech")
  const [stripeColor, setStripeColor] = useState("#3B82F6")
  const [buttonsVisible, setButtonsVisible] = useState(false)
  const buttonsRef = useRef<HTMLDivElement>(null)

  const [hoveredFolder, setHoveredFolder] = useState<string | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [folderIconColor, setFolderIconColor] = useState("#000000")
  const [overlayVisible, setOverlayVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [animatedTexts, setAnimatedTexts] = useState<Set<number>>(new Set())
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const getGridClass = (index: number) => {
    // Pattern: Tall, Normal, Normal, Normal, Normal, Wide, Normal...
    const pattern = [
      "md:col-span-1 md:row-span-2 h-[600px]", // 0: Tall
      "md:col-span-1 md:row-span-1 h-[290px]", // 1
      "md:col-span-1 md:row-span-1 h-[290px]", // 2
      "md:col-span-1 md:row-span-1 h-[290px]", // 3
      "md:col-span-1 md:row-span-1 h-[290px]", // 4
      "md:col-span-2 md:row-span-1 h-[300px]", // 5: Wide
      "md:col-span-1 md:row-span-1 h-[300px]", // 6
      "md:col-span-1 md:row-span-1 h-[300px]", // 7
      "md:col-span-1 md:row-span-1 h-[300px]", // 8
      "md:col-span-1 md:row-span-1 h-[300px]", // 9
      "md:col-span-1 md:row-span-1 h-[300px]", // 10
      "md:col-span-1 md:row-span-1 h-[300px]", // 11
      "md:col-span-2 md:row-span-1 h-[300px]", // 12: Wide
    ]
    return pattern[index % pattern.length]
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercentage = Math.min(scrollPosition / maxScroll, 1)

      let r, g, b

      if (scrollPercentage < 0.5) {
        const localProgress = scrollPercentage * 2
        r = Math.round(59 + (246 - 59) * localProgress)
        g = Math.round(130 + (59 - 130) * localProgress)
        b = Math.round(246 + (246 - 246) * localProgress)
      } else {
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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setButtonsVisible(true)
          }
        })
      },
      { threshold: 0.3 },
    )

    if (buttonsRef.current) {
      observer.observe(buttonsRef.current)
    }

    return () => {
      if (buttonsRef.current) {
        observer.unobserve(buttonsRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!hoveredFolder) return

    const imageInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % 3) // Cycle through 3 placeholder images
    }, 1000) // Change image every 1 second

    return () => clearInterval(imageInterval)
  }, [hoveredFolder])

  useEffect(() => {
    if (hoveredFolder) {
      // Small delay before showing overlay for smooth entrance
      const timer = setTimeout(() => setOverlayVisible(true), 10)
      return () => clearTimeout(timer)
    } else {
      setOverlayVisible(false)
    }
  }, [hoveredFolder])

  useEffect(() => {
    if (!hoveredFolder) {
      setFolderIconColor("#000000")
      return
    }

    let progress = 0
    const colorInterval = setInterval(() => {
      progress = (progress + 0.02) % 1 // Cycle from 0 to 1

      let r, g, b

      if (progress < 0.33) {
        // Blue to Red
        const localProgress = progress / 0.33
        r = Math.round(59 + (246 - 59) * localProgress)
        g = Math.round(130 + (59 - 130) * localProgress)
        b = Math.round(246 + (246 - 246) * localProgress)
      } else if (progress < 0.66) {
        // Red to Yellow
        const localProgress = (progress - 0.33) / 0.33
        r = Math.round(246 + (255 - 246) * localProgress)
        g = Math.round(59 + (192 - 59) * localProgress)
        b = Math.round(59 + (58 - 59) * localProgress)
      } else {
        // Yellow to Blue
        const localProgress = (progress - 0.66) / 0.34
        r = Math.round(255 + (59 - 255) * localProgress)
        g = Math.round(192 + (130 - 192) * localProgress)
        b = Math.round(58 + (246 - 58) * localProgress)
      }

      setFolderIconColor(`rgb(${r}, ${g}, ${b})`)
    }, 50) // Update color every 50ms for smooth transition

    return () => clearInterval(colorInterval)
  }, [hoveredFolder])

  const tabs = [
    { id: "tech", number: "1", label: "tech", href: "/", color: "bg-white text-black" },
    { id: "music", number: "2", label: "music", href: "/music", color: "bg-[#3B82F6] text-white" },
    { id: "film", number: "3", label: "film", href: "/film", color: "bg-[#FFC03A] text-black" },
  ]

  const stackLogos = [
    { name: "Figma", src: "/images/figma-color-icon.svg" },
    { name: "v0", src: "/images/v0-logo.svg" },
    { name: "Webflow", src: "/images/webflow-full-logo.svg" },
    { name: "Bubble", src: "/images/bubble-icon.svg" },
    { name: "WordPress", src: "/images/wordpress-icon.svg" },
    { name: "Elementor", src: "/images/elementor-icon.svg" },
  ]

  const portfolioItems = projects.map((project, index) => ({
    id: project.id,
    name: project.name,
    category: project.category,
    image: project.coverImage,
    className: getGridClass(index),
    href: `/portfolio/${project.slug}`,
  }))

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  useEffect(() => {
    // Initialize audio
    if (!audioRef.current) {
      audioRef.current = new Audio('/scribble_short-104286.mp3')
      audioRef.current.volume = 0.5
    }

    // Observer for handwriting elements
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement
            const elementId = element.getAttribute('data-text-id')
            
            if (elementId && !animatedTexts.has(parseInt(elementId))) {
              // Add CSS animation class for color reveal
              element.classList.add('scribble-animate')
              
              // Play sound if enabled
              if (soundEnabled && audioRef.current) {
                audioRef.current.currentTime = 0
                audioRef.current.play().catch((error) => {
                  console.log('Audio play failed:', error)
                })
              }
              
              setAnimatedTexts(prev => new Set(prev).add(parseInt(elementId)))
            }
          }
        })
      },
      { threshold: 0.3 }
    )

    // Observe all handwriting elements
    const handwritingElements = document.querySelectorAll('.handwriting')
    handwritingElements.forEach((el) => observer.observe(el))

    return () => {
      handwritingElements.forEach((el) => observer.unobserve(el))
    }
  }, [soundEnabled, animatedTexts])

  return (
    <div className="min-h-screen bg-white">
      <SoundTogglePopup onToggle={setSoundEnabled} />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-8">
        <div className="flex gap-1 md:gap-2 items-end relative ml-4 md:ml-12 overflow-x-auto">
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className={`px-3 md:px-6 py-2 md:py-3 font-mono text-xs md:text-sm border border-black rounded-tl-xl rounded-tr-xl ${
                tab.color
              } relative ${activeTab === tab.id ? "z-30 border-b-0" : "z-10"} whitespace-nowrap`}
            >
              <span className="font-bold">{tab.number}</span>
              <span className="ml-2 md:ml-4">{tab.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <section className="relative">
        <div className="max-w-7xl mx-auto pl-4 md:pl-8 pr-4 md:pr-8 lg:pr-0 relative z-20">
          <div className="border border-black p-6 md:p-12 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-2 items-center md:items-center lg:items-center -mt-[1px] border-r lg:border-r-0">
            <div className="flex items-center justify-center md:justify-center lg:justify-start">
              <pre className="font-mono text-[5px] leading-tight overflow-hidden text-black dark:text-white w-full max-w-xs md:max-w-md h-auto">
{`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%%%%%%%%%%@@@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%@@@@@@@@@@@@@@@@@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%##*******###%%@@@@@@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%#####**+++++++**###%%@@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%######**+=======++***###%@@@@%%%%%%%%%%%@%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%######**++=-----===++***###%@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%#######***+=----====++****###%@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%########**+========+++*****##%@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%#####*****+==----==++*****###%%@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%####****+++=------==++****###%%@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%@@%%%%%#**+++++=+*##*******####%@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%###**#%%@@@@@%#######%@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%@@@@@%####%%@@%%#***######%@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%#*++##%%@@%%##%%%%%##%@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%#*==+++*%%%%%%%@%%###%@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%###%#*+==+++=+*##%%#****##%%#%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%###########*+==+++========++**##%%@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%###**###%%#*=-=++++===-==++***##%%#%#%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%###########*+====+++===+++***##%##*##%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%#####%@@@%%#%%#**==++****###%%****%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@%@@@@@@@@@%%%##%@@@@@@@@@@%+==+**####%%%#**#%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%@@@@@@@%%%%%%@@%%####*+++++*###%%%%%@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%@@@@@@@@@@@@%%%##**++**#######%%%%%@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%@@@@@@@@@@@@@@@@%%%%%%#%%###%%%%%@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%@@@@@@@@@@@%%#%%#***#######%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%######%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%%%%%%%%###%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%######%%%%@@%%%%#%########%%%%%%%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@%%%%@@@@@@@@@@@@@@@@@@@@@@%%%%%%###%%@@@@%%%%%#######***######%%%%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%@@@@@@%%%%%%########****###**##%%%%%%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%########*##*****#*#####%%%%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%@%############***###***#####%%%%%%%@
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%%##############*##%#***####*##%%%%@
@@@@@@@@@@@@@@%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%@%%#######%%##%#***#%%****##*****#%%@
@@@@@@@%%%%%%%%%%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%#####%%%%####%##*##%%***#*********#@
@@@@%%%%%%%%%%%%%%%%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%%%%%############%%##**#%%#***********##@
@%%%%%%%%%%%%%%%%%%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%##############%#**#%%#**********##*@
@%%%%%%%%%%%%%%%%%%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%###############%####%%###*******####@
@@%%%%%#%%%%%%%%%%%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%@@%##############%%####%%#********####*@
@@%%%%%%%%%%%%%%%%%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%##%%###############%%####%%#*******#####*@
%@@%%%%%%%%%%%%%%%%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%####%%##############%%%####%%#*****#######*@
%%@%%%%%%%%%%%%%%%%%%@@@@@@@@@@@@@@@@@@@@@@%%%%%%%%%%%%%###%%%##############%@####%%#############*@
%%@@%%%%%%#%%%%%%%%%@@@@@@@@@@@@@@@@@%%@@@@@@@%%%###%%%%%%%%%@%###############%@####%%##*####%%###**@
%%%@@%%@%%%%%%%%%%%%@@@@@@@@@@@@@@@%%%%%@@@@@%%@####%%%%%%%%@@%###############%@%##%%%#######%#####*@
%%%%@%%%@%#%%%%%%%%%@@@@@@@@@@@@@@%%%%%%%@@@@%%%%%*%%%%%%%%%@@%#############%%%@%##%%%##%%%#%%%%####@
%%%%@@@%@@%%%%%%%%%%@@@@@@@@@@@@@@%%%%%%%@@@@@%%%@#%%%%%%%%@@@%##############%%@%##%%%%%@@%%%%%#%###@
@%%%%@@@%@@%%%%%%%%%%%@@@@@@@@@@@@%%%%%%%%@@@@%%%@*%%%%%%%%@@@%############%#%%@%##%%%%@@@%%%%%%####@
@@%%%%@@@@@@%%%%%%%%%%@@@@@@@@@@@@%%%%%%%#+%@%%%%+-#%%%%%%@@@@%#########%#%%%%@@%#%%%%@@@@%@%%%%%%%%@
%@@@%%%%@@@@%%%%%%%%%%%@@@@@@@@@@@%%%%%%##+-*%@@@%%%%%%%%@@@@%%##########%%%%%@%%%%%%%@@@@@@@%%%%%%#@
%%%@@@@%%@@@%%%%%%%%%%%@@@@@@@@@@@%%%%%%%%#=--=*%%@@@@@@@%+=*%%#######%%%%%%%%@%%%%%%%@@@@@@@@@@@%%@@
%@%%@@@@@@@@@%%%%%%%%%%%@@@@@@@@@@%%%%%%%##+=--:::-====-:::-#%%#########%%%%%@@%%%%%%%@@@@@@@@@%%%%%@
@%@@%%%%@@@@@%%%%%%%%%%@@@@@@@@@@@@%%%%%%###*=----:--::::--+%%%%%#######@@@%%@@%%%%%%@@@@@@@@%%@@@@%@
@@@%@@@%%@@@@%%%%%%%%%%%@@@@@@@@@@@@%%%%%###*+=++==----==++#%%%%#%###%%%@@@@@@@%%%%%%@@@@@@@@@@@@%%@@
%%@@@%@@@@@@@@%%%%%%%%%%@@@@@@@@@@@@@%%%#%###**===---====+*%@%%%####%%#@@@@@@@@%%%%%%@@@@@@@@@%%%@%%@
@%%%%%%@@@@@@@@@@@%%%%%%%@@@@@@@@@@@@@#%%%#%#+**++======++#%@%%%####%%%@@@@@@@@%%%%%%@@@@@@@@@@@@@@@@
@@@@@@@@@@@@@@@@@%%%%%%%%@@@@@@@@@@@@@%###%%#*=+**+=====+*#%%%%%####%%%@@@@@@@@@%%%%%@@@@@@@@@@@@%%@@
%%%%@@@@@@@@@@@@%%%%%%%%%%@@@@@@@@@@@@@%##%#%#==++++===++*#%@%%%%%%%%%@@@@@@@@@@%%%%@@@@@@@@@@@@@@%%@
@%%%%%%%%@@@@@@@%%%%%%%%%%%@@%@@@@@@@@@@%###%#+-=++++=++**#@@%%%#%%%%%%%@@@@@@@%%%%%@@@@@@@@@@%%%%%#@
%@@%#%%%%%%@@@@@@%%%%%%%%%@@@@@@@@@@@@@@@%##%%*--=++++++**%@@%%%#%%%%%%%%%@@@@@@%%%%@@@@@@%%%%%%%#%%@`}
              </pre>
            </div>

            <div className="space-y-4 md:space-y-6 text-center md:text-center lg:text-left">
              <h1 className="font-serif text-3xl md:text-5xl lg:text-[81px] leading-tight text-balance">
                Hi, I'm Otonte, and i'm passionate about creation.
              </h1>
              <p className="text-[#3b82f6] text-lg md:text-xl handwriting" data-text-id="0">
                I am a Product designer with five years of design experience , wordpress and web development
              </p>
              <div className="flex justify-center md:justify-center lg:justify-start">
                <Link
                  href="/Otonte_Briggs_CV_Updated.pdf"
                  download="Otonte_Briggs_CV.pdf"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "border border-black hover:bg-black hover:text-white bg-transparent rounded-none",
                  )}
                >
                  View my resume
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-3 transition-colors duration-300 ease-out"
          style={{ backgroundColor: stripeColor }}
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-16">
        <h2 className="font-serif text-3xl md:text-5xl text-center mb-3 md:mb-4">My stack</h2>
        <p className="text-[#3b82f6] text-lg md:text-xl text-center handwriting mb-8 md:mb-12" data-text-id="1">
          These are languages or applications i am very familiar with
        </p>

        <div className="flex justify-center items-center gap-6 md:gap-12 flex-wrap mb-8 md:mb-12">
          {stackLogos.map((logo) => (
            <div key={logo.name} className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
              <Image
                src={logo.src || "/placeholder.svg"}
                alt={logo.name}
                width={80}
                height={80}
                className="w-full h-full object-contain opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>

        <div ref={buttonsRef} className="flex justify-center gap-3 md:gap-4 flex-wrap" style={{ marginTop: '4em' }}>
          <button
            className="px-4 md:px-6 py-2 md:py-3 bg-[#f63b3b] text-white rounded-full flex items-center gap-2 hover:opacity-90 text-sm md:text-base"
          >
            <Image
              src="/images/web-design-icon.svg"
              alt="Web Design"
              width={24}
              height={24}
              className="w-5 h-5 md:w-6 md:h-6"
            />
            <span>Web Design</span>
          </button>
          <button
            className="px-4 md:px-6 py-2 md:py-3 bg-[#3b82f6] text-white rounded-full flex items-center gap-2 hover:opacity-90 text-sm md:text-base"
          >
            <Image
              src="/images/uiux-design-icon.svg"
              alt="UI/UX Design"
              width={24}
              height={24}
              className="w-5 h-5 md:w-6 md:h-6"
            />
            <span>UI/UX Design</span>
          </button>
          <button
            className="px-4 md:px-6 py-2 md:py-3 bg-[#ffc03a] text-white rounded-full flex items-center gap-2 hover:opacity-90 text-sm md:text-base"
          >
            <Image
              src="/images/brand-design-icon.svg"
              alt="Brand Design"
              width={24}
              height={24}
              className="w-5 h-5 md:w-6 md:h-6"
            />
            <span>Brand Design</span>
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-16">
        <h2 className="font-serif text-3xl md:text-5xl text-center mb-3 md:mb-4">My portfolio</h2>
        <p className="text-[#3b82f6] text-lg md:text-xl text-center handwriting mb-8 md:mb-12" data-text-id="2">
          Some jobs finished by me
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[auto]">
          {portfolioItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "group relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg",
                item.className
              )}
            >
              <div className="relative w-full h-full bg-neutral-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                  <h3 className="font-serif text-2xl md:text-3xl mb-2">{item.name}</h3>
                  {item.category && (
                     <span className="font-mono text-sm md:text-base bg-black/50 px-3 py-1 rounded-full">
                       {item.category}
                     </span>
                   )}
                </div>
                {item.name === "EshcolCity" && (
                  <div className="absolute bottom-4 left-4 text-white z-20">
                    <h3 className="font-serif text-2xl">{item.name}</h3>
                    <p className="text-sm bg-blue-600 inline-block px-2 py-0.5 rounded-sm mt-1">The best realtor app out there</p>
                  </div>
                )}
                {item.name === "Black Co-op" && item.className.includes("col-span-1 md:row-span-2") && (
                  <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-yellow-500" />
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm font-mono">
              © {new Date().getFullYear()} @otontebriggs
            </p>
            <p className="text-sm font-serif italic text-gray-600">
              "Ride for ruin" - Théoden King
            </p>
          </div>
        </div>
      </footer>

      {/* Fixed Sound Toggle Button */}
      <button
        onClick={() => setSoundEnabled(!soundEnabled)}
        className="fixed bottom-6 right-6 w-12 h-12 bg-white border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors z-50"
        aria-label="Toggle sound"
      >
        {soundEnabled ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
          </svg>
        )}
      </button>
    </div>
  )
}
