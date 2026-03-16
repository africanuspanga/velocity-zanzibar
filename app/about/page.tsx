import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import WhatsAppFloat from "@/components/whatsapp-float"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Globe, Heart } from "lucide-react"
import BookingModal from "@/components/booking-modal"
import OceanSeparator from "@/components/ocean-separator"

export const metadata: Metadata = {
  title: "About Us - Velocity Zanzibar Tours & Safaris | Trusted Local Tour Operator",
  description:
    "Learn about Velocity Zanzibar Tours & Safaris - your trusted partner for authentic East African adventures. Based in Stone Town, Zanzibar with 10+ years of experience in tours, safaris, and airport transfers.",
  keywords:
    "about Velocity Zanzibar, Zanzibar tour operator, Tanzania safari company, Stone Town tours, local travel experts, East African adventures",
  openGraph: {
    title: "About Velocity Zanzibar Tours & Safaris",
    description: "Your trusted partner for authentic East African adventures. Based in Stone Town, Zanzibar.",
    url: "https://www.velocityzanzibar.com/about",
  },
  alternates: {
    canonical: "https://www.velocityzanzibar.com/about",
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-[#091d2b] to-[#1a3a52] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">About Velocity Zanzibar Tours & Safaris</h1>
          <p className="text-xl md:text-2xl leading-relaxed">
            Your trusted partner for authentic East African adventures since our founding in Stone Town
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-velocity-navy mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Born in the historic Stone Town, Zanzibar, Velocity Zanzibar Tours & Safaris emerged from a
                  passion for sharing the incredible beauty and rich culture of East Africa with travelers from around
                  the world. Our journey began with a simple mission: to create authentic, transformative experiences
                  that connect people with the soul of this magnificent region.
                </p>
                <p>
                  What started as a small local operation has grown into a trusted name in East African tourism, but
                  we've never lost sight of our roots. We remain deeply connected to our local communities, committed to
                  sustainable tourism practices, and dedicated to showcasing the authentic spirit of Zanzibar, Tanzania,
                  and beyond.
                </p>
                <p>
                  Today, we're proud to be your gateway to extraordinary adventures, from the spice-scented streets of
                  Stone Town to the endless plains of the Serengeti, from pristine coral reefs to the snow-capped peak
                  of Kilimanjaro.
                </p>
              </div>
            </div>
            <div
              className="h-96 bg-cover bg-center rounded-lg shadow-lg"
              style={{ backgroundImage: "url(/aboout us section.webp)" }}
            >
              <div className="h-full bg-black/20 rounded-lg flex items-end">
                <div className="p-6 text-white">
                  <p className="text-lg font-semibold">Aerial View of Beautiful Zanzibar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-velocity-navy mb-6">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do, from planning your itinerary to ensuring your safety and
              satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-velocity-orange/10 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-velocity-orange" />
                </div>
                <h3 className="text-xl font-display font-semibold text-velocity-navy">Authenticity</h3>
                <p className="text-gray-600 text-sm">
                  We create genuine experiences that showcase the real East Africa, not tourist facades.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-velocity-orange/10 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-velocity-orange" />
                </div>
                <h3 className="text-xl font-display font-semibold text-velocity-navy">Community</h3>
                <p className="text-gray-600 text-sm">
                  We support local communities and ensure tourism benefits the people who call this region home.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-velocity-orange/10 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-velocity-orange" />
                </div>
                <h3 className="text-xl font-display font-semibold text-velocity-navy">Excellence</h3>
                <p className="text-gray-600 text-sm">
                  We strive for perfection in every detail, from planning to execution of your adventure.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-velocity-orange/10 rounded-full flex items-center justify-center mx-auto">
                  <Globe className="w-8 h-8 text-velocity-orange" />
                </div>
                <h3 className="text-xl font-display font-semibold text-velocity-navy">Sustainability</h3>
                <p className="text-gray-600 text-sm">
                  We're committed to responsible tourism that preserves the environment for future generations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications & Partnerships */}
      <section className="py-20 bg-velocity-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-6">Certifications & Partnerships</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              We maintain the highest standards through official certifications and partnerships with leading
              organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-velocity-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">Licensed Tour Operator</h3>
              <p className="text-blue-100 text-sm">Fully licensed by Tanzania Tourism Authority</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-velocity-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">TATO Member</h3>
              <p className="text-blue-100 text-sm">Tanzania Association of Tour Operators</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-velocity-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">Safety Certified</h3>
              <p className="text-blue-100 text-sm">Wilderness first aid and safety protocols</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-velocity-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">Eco-Tourism</h3>
              <p className="text-blue-100 text-sm">Committed to sustainable tourism practices</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-velocity-orange">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-white mb-6">Ready to Experience East Africa?</h2>
          <p className="text-xl text-white/90 mb-8">
            Let our passionate team create an unforgettable adventure tailored to your dreams and interests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookingModal
              tourName="General Inquiry / Custom Tour"
              trigger={
                <Button size="lg" className="bg-velocity-navy hover:bg-velocity-navy/90 text-white font-semibold px-8 py-4">
                  BOOK A TOUR
                </Button>
              }
            />
          </div>
        </div>
      </section>

      <OceanSeparator />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
