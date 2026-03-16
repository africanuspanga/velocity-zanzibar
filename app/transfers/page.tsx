import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import WhatsAppFloat from "@/components/whatsapp-float"
import BookingModal from "@/components/booking-modal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, DollarSign } from "lucide-react"
import OceanSeparator from "@/components/ocean-separator"

export const metadata: Metadata = {
  title: "Airport & Hotel Transfers in Zanzibar - Reliable Transport | Velocity Zanzibar",
  description:
    "Book reliable and comfortable transfer services across Zanzibar. Airport transfers starting at $15, hotel transfers, and ferry connections to Stone Town, Nungwi, Paje, Jambiani, and all major destinations. Professional drivers and modern vehicles available 24/7.",
  keywords:
    "Zanzibar transfers, airport transfer, ferry transfer, hotel transfer, Zanzibar transportation, Stone Town transfer, Nungwi transfer, Velocity Zanzibar",
  openGraph: {
    title: "Zanzibar Airport & Hotel Transfers | Velocity Zanzibar",
    description: "Reliable transfer services across Zanzibar Island with professional drivers.",
    url: "https://www.velocityzanzibar.com/transfers",
  },
  alternates: {
    canonical: "https://www.velocityzanzibar.com/transfers",
  },
}

interface TransferRoute {
  from: string
  to: string
  price: number
  image: string
}

