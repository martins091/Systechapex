import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Send, Zap, Clock, Globe, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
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
              <span className="text-sm font-medium text-white/80">Contact Us</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Let's build the future
              <br />
              <span className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] bg-clip-text text-transparent">
                of enterprise technology
              </span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto">
              Ready to transform your business? Reach out to our team and let's discuss how SystechApex can help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section - Mixed */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info - Light Card */}
            <div className="rounded-2xl p-8 bg-white shadow-xl border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Get In Touch</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you're interested in our enterprise solutions, partnership opportunities, or have a question about our services, we'd love to hear from you. Our team typically responds within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6ECFF6]/20 to-[#2AA948]/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-[#6ECFF6]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">hello@systechapex.com</p>
                    <p className="text-gray-600">enterprise@systechapex.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6ECFF6]/20 to-[#2AA948]/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6 text-[#2AA948]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                    <p className="text-gray-600">Mon-Fri, 9am-6pm EST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6ECFF6]/20 to-[#2AA948]/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6 text-[#6ECFF6]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Office</h3>
                    <p className="text-gray-600">123 Innovation Drive</p>
                    <p className="text-gray-600">Silicon Valley, CA 94025</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="mt-8 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-[#6ECFF6]" />
                  <h3 className="font-bold text-gray-900">Business Hours</h3>
                </div>
                <div className="space-y-1 text-gray-600 text-sm">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                  <p>Saturday - Sunday: Closed</p>
                  <p className="mt-2 text-[#2AA948]">24/7 emergency support for enterprise clients</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { Icon: Linkedin, label: "LinkedIn", color: "#0077B5" },
                    { Icon: Twitter, label: "Twitter", color: "#1DA1F2" },
                    { Icon: Facebook, label: "Facebook", color: "#1877F2" },
                    { Icon: Instagram, label: "Instagram", color: "#E4405F" },
                    { Icon: Youtube, label: "YouTube", color: "#FF0000" },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gradient-to-r hover:from-[#6ECFF6] hover:to-[#2AA948] transition-all duration-300 group"
                      aria-label={social.label}
                    >
                      <social.Icon size={18} className="text-gray-600 group-hover:text-white transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form - Dark Glass Card */}
            <div className="rounded-2xl p-8 bg-white/5 backdrop-blur-sm border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Send Us a Message</h3>
              <p className="text-white/60 mb-6 text-sm">Fill out the form and we'll get back to you shortly</p>
              
              <form className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-white/80 mb-2">
                    Full Name
                  </label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    className="w-full bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[#6ECFF6]/50 transition-all rounded-lg"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-white/80 mb-2">
                    Email Address
                  </label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[#6ECFF6]/50 transition-all rounded-lg"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-white/80 mb-2">
                    Subject
                  </label>
                  <select 
                    id="subject"
                    className="w-full bg-white/10 border-white/20 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-[#6ECFF6]/50 transition-all"
                  >
                    <option value="general" className="bg-[#0A1628]">General Inquiry</option>
                    <option value="enterprise" className="bg-[#0A1628]">Enterprise Solutions</option>
                    <option value="partnership" className="bg-[#0A1628]">Partnership Opportunity</option>
                    <option value="support" className="bg-[#0A1628]">Technical Support</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-white/80 mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your inquiry..."
                    className="w-full min-h-[150px] bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[#6ECFF6]/50 transition-all rounded-lg"
                  />
                </div>

                <Button className="bg-gradient-to-r from-[#6ECFF6] to-[#2AA948] hover:shadow-xl hover:scale-105 transition-all duration-300 text-white font-semibold w-full rounded-lg py-6">
                  Send Message
                  <Send className="ml-2 w-5 h-5" />
                </Button>

                <p className="text-white/40 text-xs text-center mt-4">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators - Light Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {[
              { icon: CheckCircle, label: "Enterprise Ready", certified: true },
              { icon: Globe, label: "Global Support", certified: true },
              { icon: Zap, label: "24/7 Availability", certified: true },
              { icon: Mail, label: "SLA Guaranteed", certified: true },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                <item.icon className="w-4 h-4 text-[#2AA948]" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}