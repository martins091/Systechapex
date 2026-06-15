import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Brain, Server, Cloud, Shield, Users, ArrowRight, Zap, CheckCircle, TrendingUp, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function OurWorkPage() {
  const projects = [
    {
      icon: Brain,
      title: "AI-Powered Analytics Platform",
      description:
        "Enterprise-grade machine learning platform that processes real-time data streams, delivers predictive insights, and enables proactive decision-making. Our solution integrates seamlessly with existing infrastructure.",
      impact: [
        "500+ enterprise deployments",
        "10M+ data points processed daily",
        "99.9% platform uptime",
      ],
      color: "from-[#6ECFF6] to-[#2AA948]",
      image: "/ai-climate-monitoring-station-with-digital-screens.jpg",
    },
    {
      icon: Server,
      title: "Cloud Infrastructure Solutions",
      description:
        "Scalable, secure cloud architecture designed for enterprise workloads. We help organizations migrate, manage, and optimize their cloud infrastructure for maximum efficiency and cost savings.",
      impact: ["99.99% availability SLA", "40% cost reduction", "24/7 enterprise support"],
      color: "from-[#2AA948] to-[#6ECFF6]",
      image: "/tree-planting-community-volunteers-in-forest.jpg",
    },
    {
      icon: Shield,
      title: "Enterprise Security Suite",
      description:
        "Comprehensive security solutions including zero-trust architecture, advanced threat detection, and compliance management. Protect your data and infrastructure with bank-grade encryption.",
      impact: ["ISO 27001 certified", "Zero security breaches", "Real-time threat monitoring"],
      color: "from-[#6ECFF6] to-[#003D73]",
      image: "/young-people-presenting-at-technology-conference.jpg",
    },
    {
      icon: Cloud,
      title: "IoT & Edge Computing",
      description:
        "Connect and manage thousands of IoT devices with our edge computing platform. Collect, process, and analyze data at the source for faster insights and reduced latency.",
      impact: ["50,000+ connected devices", "Sub-second response time", "Global coverage"],
      color: "from-[#2AA948] to-[#003D73]",
      image: "/placeholder.svg?height=400&width=400&query=IoT devices connected cloud computing",
    },
    {
      icon: Users,
      title: "Digital Transformation Consulting",
      description:
        "Strategic guidance and implementation support for organizations embarking on their digital transformation journey. From assessment to execution, we're with you every step.",
      impact: ["200+ successful transformations", "3x ROI average", "98% client satisfaction"],
      color: "from-[#003D73] to-[#6ECFF6]",
      image: "/placeholder.svg?height=400&width=400&query=business digital transformation meeting",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A1628] via-[#0B1A33] to-[#0C1122]">
      <Navigation />

      {/* Hero Section - Dark */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="grid-background" />
        </div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#6ECFF6]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#2AA948]/8 rounded-full blur-[140px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
              <Zap className="w-4 h-4 text-[#6ECFF6]" />
              <span className="text-sm font-medium text-white/80">Our Solutions</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Enterprise technology
              <br />
              <span className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] bg-clip-text text-transparent">
                solutions that deliver
              </span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto">
              From AI analytics to cloud infrastructure, we provide the tools and expertise your business needs to thrive
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section - Light */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Globe, label: "Global Clients", value: "500+", suffix: "Enterprises" },
              { icon: TrendingUp, label: "Projects Completed", value: "1200+", suffix: "Successful" },
              { icon: CheckCircle, label: "Client Satisfaction", value: "98%", suffix: "CSAT Score" },
              { icon: Shield, label: "Uptime Guarantee", value: "99.9%", suffix: "SLA" },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all duration-300">
                <stat.icon className="w-8 h-8 text-[#6ECFF6] mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
                <div className="text-xs text-gray-400 mt-1">{stat.suffix}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid - Mixed */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              What we deliver
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Comprehensive enterprise solutions designed for scale, security, and performance
            </p>
          </div>

          <div className="space-y-24">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center max-w-6xl mx-auto`}
              >
                <div className="w-full lg:w-1/3">
                  <div className="rounded-2xl overflow-hidden shadow-xl relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] rounded-2xl blur opacity-0 group-hover:opacity-40 transition duration-500" />
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-[300px] object-cover relative rounded-2xl group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-2/3">
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6`}>
                    <project.icon className="w-4 h-4 text-[#6ECFF6]" />
                    <span className="text-sm font-medium text-white/80">Enterprise Solution</span>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">{project.title}</h3>
                  <p className="text-white/70 leading-relaxed mb-6">{project.description}</p>

                  {/* Impact Stats */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/10">
                    <h4 className="text-sm font-bold text-[#6ECFF6] mb-3 uppercase tracking-wide">Key Metrics</h4>
                    <ul className="space-y-2">
                      {project.impact.map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-[#2AA948]" />
                          <span className="text-white/70">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] hover:shadow-xl hover:scale-105 transition-all duration-300 text-white font-semibold rounded-full">
                    Learn More
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Light */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 mb-6">
              <Zap className="w-4 h-4 text-[#6ECFF6]" />
              <span className="text-sm font-medium text-gray-700">Ready to transform?</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Let's discuss your next project
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Whether you're looking to upgrade your infrastructure or implement AI solutions, our team is here to help.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] hover:shadow-xl text-white font-semibold rounded-full px-8">
                Contact Sales
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-gray-300 text-gray-700 hover:border-[#6ECFF6] rounded-full px-8">
                View Case Studies
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}