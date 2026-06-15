"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/our-work", label: "Our Work" },
    { href: "/climate-tech", label: "Climate-Tech" },
    { href: "/research", label: "Research & Insights" },
    { href: "/get-involved", label: "Get Involved" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-2xl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo - Premium Redesign */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] blur-md opacity-60 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative w-9 h-9 lg:w-11 lg:h-11 rounded-xl bg-gradient-to-br from-[#6ECFF6] to-[#2AA948] flex items-center justify-center shadow-lg">
                <Sparkles size={18} className="text-white lg:w-5 lg:h-5" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base lg:text-xl tracking-tight">
                <span className="text-white">Systech</span>
                <span className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] bg-clip-text text-transparent">Apex</span>
              </span>
              <span className="text-[10px] lg:text-xs text-white/40 hidden sm:block -mt-1">Innovation at Scale</span>
            </div>
          </Link>

          {/* Desktop Navigation - Centered feel */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2 bg-white/5 backdrop-blur-sm rounded-full px-2 py-1 border border-white/10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-4 py-2 text-white/70 hover:text-white transition-all duration-300 text-sm font-medium rounded-full hover:bg-white/10 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] transition-all duration-300 group-hover:w-6"></span>
              </Link>
            ))}
          </div>

          {/* CTA Button - Premium Style */}
          <div className="hidden lg:block">
            <Link href="/get-involved">
              <Button className="relative overflow-hidden bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] hover:from-[#5BC0E6] hover:to-[#249A40] text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20">
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button - Premium */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden relative w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all duration-300"
          >
            {isOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
          </button>
        </div>

        {/* Mobile Menu - Premium Animation */}
        {isOpen && (
          <div className="lg:hidden py-6 border-t border-white/10 mt-2 animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-white/70 hover:text-white transition-all duration-300 py-3 px-4 rounded-xl hover:bg-white/5 group"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="flex items-center justify-between">
                    {item.label}
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                  </span>
                </Link>
              ))}
              <div className="pt-4 px-4">
                <Link href="/get-involved" onClick={() => setIsOpen(false)}>
                  <Button className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] hover:from-[#5BC0E6] hover:to-[#249A40] text-white font-semibold w-full rounded-full shadow-lg">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}