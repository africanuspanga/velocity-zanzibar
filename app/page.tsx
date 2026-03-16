import type { Metadata } from "next"
import HomePageClient from "./HomePageClient"

export const metadata: Metadata = {
  title: "Velocity Zanzibar Tours & Safaris - Premium Zanzibar Taxi, Tours & Tanzania Safari",
  description:
    "Book Zanzibar taxi for your ride. Reliable, flawless, timely, convenient, and friendly airport taxis. Velocity Zanzibar Tours & Safaris - your trusted partner for seamless travel experiences in Zanzibar and Tanzania.",
  keywords:
    "Zanzibar taxi, Zanzibar tours, Tanzania safari, airport transfer Zanzibar, Stone Town tours, Safari Blue, Kilimanjaro climbing, Velocity Zanzibar",
  openGraph: {
    title: "Velocity Zanzibar Tours & Safaris - Your Gateway to East African Adventures",
    description:
      "Book Zanzibar taxi, premium tours, authentic experiences, and unforgettable adventures in Zanzibar, Tanzania, and Mount Kilimanjaro.",
    url: "https://www.velocityzanzibar.com",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Zanzibar Beach Paradise",
      },
    ],
  },
  alternates: {
    canonical: "https://www.velocityzanzibar.com",
  },
}

export default function HomePage() {
  return <HomePageClient />
}
