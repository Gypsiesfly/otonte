"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function DualCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [followerPosition, setFollowerPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  // Smooth follow effect for the "Us" cursor
  useEffect(() => {
    const followCursor = () => {
      setFollowerPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.15, // Smooth lag effect
        y: prev.y + (mousePosition.y - prev.y) * 0.15,
      }))
    }

    const animationFrame = requestAnimationFrame(followCursor)
    return () => cancelAnimationFrame(animationFrame)
  }, [mousePosition, followerPosition])

  if (!isVisible) return null

  return (
    <>
      {/* User cursor (main cursor) */}
      <div
        className="fixed pointer-events-none z-[9999] transition-opacity duration-200"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(0, 0)",
        }}
      >
        <Image
          src="/Cursors/User cursor.svg"
          alt="User cursor"
          width={100}
          height={52}
          className="w-[100px] h-[52px]"
          priority
        />
      </div>

      {/* Us cursor (follower cursor) */}
      <div
        className="fixed pointer-events-none z-[9998] transition-opacity duration-200"
        style={{
          left: `${followerPosition.x}px`,
          top: `${followerPosition.y}px`,
          transform: "translate(0, 0)",
        }}
      >
        <Image
          src="/Cursors/Us cursor.svg"
          alt="Us cursor"
          width={100}
          height={52}
          className="w-[100px] h-[52px]"
          priority
        />
      </div>
    </>
  )
}
