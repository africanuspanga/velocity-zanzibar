import type { Metadata } from "next"
import ContactClientPage from "./ContactClientPage"

export const metadata: Metadata = {
  title: "Contact Us - Book Your Zanzibar Tour or Tanzania Safari | Velocity Zanzibar",
  description:
    "Contact Velocity Zanzibar Tours & Safaris in Stone Town, Zanzibar. WhatsApp: +255 682 025 257, Call: +255 682 025 257. Available 24/7 for tour bookings, airport transfers, and travel planning.",
  keywords:
    "contact Zanzibar tours, book Tanzania safari, Stone Town Zanzibar, Zanzibar travel agency, tour booking, safari inquiry, airport transfer booking",
  openGraph: {
    title: "Contact Velocity Zanzibar Tours & Safaris",
    description: "Get in touch to plan your perfect East African adventure. Based in Stone Town, Zanzibar, Tanzania.",
    url: "https://www.velocityzanzibar.com/contact",
  },
  alternates: {
    canonical: "https://www.velocityzanzibar.com/contact",
  },
}

export default function ContactPage() {
  return <ContactClientPage />
}
