"use client"

import { Button } from "@/components/ui/button"
import { Rocket, Building2, ArrowRight, Sparkles, Shield, Zap } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export function CTASection() {
  // State to store random values after mount to prevent hydration mismatch
  const [particles, setParticles] = useState<Array<{ left: string; top: string; delay: string; duration: string }>>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Generate particles only on client side
    const newParticles = [...Array(20)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${3 + Math.random() * 4}s`,
    }))
    setParticles(newParticles)
  }, [])

  const actions = [
    {
      icon: Rocket,
      title: "Start Your Journey",
      description: "Transform your business with cutting-edge AI solutions and enterprise-grade infrastructure",
      buttonText: "Get Started",
      href: "/get-involved",
      color: "from-[#6ECFF6] to-[#4CAF50]",
      badge: "Free Consultation",
      metric: "Enterprise Ready",
    },
    {
      icon: Building2,
      title: "Partner With Us",
      description: "Join our ecosystem of innovative partners and accelerate digital transformation together",
      buttonText: "Connect Now",
      href: "/contact",
      color: "from-[#2AA948] to-[#6ECFF6]",
      badge: "Strategic Alliance",
      metric: "Global Network",
    },
  ]

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFF] via-white to-[#F0F4FE]" />
      
      {/* Animated Gradient Orbs - Light theme */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#6ECFF6]/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2AA948]/8 rounded-full blur-[120px] animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#6ECFF6]/5 to-[#2AA948]/5 rounded-full blur-[100px]" />
      
      {/* Tech Grid Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(110,207,246,0.3) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Floating Particles Effect - Only render after mount */}
      {mounted && particles.length > 0 && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[#6ECFF6]/40 rounded-full animate-float"
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
              }}
            />
          ))}
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-lg border border-gray-100 mb-6">
            <Sparkles className="w-4 h-4 text-[#6ECFF6]" />
            <span className="text-sm font-medium text-gray-700">Transform Your Enterprise</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5">
            <span className="text-gray-900">
              Ready to accelerate
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] bg-clip-text text-transparent">
              your digital future?
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Join leading enterprises leveraging SystechApex for intelligent automation, predictive analytics, and scalable infrastructure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {actions.map((action, index) => (
            <div key={index} className="relative group">
              {/* Glowing Border Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] rounded-2xl blur opacity-0 group-hover:opacity-40 transition duration-500" />
              
              {/* Card - Light theme */}
              <div className="relative rounded-2xl p-8 lg:p-10 text-center transition-all duration-300 bg-white shadow-xl border border-gray-100 hover:border-[#6ECFF6]/30 hover:-translate-y-2">
                
                {/* Badge */}
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-gray-50 border border-gray-100">
                    <Zap className="w-3 h-3 text-[#6ECFF6]" />
                    <span className="text-[10px] font-medium text-gray-600">{action.badge}</span>
                  </div>
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition duration-500" />
                    <div
                      className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg`}
                    >
                      <action.icon className="w-10 h-10 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                  {action.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6 text-base">
                  {action.description}
                </p>

                {/* Metric Indicator */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 mb-6">
                  <Shield className="w-3 h-3 text-[#2AA948]" />
                  <span className="text-xs text-gray-600">{action.metric}</span>
                </div>

                {/* CTA Button */}
                <Link href={action.href}>
                  <Button className="group/btn relative overflow-hidden bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] hover:shadow-2xl hover:shadow-[#2AA948]/20 text-white font-semibold w-full rounded-full py-2.5 transition-all duration-300">
                    <span className="relative z-10 flex items-center justify-center">
                      {action.buttonText}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-500" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {[
              { label: "Enterprise Security", certified: true },
              { label: "24/7 Support", certified: true },
              { label: "SLA Guaranteed", certified: true },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-gray-500 text-sm">
                <Shield className="w-4 h-4 text-[#2AA948]" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          
          <p className="text-gray-400 text-xs mt-6">
            Join 500+ enterprises already transforming with SystechApex
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}