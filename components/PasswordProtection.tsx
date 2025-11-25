"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface PasswordProtectionProps {
  children: React.ReactNode
  correctPassword: string
}

export default function PasswordProtection({ children, correctPassword }: PasswordProtectionProps) {
  const [password, setPassword] = useState("")
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [error, setError] = useState(false)
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false)
  const [hasWrongAttempt, setHasWrongAttempt] = useState(false)

  // Check if already unlocked in session
  useEffect(() => {
    const unlocked = sessionStorage.getItem("musicPageUnlocked")
    if (unlocked === "true") {
      setIsUnlocked(true)
    }
  }, [])

  // Detect DevTools and prevent bypass
  useEffect(() => {
    const detectDevTools = () => {
      const threshold = 160
      const widthThreshold = window.outerWidth - window.innerWidth > threshold
      const heightThreshold = window.outerHeight - window.innerHeight > threshold
      
      if (widthThreshold || heightThreshold) {
        setIsDevToolsOpen(true)
        // Force reload if DevTools detected while locked
        if (!isUnlocked) {
          sessionStorage.removeItem("musicPageUnlocked")
          window.location.reload()
        }
      }
    }

    // Check periodically
    const interval = setInterval(detectDevTools, 1000)
    
    // Disable right-click
    const handleContextMenu = (e: MouseEvent) => {
      if (!isUnlocked) {
        e.preventDefault()
      }
    }

    // Disable common DevTools shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isUnlocked) {
        // F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, Ctrl+U
        if (
          e.key === "F12" ||
          (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
          (e.ctrlKey && e.key === "U")
        ) {
          e.preventDefault()
          return false
        }
      }
    }

    document.addEventListener("contextmenu", handleContextMenu)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      clearInterval(interval)
      document.removeEventListener("contextmenu", handleContextMenu)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isUnlocked])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (password === correctPassword) {
      setIsUnlocked(true)
      setError(false)
      sessionStorage.setItem("musicPageUnlocked", "true")
    } else {
      setError(true)
      setHasWrongAttempt(true)
      setPassword("")
      setTimeout(() => setError(false), 3000)
    }
  }

  if (isUnlocked) {
    return <>{children}</>
  }

  return (
    <div className="relative min-h-screen">
      {/* Blurred background content */}
      <div className="blur-xl select-none pointer-events-none" aria-hidden="true">
        {children}
      </div>

      {/* Password overlay - positioned absolutely to cover everything */}
      <div className="fixed inset-0 z-[9999] bg-white/95 backdrop-blur-xl flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-6 text-center">
          {/* GIF */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-sm aspect-video">
              <Image
                src={hasWrongAttempt ? "/GIFS/monkey-monkey-hitting-someone.gif" : "/GIFS/you-shall-not-pass.gif"}
                alt={hasWrongAttempt ? "Wrong password" : "You shall not pass"}
                fill
                className="object-contain"
                unoptimized
                priority
              />
            </div>
          </div>

          {/* Password form */}
          <div className="space-y-4">
            <h2 className="font-serif text-3xl md:text-5xl">Enter Passcode</h2>
            <p className="text-gray-600 font-handwriting text-lg">
              {hasWrongAttempt ? "Common bro...ask the owner for the pass" : "This section is password protected"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className={`text-center text-lg border-2 ${
                  error ? "border-red-500 animate-shake" : "border-black"
                } rounded-none focus-visible:ring-0 focus-visible:ring-offset-0`}
                autoFocus
              />
              
              {error && (
                <p className="text-red-500 text-sm font-mono animate-pulse">
                  Incorrect password. Try again!
                </p>
              )}

              <Button
                type="submit"
                className="w-full border-2 border-black bg-black text-white hover:bg-white hover:text-black transition-colors rounded-none text-lg py-6"
              >
                Unlock
              </Button>
            </form>

            <Link href="/">
              <Button
                type="button"
                variant="outline"
                className="w-full border-2 border-black bg-white text-black hover:bg-black hover:text-white transition-colors rounded-none text-lg py-6"
              >
                Back to tech page
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Anti-tamper overlay - additional layer */}
      <div className="fixed inset-0 z-[9998] bg-white/50 backdrop-blur-sm pointer-events-none" aria-hidden="true" />
    </div>
  )
}
