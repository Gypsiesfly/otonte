"use client"

import { use } from "react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, Maximize2, X } from "lucide-react"
import { projects } from "@/lib/projects"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger, DialogClose, DialogTitle } from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white px-4 py-8 md:px-8 md:py-12">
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

        {/* Project Description - Handwriting/Biro Font */}
        <p className="text-[#3b82f6] text-base md:text-lg font-handwriting leading-relaxed mb-12 max-w-2xl">
          {project.description}
        </p>

        {/* Full Images - One After Another */}
        <div className="space-y-0">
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
    </div>
  )
}
