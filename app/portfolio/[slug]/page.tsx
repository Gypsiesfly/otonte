"use client"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { notFound, useRouter } from "next/navigation"
import { ArrowLeft, Maximize2, X, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react"
import { projects } from "@/lib/projects"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger, DialogClose, DialogTitle } from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import DualCursor from "@/components/DualCursor"

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const router = useRouter()
  const project = projects.find((p) => p.slug === slug)
  const [showScrollTop, setShowScrollTop] = useState(false)

  if (!project) {
    notFound()
  }

  // Find current project index and get prev/next projects
  const currentIndex = projects.findIndex((p) => p.slug === slug)
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1]
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0]

  // Show/hide scroll to top button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white px-4 py-8 md:px-8 md:py-12 cursor-none">
      <DualCursor />
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-black hover:text-gray-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-base">Back</span>
          </Link>
        </div>

        {/* Project Name */}
        <h1 className="font-serif text-3xl md:text-5xl mb-6">{project.name}</h1>

        {/* Project Description - Handwriting/Biro Font - Full Width */}
        <p className="text-[#3b82f6] text-base md:text-lg font-handwriting leading-relaxed mb-12 w-full">
          {project.description}
        </p>

        {/* Full Images - One After Another with 70px gap */}
        <div className="space-y-[70px]">
          {project.images.map((image, index) => (
            <div key={index} className="relative group w-full">
              {/* Full Width Image */}
              <div className="relative w-full">
                <Image
                  src={image}
                  alt={`${project.name} - Image ${index + 1}`}
                  width={1920}
                  height={1080}
                  unoptimized
                  className="w-full h-auto"
                  priority={index < 2}
                />
                
                {/* Fullscreen Button Overlay */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg hover:scale-110 bg-white/90 hover:bg-white"
                    >
                      <Maximize2 className="w-5 h-5" />
                      <span className="sr-only">View Fullscreen</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[98vw] w-full h-[98vh] p-0 bg-black border-none" showCloseButton={false}>
                    <VisuallyHidden>
                      <DialogTitle>{project.name} - Image {index + 1}</DialogTitle>
                    </VisuallyHidden>
                    <div className="relative w-full h-full flex items-center justify-center p-4">
                      <Image
                        src={image}
                        alt={`${project.name} full view`}
                        fill
                        unoptimized
                        className="object-contain"
                      />
                      <DialogClose className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors bg-black/50 hover:bg-black/70 p-3 rounded-full z-50">
                        <X className="w-6 h-6" />
                        <span className="sr-only">Close</span>
                      </DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Navigation Buttons - Bottom Right */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {/* Previous Project Button */}
        <div className="relative group">
          <button
            onClick={() => router.push(`/portfolio/${prevProject.slug}`)}
            className="w-12 h-12 bg-white border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
            aria-label={`Previous project: ${prevProject.name}`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-black text-white text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Previous: {prevProject.name}
          </div>
        </div>

        {/* Next Project Button */}
        <div className="relative group">
          <button
            onClick={() => router.push(`/portfolio/${nextProject.slug}`)}
            className="w-12 h-12 bg-white border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
            aria-label={`Next project: ${nextProject.name}`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-black text-white text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Next: {nextProject.name}
          </div>
        </div>

        {/* Scroll to Top Button - Only shows when scrolled down */}
        {showScrollTop && (
          <div className="relative group">
            <button
              onClick={scrollToTop}
              className="w-12 h-12 bg-white border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors animate-in fade-in slide-in-from-bottom-2"
              aria-label="Scroll to top"
            >
              <ChevronUp className="w-6 h-6" />
            </button>
            {/* Tooltip */}
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-black text-white text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              Scroll to top
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