const transferRoutes: TransferRoute[] = [
  // Airport/Ferry to all destinations - $40
  { from: "Airport / Ferry", to: "Nungwi / Kendwa", price: 80, image: "/coaster 80 dollars.jpg" },
  { from: "Airport / Ferry", to: "Matemwe", price: 80, image: "/coaster 80 dollars.jpg" },
  { from: "Airport / Ferry", to: "P/Mchangani", price: 40, image: "/images/vehicles/alphard-white-van.jpg" },
  { from: "Airport / Ferry", to: "Kiwengwa", price: 40, image: "/images/vehicles/alphard-black-2.jpg" },
  { from: "Airport / Ferry", to: "Pongwe", price: 40, image: "/images/vehicles/alphard-white-van.jpg" },
  { from: "Airport / Ferry", to: "Uroa / Marumbi", price: 40, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Airport / Ferry", to: "Paje", price: 40, image: "/images/vehicles/alphard-black.jpg" },
  { from: "Airport / Ferry", to: "Bwejuu", price: 40, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Airport / Ferry", to: "Michamvi", price: 40, image: "/images/vehicles/alphard-white.png" },
  { from: "Airport / Ferry", to: "Jambiani", price: 40, image: "/images/vehicles/alphard-white-rear.jpg" },
  { from: "Airport / Ferry", to: "Makunduchi", price: 40, image: "/images/vehicles/coaster-28seat.jpeg" },
  { from: "Airport / Ferry", to: "Kizimkazi", price: 40, image: "/images/vehicles/alphard-black-2.jpg" },
  
  // Other Airport/Ferry routes
  { from: "Airport / Ferry", to: "Stone Town", price: 15, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Airport / Ferry", to: "Chuini", price: 20, image: "/images/vehicles/alphard-white.png" },
  { from: "Airport / Ferry", to: "M/Pwani", price: 30, image: "/images/vehicles/alphard-black.jpg" },
  { from: "Airport / Ferry", to: "Chwaka", price: 30, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Airport / Ferry", to: "Fumba", price: 60, image: "/images/vehicles/hiace-van.jpeg" },
  
  // South/East to North/East - $50
  // Jambiani to North/East
  { from: "Jambiani", to: "Kiwengwa", price: 50, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Jambiani", to: "P/Mchangani", price: 50, image: "/images/vehicles/alphard-black.jpg" },
  { from: "Jambiani", to: "Marumbi", price: 50, image: "/images/vehicles/alphard-white.png" },
  { from: "Jambiani", to: "Uroa", price: 50, image: "/images/vehicles/alphard-white-van.jpg" },
  { from: "Jambiani", to: "Pongwe", price: 50, image: "/images/vehicles/alphard-black-2.jpg" },
  { from: "Jambiani", to: "Matemwe", price: 50, image: "/images/vehicles/coaster-28seat.jpeg" },
  { from: "Jambiani", to: "Nungwi / Kendwa", price: 50, image: "/images/vehicles/alphard-white.png" },
  
  // Bwejuu to North/East
  { from: "Bwejuu", to: "Kiwengwa", price: 50, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Bwejuu", to: "P/Mchangani", price: 50, image: "/images/vehicles/alphard-black.jpg" },
  { from: "Bwejuu", to: "Marumbi", price: 50, image: "/images/vehicles/alphard-white.png" },
  { from: "Bwejuu", to: "Uroa", price: 50, image: "/images/vehicles/alphard-white-van.jpg" },
  { from: "Bwejuu", to: "Pongwe", price: 50, image: "/images/vehicles/alphard-black-2.jpg" },
  { from: "Bwejuu", to: "Matemwe", price: 50, image: "/images/vehicles/coaster-28seat.jpeg" },
  { from: "Bwejuu", to: "Nungwi / Kendwa", price: 50, image: "/images/vehicles/alphard-white.png" },
  
  // Michamvi to North/East
  { from: "Michamvi", to: "Kiwengwa", price: 50, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Michamvi", to: "P/Mchangani", price: 50, image: "/images/vehicles/alphard-black.jpg" },
  { from: "Michamvi", to: "Marumbi", price: 50, image: "/images/vehicles/alphard-white.png" },
  { from: "Michamvi", to: "Uroa", price: 50, image: "/images/vehicles/alphard-white-van.jpg" },
  { from: "Michamvi", to: "Pongwe", price: 50, image: "/images/vehicles/alphard-black-2.jpg" },
  { from: "Michamvi", to: "Matemwe", price: 50, image: "/images/vehicles/coaster-28seat.jpeg" },
  { from: "Michamvi", to: "Nungwi / Kendwa", price: 50, image: "/images/vehicles/alphard-white.png" },
  
  // Makunduchi to North/East
  { from: "Makunduchi", to: "Kiwengwa", price: 50, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Makunduchi", to: "P/Mchangani", price: 50, image: "/images/vehicles/alphard-black.jpg" },
  { from: "Makunduchi", to: "Marumbi", price: 50, image: "/images/vehicles/alphard-white.png" },
  { from: "Makunduchi", to: "Uroa", price: 50, image: "/images/vehicles/alphard-white-van.jpg" },
  { from: "Makunduchi", to: "Pongwe", price: 50, image: "/images/vehicles/alphard-black-2.jpg" },
  { from: "Makunduchi", to: "Matemwe", price: 50, image: "/images/vehicles/coaster-28seat.jpeg" },
  { from: "Makunduchi", to: "Nungwi / Kendwa", price: 50, image: "/images/vehicles/alphard-white.png" },
  
  // Kizimkazi to North/East
  { from: "Kizimkazi", to: "Kiwengwa", price: 50, image: "/images/vehicles/alphard-gold.jpg" },
  { from: "Kizimkazi", to: "P/Mchangani", price: 50, image: "/images/vehicles/alphard-black.jpg" },
  { from: "Kizimkazi", to: "Marumbi", price: 50, image: "/images/vehicles/alphard-white.png" },
  { from: "Kizimkazi", to: "Uroa", price: 50, image: "/images/vehicles/alphard-white-van.jpg" },
  { from: "Kizimkazi", to: "Pongwe", price: 50, image: "/images/vehicles/alphard-black-2.jpg" },
  { from: "Kizimkazi", to: "Matemwe", price: 50, image: "/images/vehicles/coaster-28seat.jpeg" },
  { from: "Kizimkazi", to: "Nungwi / Kendwa", price: 50, image: "/images/vehicles/alphard-white.png" },
  
  // Local South/East routes
  { from: "Jambiani", to: "Paje / Bwejuu / Dongwe", price: 15, image: "/images/vehicles/alphard-white.png" },
  { from: "Jambiani", to: "Michamvi", price: 20, image: "/images/vehicles/alphard-black.jpg" },
  { from: "Jambiani", to: "Makunduchi", price: 15, image: "/images/vehicles/alphard-white-rear.jpg" },
  { from: "Jambiani", to: "Kizimkazi", price: 20, image: "/images/vehicles/alphard-black-2.jpg" },
  { from: "Jambiani", to: "Stone Town", price: 50, image: "/images/vehicles/coaster-28seat.jpeg" },
]

export default function TransfersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation Component */}
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <Image
          src="/velcoity zanzibar images/Velocity Zanzibar logo-no bg.png"
          alt="Velocity Zanzibar Transfers"
          fill
          className="object-contain bg-[#091d2b]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#091d2b]/80 via-[#091d2b]/50 to-[#091d2b]/80" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">Zanzibar Transfer Services</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Reliable, comfortable, and affordable transfers across Zanzibar Island
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-velocity-navy mb-6">
            Comfortable Rides to Any Destination
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Experience hassle-free transportation with our professional transfer services. We offer reliable airport
            transfers, ferry connections, and hotel-to-hotel transfers across all of Zanzibar's popular destinations.
            Our modern fleet and experienced drivers ensure a smooth and comfortable journey.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-velocity-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-velocity-orange" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-velocity-navy">All Destinations</h3>
            <p className="text-gray-600">Covering every corner of Zanzibar Island</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-velocity-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-velocity-orange" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-velocity-navy">Transparent Pricing</h3>
            <p className="text-gray-600">Fixed rates with no hidden charges</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-velocity-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-velocity-orange"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-velocity-navy">24/7 Available</h3>
            <p className="text-gray-600">Round-the-clock service for your convenience</p>
          </div>
        </div>
      </section>

      {/* Transfer Routes Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-velocity-navy mb-8 text-center">
          Our Transfer Routes & Prices
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transferRoutes.map((route, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <Image
                  src={route.image || "/placeholder.svg"}
                  alt={`Transfer to ${route.to}`}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">From</p>
                    <p className="font-semibold text-gray-900">{route.from}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">To</p>
                    <p className="font-semibold text-gray-900">{route.to}</p>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-2xl font-bold text-velocity-orange">${route.price}</p>
                    <p className="text-sm text-gray-500">Per vehicle</p>
                  </div>
                  <Link href="/contact" className="block">
                    <Button className="w-full bg-velocity-orange hover:bg-velocity-orange/90 text-white">Book Now</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-velocity-navy to-[#1a3a52] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Need a Custom Transfer Route?</h2>
          <p className="text-xl text-white/80 mb-8">
            Contact us for custom transfer arrangements or multi-stop itineraries
          </p>
          <BookingModal
            tourName="Custom Transfer Route"
            trigger={
              <Button size="lg" className="bg-velocity-orange hover:bg-velocity-orange/90 text-white px-8 py-6 text-lg">
                BOOK A TRANSFER
              </Button>
            }
          />
        </div>
      </section>

      {/* Footer and WhatsAppFloat Components */}
      <OceanSeparator />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
