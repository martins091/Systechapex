import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Target, Eye, Zap, CheckCircle, Cpu, Globe, Users, Rocket, Shield, Award } from "lucide-react"

export default function AboutPage() {
  const differentiators = [
    "AI-powered predictive analytics and machine learning models",
    "Real-time enterprise monitoring with advanced IoT sensors",
    "Scalable cloud-native infrastructure solutions",
    "Data-driven strategic recommendations",
    "Enterprise-grade security and compliance",
    "Transparent performance metrics and reporting",
  ]

  const stats = [
    { icon: Globe, label: "Global Presence", value: "15+", suffix: "Countries" },
    { icon: Users, label: "Enterprise Clients", value: "500+", suffix: "Worldwide" },
    { icon: Cpu, label: "AI Models Deployed", value: "50+", suffix: "Production" },
    { icon: Shield, label: "Data Security", value: "99.99%", suffix: "Uptime SLA" },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A1628] via-[#0B1A33] to-[#0C1122]">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-[#0A1628] via-[#0B1A33] to-[#0C1122] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="grid-background" />
        </div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#6ECFF6]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#2AA948]/8 rounded-full blur-[140px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
              <Zap className="w-4 h-4 text-[#6ECFF6]" />
              <span className="text-sm font-medium text-white/80">About Us</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Powering the future of
              <br />
              <span className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] bg-clip-text text-transparent">
                enterprise technology
              </span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto">
              SystechApex is a leading provider of AI-powered enterprise solutions, delivering innovation, security, and scalability to businesses worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <stat.icon className="w-8 h-8 text-[#6ECFF6] mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
                <div className="text-xs text-white/40 mt-1">{stat.suffix}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
                  <Rocket className="w-4 h-4 text-[#6ECFF6]" />
                  <span className="text-sm font-medium text-white/80">Who We Are</span>
                </div>
                <h2 className="text-4xl font-bold text-white mb-6">
                  Building the future of
                  <span className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] bg-clip-text text-transparent"> enterprise intelligence</span>
                </h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-white/70 leading-relaxed mb-6">
                    SystechApex is a cutting-edge technology company at the forefront of enterprise innovation. 
                    We combine advanced artificial intelligence, cloud infrastructure, and data science to deliver 
                    transformative solutions for businesses worldwide.
                  </p>
                  <p className="text-white/70 leading-relaxed mb-6">
                    Founded on the belief that technology should empower organizations to achieve more, we bridge the 
                    gap between complex data and actionable insights. Our multidisciplinary team of engineers, data 
                    scientists, and strategists work collaboratively to create scalable solutions that drive efficiency, 
                    security, and growth.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] rounded-2xl blur opacity-0 group-hover:opacity-40 transition duration-500" />
                <img
                  src="/ai-climate-monitoring-station-with-digital-screens.jpg"
                  alt="Enterprise technology solutions"
                  className="w-full h-full object-cover relative rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Our Vision & Mission</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Guiding principles that drive everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Vision */}
            <div className="rounded-2xl p-8 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#6ECFF6]/30 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#6ECFF6] to-[#2AA948] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-white/60 leading-relaxed">
                To become the global leader in enterprise AI solutions, empowering organizations with intelligent 
                technology that drives sustainable growth, operational excellence, and competitive advantage.
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-2xl p-8 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#6ECFF6]/30 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#2AA948] to-[#6ECFF6] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-white/60 leading-relaxed">
                To deliver cutting-edge technology solutions that solve real business challenges, leveraging AI, 
                cloud computing, and data analytics to transform how enterprises operate and compete in the digital age.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Zap className="w-10 h-10 text-[#6ECFF6]" />
              <h2 className="text-4xl font-bold text-white">What Makes Us Different</h2>
            </div>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              We don't just provide technology — we deliver comprehensive solutions that drive measurable business outcomes 
              while maintaining the highest standards of security and reliability.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {differentiators.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 group">
                  <CheckCircle className="w-6 h-6 text-[#2AA948] flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Our Core Values</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Shield, title: "Integrity", description: "We operate with transparency, honesty, and ethical practices in everything we do." },
              { icon: Rocket, title: "Innovation", description: "We continuously push boundaries to deliver cutting-edge solutions that matter." },
              { icon: Award, title: "Excellence", description: "We strive for the highest quality in our products, services, and support." },
            ].map((value, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#6ECFF6]/30 transition-all duration-300 group">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#6ECFF6] to-[#2AA948] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-white/60 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0B1A33] to-[#0C1122]" />
        <div className="absolute inset-0 opacity-20">
          <div className="grid-background" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6ECFF6]/5 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl p-12 bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#6ECFF6] to-[#2AA948] flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-6">Message from Our Founder</h2>
              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-white/80 leading-relaxed mb-6">
                  "SystechApex was born from a simple observation: businesses needed more than just technology — they 
                  needed intelligent solutions that could adapt, scale, and deliver real results. I saw organizations 
                  struggling to harness the power of their data while lacking the infrastructure to transform insights 
                  into action.
                </p>
                <p className="text-white/80 leading-relaxed mb-6">
                  We built SystechApex to bridge that gap. Today, we're proud to partner with enterprises worldwide, 
                  providing the AI-powered tools and expertise they need to thrive in an increasingly competitive landscape. 
                  Every solution we deploy, every client we serve, and every challenge we solve brings us closer to our 
                  vision of making enterprise intelligence accessible to all.
                </p>
                <p className="text-white/80 leading-relaxed">
                  The future of business is intelligent, secure, and scalable. Let's build it together."
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-white font-bold text-xl">Ezugorie Obel</p>
                <p className="text-white/50">Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}