"use client"

import Image from "next/image"
import { MessageCircle, Clock, Users, MapPin } from "lucide-react"

const highlights = [
  {
    step: 1,
    title: "Private Beach – Kaskazini",
    description:
      "Escape to a secluded paradise where turquoise waves meet powdery white sand. Relax in warm sunshine, listen to the ocean, and unwind in total tranquility.",
  },
  {
    step: 2,
    title: "Authentic Village Experience – Kidotti",
    description:
      "Immerse yourself in genuine Zanzibari culture. The welcoming locals of Kidotti village invite you to join traditional cooking sessions and taste authentic dishes.",
  },
  {
    step: 3,
    title: "World-Famous Kendwa Beach",
    description:
      "Wind down at Kendwa, one of the world&apos;s most breathtaking beaches. Sip fresh coconut juice, stroll past local fishermen, and watch the sun melt into the horizon.",
  },
]

function bookQuad() {
  const message =
    "Hi Velocity Zanzibar, I would like to book the *Quad Biking Adventure (Nungwi – Kendwa, 4 hours)*. Please share more details."
  window.open(`https://wa.me/255682025257?text=${encodeURIComponent(message)}`, "_blank")
}

export default function QuadBikingSection() {
  return (
    <section className="py-12 sm:py-20 bg-[#f9f9f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14 animate-on-scroll fade-up">
          <p className="text-velocity-orange font-display font-bold tracking-[0.2em] uppercase text-xs mb-2">
            Off-Road Adventure
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-velocity-navy">
            Explore Zanzibar by Quad
          </h2>
          <div className="flex justify-center gap-1 mt-4">
            <div className="w-10 h-1.5 bg-velocity-navy rounded-full" />
            <div className="w-3 h-1.5 bg-velocity-orange rounded-full" />
          </div>
        </div>

        <div className="animate-on-scroll scale-in bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-64 sm:h-80 lg:h-auto min-h-[300px] lg:min-h-[520px]">
              <Image
                src="/quad-biking.webp"
                alt="Quad Biking Zanzibar"
                fill
                className="object-cover"
                sizes="(max-width:1024px)100vw,50vw"
              />
              <div className="absolute top-4 left-4 bg-velocity-orange text-white rounded-xl px-4 py-2 font-black text-sm shadow-lg">
                4 Hours
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <div className="mb-5">
                <span className="inline-block bg-velocity-orange/10 text-velocity-orange text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                  Quad Biking Adventure
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-velocity-navy leading-tight">
                  Nungwi – Kendwa Quad Expedition
                </h3>
              </div>

              <p className="text-gray-500 text-[13px] sm:text-sm leading-relaxed mb-6">
                Unleash your inner adventurer and conquer Zanzibar&apos;s stunning northern coastline on a thrilling
                4-hour quad bike expedition. Ride through hidden trails, untouched villages, and pristine beaches that
                most tourists never get to see.
              </p>

              <div className="grid gap-4 mb-6">
                {highlights.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-velocity-orange text-white flex items-center justify-center flex-shrink-0 font-black text-sm">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-velocity-navy text-sm sm:text-base mb-1">
                        {item.title}
                      </h4>
                      <p className="text-gray-500 text-[12px] sm:text-[13px] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-velocity-orange" />
                  <span>4 Hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-velocity-orange" />
                  <span>Nungwi – Kendwa</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-velocity-orange" />
                  <span>Up to 2 people per quad</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-velocity-orange">$85</p>
                  <p className="text-gray-400 text-xs sm:text-sm">per quad bike</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-gray-700 text-xs sm:text-sm font-semibold">
                    Morning: 9:00 AM – 1:00 PM
                  </p>
                  <p className="text-gray-700 text-xs sm:text-sm font-semibold">
                    Afternoon: 2:00 PM – 6:00 PM
                  </p>
                </div>
              </div>

              <button
                onClick={bookQuad}
                className="mt-6 w-full sm:w-auto bg-velocity-orange hover:bg-velocity-orange/90 text-white font-bold px-8 py-3.5 rounded-full flex items-center justify-center gap-2 text-sm transition-colors hover:shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Book via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
