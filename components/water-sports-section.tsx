"use client"

import Image from "next/image"
import { MessageCircle, Clock } from "lucide-react"

const waterSports = [
  {
    name: "Jet Ski Adventure",
    price: 45,
    image: "/water-sports-images/jet-ski-1.jpeg",
    description:
      "Feel the rush as you speed across the sparkling Indian Ocean on a powerful jet ski. Breathtaking coastal views and ocean spray make this an unforgettable ride.",
    durations: [
      "15 minutes — $45 (1-2 people)",
      "30 minutes — $60 (1-2 people)",
      "1 hour — $110 (1-2 people)",
    ],
  },
  {
    name: "Jet Car Experience",
    price: 100,
    image: "/water-sports-images/jet-car.jpeg",
    description:
      "Drive on water in a sleek, futuristic jet car. Glide effortlessly over the turquoise lagoon and turn heads while creating memories that last a lifetime.",
    durations: ["15 minutes — $100"],
  },
  {
    name: "Jet Car Rolls Royce",
    price: 130,
    image: "/water-sports-images/rolls-royce.png",
    description:
      "Luxury meets the ocean. Cruise Zanzibar’s coastline in style aboard our exclusive Rolls Royce jet car — the most glamorous way to experience the sea.",
    durations: ["15 minutes — $130"],
  },
  {
    name: "Kayak Exploration",
    price: 25,
    image: "/water-sports-images/kayaking-1.jpeg",
    description:
      "Paddle through calm, shallow lagoons and explore Zanzibar’s stunning shoreline at your own pace. A peaceful yet exciting ocean escape for couples and families.",
    durations: ["20 minutes — $25", "30 minutes — $30"],
  },
  {
    name: "Drone Photography",
    price: 50,
    image: "/water-sports-images/jet-ski-2.jpg",
    description:
      "Capture your water sports adventure from the sky. Our professional drone service films every epic moment in stunning quality so you can relive it forever.",
    durations: ["Per activity — $50"],
  },
]

function bookActivity(name: string) {
  const message = `Hi Velocity Zanzibar, I would like to book the *${name}*. Please share more details.`
  window.open(`https://wa.me/255682025257?text=${encodeURIComponent(message)}`, "_blank")
}

export default function WaterSportsSection() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14 animate-on-scroll fade-up">
          <p className="text-velocity-orange font-display font-bold tracking-[0.2em] uppercase text-xs mb-2">
            Water Sports
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-velocity-navy">
            Thrilling Ocean Adventures
          </h2>
          <div className="flex justify-center gap-1 mt-4">
            <div className="w-10 h-1.5 bg-velocity-navy rounded-full" />
            <div className="w-3 h-1.5 bg-velocity-orange rounded-full" />
          </div>
          <p className="text-gray-500 text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Dive into adrenaline-pumping water activities across Zanzibar&apos;s crystal-clear turquoise lagoons.
            From high-speed jet skis to luxury jet cars — make waves on your vacation.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
          {waterSports.map((item, i) => (
            <div
              key={item.name}
              className="animate-on-scroll fade-up w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)] bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1 group"
              data-delay={((i % 3) * 100).toString()}
            >
              <div className="relative h-52 sm:h-56 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width:640px)100vw,(max-width:1024px)50vw,33vw"
                />
                <div className="absolute top-4 right-4 bg-velocity-orange text-white rounded-full px-4 py-1.5 text-sm font-black shadow-lg">
                  ${item.price}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-display font-black text-velocity-navy mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-[13px] leading-relaxed mb-4 line-clamp-3">
                  {item.description}
                </p>

                <div className="space-y-2 mb-5">
                  {item.durations.map((duration, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                      <Clock className="w-3.5 h-3.5 text-velocity-orange flex-shrink-0" />
                      <span>{duration}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => bookActivity(item.name)}
                  className="w-full bg-velocity-orange hover:bg-velocity-orange/90 text-white font-bold py-2.5 rounded-full flex items-center justify-center gap-2 text-sm transition-colors hover:shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book via WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
