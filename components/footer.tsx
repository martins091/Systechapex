"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Sparkles, Shield, Zap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0A1628] to-[#060D1A] text-white overflow-hidden">
      {/* Premium Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#6ECFF6]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#2AA948]/30 to-transparent" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(110,207,246,0.3) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* About Column - Premium */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] rounded-xl blur-md opacity-60" />
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#6ECFF6] to-[#2AA948] flex items-center justify-center">
                  <Sparkles size={18} className="text-white" />
                </div>
              </div>
              <div>
                <span className="font-bold text-lg">
                  <span className="text-white">Systech</span>
                  <span className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] bg-clip-text text-transparent">Apex</span>
                </span>
                <p className="text-[10px] text-white/40 -mt-1">Innovation at Scale</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Enterprise-grade technology solutions driving innovation, efficiency, and sustainable growth for forward-thinking organizations worldwide.
            </p>
            <div className="flex items-center gap-2 text-white/30 text-xs">
              <Shield size={12} />
              <span>ISO 27001 Certified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/our-work", label: "Our Work" },
                { href: "/climate-tech", label: "Solutions" },
                { href: "/research", label: "Research" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-white/50 hover:text-[#6ECFF6] transition-all duration-300 text-sm flex items-center gap-1 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-white mb-4 text-lg">Resources</h4>
            <ul className="space-y-3">
              {[
                { href: "/research", label: "Case Studies" },
                { href: "/research", label: "White Papers" },
                { href: "/get-involved", label: "Documentation" },
                { href: "/contact", label: "Support Center" },
              ].map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-white/50 hover:text-[#6ECFF6] transition-all duration-300 text-sm flex items-center gap-1 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter - Premium */}
          <div>
            <h4 className="font-bold text-white mb-4 text-lg">Stay Updated</h4>
            <p className="text-white/50 text-sm mb-4">
              Get the latest insights on enterprise tech and AI innovation.
            </p>
            <div className="flex gap-2 mb-4">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-full focus:border-[#6ECFF6]/50 focus:ring-1 focus:ring-[#6ECFF6]/20 transition-all"
              />
              <Button className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] hover:shadow-lg hover:shadow-[#2AA948]/20 rounded-full p-2.5 transition-all duration-300">
                <Mail size={18} className="text-white" />
              </Button>
            </div>
            <div className="flex gap-3">
              {[
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: Twitter, href: "#", label: "Twitter" },
                { Icon: Facebook, href: "#", label: "Facebook" },
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Youtube, href: "#", label: "YouTube" },
              ].map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gradient-to-r hover:from-[#6ECFF6] hover:to-[#2AA948] hover:border-transparent transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.Icon size={16} className="text-white/50 group-hover:text-white transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar - Premium */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-white/40 text-sm">
              © 2025 SystechApex. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-2">
              <Link href="/privacy" className="text-white/30 hover:text-white/50 text-xs transition-colors">
                Privacy Policy
              </Link>
              <span className="text-white/20 text-xs">•</span>
              <Link href="/terms" className="text-white/30 hover:text-white/50 text-xs transition-colors">
                Terms of Service
              </Link>
              <span className="text-white/20 text-xs">•</span>
              <Link href="/security" className="text-white/30 hover:text-white/50 text-xs transition-colors">
                Security
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white/30 text-xs">
              <Zap size={12} />
              <span>Enterprise Grade</span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2 text-white/30 text-xs">
              <Shield size={12} />
              <span>99.9% Uptime SLA</span>
            </div>
          </div>
        </div>
        
        {/* Developer Credit */}
        <div className="mt-6 text-center">
          <p className="text-white/20 text-[10px]">
            Developed by TinzWave Technology
          </p>
        </div>
      </div>
    </footer>
  )
}