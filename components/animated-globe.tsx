"use client"

import { useEffect, useRef, useState } from "react"

export function AnimatedGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size with device pixel ratio support
    const updateSize = () => {
      const container = canvas.parentElement
      const maxSize = Math.min(500, window.innerWidth * 0.6)
      const size = container ? Math.min(container.clientWidth, maxSize) : maxSize
      
      const dpr = window.devicePixelRatio || 1
      canvas.width = size * dpr
      canvas.height = size * dpr
      canvas.style.width = `${size}px`
      canvas.style.height = `${size}px`
      ctx.scale(dpr, dpr)
      
      return size
    }

    let size = updateSize()
    window.addEventListener("resize", () => {
      size = updateSize()
    })

    let rotation = 0
    let animationFrameId: number

    const drawGlobe = () => {
      if (!ctx || !canvas) return
      
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Scale everything based on current size
      const centerX = size / 2
      const centerY = size / 2
      const radius = size / 3.5

      // Outer glow
      const gradient = ctx.createRadialGradient(centerX, centerY, radius * 0.8, centerX, centerY, radius * 1.3)
      gradient.addColorStop(0, "rgba(110, 207, 246, 0.15)")
      gradient.addColorStop(1, "rgba(110, 207, 246, 0)")
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius * 1.3, 0, Math.PI * 2)
      ctx.fill()

      // Main globe
      ctx.save()
      ctx.translate(centerX, centerY)
      ctx.rotate(rotation)

      // Grid lines (latitude)
      for (let i = 0; i < 8; i++) {
        const y = (i - 3.5) * (radius / 4)
        const width = Math.sqrt(radius * radius - y * y) * 2

        ctx.strokeStyle = "rgba(110, 207, 246, 0.25)"
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(0, y, width / 2, width / 8, 0, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Grid lines (longitude)
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI) / 6
        ctx.strokeStyle = "rgba(110, 207, 246, 0.25)"
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(0, 0, radius * Math.abs(Math.cos(angle)), radius, 0, 0, Math.PI * 2)
        ctx.stroke()
      }

      ctx.restore()

      // Orbital rings
      const rings = [
        { radius: radius * 1.4, opacity: 0.35, speed: 1 },
        { radius: radius * 1.6, opacity: 0.2, speed: 0.7 },
        { radius: radius * 1.8, opacity: 0.1, speed: 0.5 },
      ]

      rings.forEach((ring, index) => {
        ctx.save()
        ctx.translate(centerX, centerY)
        ctx.rotate(rotation * ring.speed + (index * Math.PI) / 3)

        ctx.strokeStyle = `rgba(42, 169, 72, ${ring.opacity})`
        ctx.lineWidth = 1.5
        ctx.setLineDash([8, 8])
        ctx.beginPath()
        ctx.ellipse(0, 0, ring.radius, ring.radius * 0.2, 0, 0, Math.PI * 2)
        ctx.stroke()

        ctx.restore()
      })

      rotation += 0.002
      animationFrameId = requestAnimationFrame(drawGlobe)
    }

    drawGlobe()

    return () => {
      window.removeEventListener("resize", updateSize)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [mounted])

  // Return placeholder with same dimensions during SSR
  if (!mounted) {
    return (
      <div className="opacity-30">
        <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px]" />
      </div>
    )
  }

  return <canvas ref={canvasRef} className="opacity-30 w-auto h-auto" />
}