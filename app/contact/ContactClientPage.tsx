"use client"
import Navigation from "@/components/navigation"
import WhatsAppFloat from "@/components/whatsapp-float"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, Facebook } from "lucide-react"
import OceanSeparator from "@/components/ocean-separator"

export default function ContactClientPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-[#091d2b] to-[#1a3a52] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Contact Us</h1>
          <p className="text-xl md:text-2xl leading-relaxed">
            Ready to start your East African adventure? We're here to help plan your perfect journey
          </p>
        </div>
      </section>

      {/* Contact Information & Image */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-display font-bold text-velocity-navy mb-8">Get in Touch</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We're based in the heart of Stone Town, Zanzibar, and we're always ready to help you plan your
                perfect East African adventure. Reach out to us through any of the channels below.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-velocity-orange/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-velocity-orange" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-semibold text-velocity-navy mb-1">Our Location</h3>
                    <p className="text-gray-600">
                      Stone Town
                      <br />
                      Zanzibar, Tanzania
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-velocity-orange/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-velocity-orange" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-semibold text-velocity-navy mb-1">Phone & WhatsApp</h3>
                    <p className="text-gray-600">WhatsApp: +255 682 025 257</p>
                    <p className="text-gray-600">Call: +255 777 949 919 / +255 682 025 257</p>
                    <p className="text-sm text-gray-500">Available 24/7 for emergencies</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-velocity-orange/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-velocity-orange" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-semibold text-velocity-navy mb-1">Email</h3>
                    <p className="text-gray-600">othmansaghel@gmail.com</p>
                    <p className="text-sm text-gray-500">We respond within 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-velocity-orange/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-velocity-orange" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-semibold text-velocity-navy mb-1">Office Hours</h3>
                    <p className="text-gray-600">Monday - Sunday: 7:00 AM - 9:00 PM</p>
                    <p className="text-sm text-gray-500">East Africa Time (EAT)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-velocity-orange/10 rounded-lg flex items-center justify-center">
                    <Facebook className="w-6 h-6 text-velocity-orange" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-semibold text-velocity-navy mb-1">Follow Us</h3>
                    <a
                      href="https://www.facebook.com/velocityzanzibar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-velocity-orange transition-colors"
                    >
                      Facebook: Velocity Zanzibar Tours & Safaris
                    </a>
                    <p className="text-sm text-gray-500">Stay updated with our latest tours</p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="h-96 bg-cover bg-center rounded-lg shadow-lg"
              style={{ backgroundImage: "url(/velcoity zanzibar images/beaches.jpg)" }}
            >
              <div className="h-full bg-black/20 rounded-lg flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl font-display font-bold mb-2">Paradise Awaits</h3>
                  <p className="text-lg">Experience the luxury and beauty of East Africa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-velocity-navy mb-6">Find Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Located in the heart of Stone Town, Zanzibar
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.234567!2d39.1843491!3d-6.1629685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185cd05b4305b1d9%3A0x7e0b39b965cb54d9!2sStone%20Town%2C%20Zanzibar!5e0!3m2!1sen!2stz!4v1699999999999!5m2!1sen!2stz"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Stone Town, Zanzibar Location"
            />
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="py-20 bg-velocity-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-6">Prefer to Talk Directly?</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Sometimes it's easier to just have a conversation. Choose your preferred way to connect with us instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors">
              <CardContent className="p-8 text-center">
                <Phone className="w-12 h-12 mx-auto mb-4 text-velocity-orange" />
                <h3 className="text-xl font-display font-semibold mb-3">Call Us Now</h3>
                <p className="text-blue-100 mb-4">Speak directly with our travel experts</p>
                <div className="flex flex-col gap-2">
                  <Button className="bg-velocity-orange hover:bg-velocity-orange/90 text-white w-full" onClick={() => window.location.href = "tel:+255777949919"}>+255 777 949 919</Button>
                  <Button className="bg-velocity-orange hover:bg-velocity-orange/90 text-white w-full" onClick={() => window.location.href = "tel:+255682025257"}>+255 682 025 257</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">WhatsApp Chat</h3>
                <p className="text-blue-100 mb-4">Quick responses via WhatsApp</p>
                <Button
                  className="bg-green-500 hover:bg-green-600 text-white w-full"
                  onClick={() => window.open("https://wa.me/255682025257", "_blank")}
                >
                  Start WhatsApp Chat
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors">
              <CardContent className="p-8 text-center">
                <Mail className="w-12 h-12 mx-auto mb-4 text-velocity-orange" />
                <h3 className="text-xl font-display font-semibold mb-3">Email Us</h3>
                <p className="text-blue-100 mb-4">Detailed inquiries and planning</p>
                <Button
                  className="bg-velocity-orange hover:bg-velocity-orange/90 text-white w-full"
                  onClick={() => (window.location.href = "mailto:othmansaghel@gmail.com")}
                >
                  Send Email
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <OceanSeparator />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
