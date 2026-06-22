"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  MapPin,
  Plane,
  MessageSquare,
  Settings,
  LogOut,
  BarChart3,
  FileText,
  LayoutDashboard,
  Compass,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Search,
  Bell,
  Menu,
  X,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import Image from "next/image"

const NAVY = "#091d2b"
const ORANGE = "#f16c20"
const ORANGE_LIGHT = "#fff4ed"
const NAVY_LIGHT = "#e8edf1"

const monthlyRevenue = [
  { month: "Jan", revenue: 28400, bookings: 42 },
  { month: "Feb", revenue: 35200, bookings: 56 },
  { month: "Mar", revenue: 42100, bookings: 64 },
  { month: "Apr", revenue: 38900, bookings: 58 },
  { month: "May", revenue: 48600, bookings: 72 },
  { month: "Jun", revenue: 52300, bookings: 79 },
]

const tourDistribution = [
  { name: "Safari Blue", value: 45, color: ORANGE },
  { name: "Spice Farm", value: 38, color: NAVY },
  { name: "Stone Town", value: 32, color: "#3b82f6" },
  { name: "Dolphin Tour", value: 28, color: "#10b981" },
  { name: "Jozani Forest", value: 22, color: "#8b5cf6" },
]

const recentBookings = [
  { id: "#BK-2401", name: "John Smith", tour: "Safari Blue Trip", date: "2024-06-18", amount: 120, status: "confirmed" },
  { id: "#BK-2402", name: "Maria Garcia", tour: "Spice Farm Tour", date: "2024-06-17", amount: 50, status: "confirmed" },
  { id: "#BK-2403", name: "David Chen", tour: "Stone Town Walking", date: "2024-06-17", amount: 45, status: "pending" },
  { id: "#BK-2404", name: "Emma Wilson", tour: "Dolphin Tour", date: "2024-06-16", amount: 80, status: "confirmed" },
  { id: "#BK-2405", name: "Ahmed Hassan", tour: "Jozani Forest", date: "2024-06-15", amount: 60, status: "cancelled" },
]

const upcomingTours = [
  { name: "Safari Blue Trip", time: "08:00 AM", guests: 12, location: "Fumba" },
  { name: "Spice Farm Tour", time: "10:30 AM", guests: 8, location: "Kidichi" },
  { name: "Stone Town Walking", time: "02:00 PM", guests: 15, location: "Stone Town" },
]

const stats = [
  { label: "Total Bookings", value: "234", change: "+12%", trend: "up", icon: Calendar, color: ORANGE },
  { label: "Revenue", value: "$45,678", change: "+8%", trend: "up", icon: DollarSign, color: NAVY },
  { label: "Active Tours", value: "18", change: "3 today", trend: "up", icon: MapPin, color: "#3b82f6" },
  { label: "New Customers", value: "89", change: "+24%", trend: "up", icon: Users, color: "#10b981" },
]

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Calendar, label: "Bookings" },
  { icon: Users, label: "Customers" },
  { icon: Plane, label: "Tour Packages" },
  { icon: BarChart3, label: "Analytics" },
  { icon: FileText, label: "Reports" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Settings, label: "Settings" },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [adminEmail, setAdminEmail] = useState("")
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const authenticated = localStorage.getItem("admin_authenticated")
    const email = localStorage.getItem("admin_email")

    if (authenticated === "true" && email) {
      setIsAuthenticated(true)
      setAdminEmail(email)
    } else {
      router.push("/admin-login")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("admin_authenticated")
    localStorage.removeItem("admin_email")
    router.push("/admin-login")
  }

  const initials = useMemo(() => {
    return adminEmail
      .split("@")[0]
      .split(".")
      .map((n) => n[0]?.toUpperCase())
      .join("") || "A"
  }, [adminEmail])

  if (!isAuthenticated || !mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#f16c20]/20 border-t-[#f16c20] rounded-full animate-spin" />
          <p className="text-[#091d2b]/70 text-sm font-medium">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#f16c20] flex items-center justify-center">
            <Compass className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-display font-bold text-white text-lg leading-tight">Velocity</h2>
            <p className="text-xs text-white/60">Admin Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {sidebarItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              item.active
                ? "bg-[#f16c20] text-white shadow-lg shadow-[#f16c20]/25"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:bg-red-500/20 hover:text-red-200 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 left-0 z-40 bg-[#091d2b]">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-[#091d2b] shadow-2xl">
            <div className="flex justify-end p-4">
              <button onClick={() => setMobileSidebarOpen(false)} className="text-white/70 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      <div className="flex-1 lg:ml-64">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#091d2b]/10 px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-[#091d2b]/5 text-[#091d2b]"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl font-display font-bold text-[#091d2b]">Dashboard</h1>
                <p className="text-xs sm:text-sm text-[#091d2b]/60">Welcome back, {adminEmail}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:flex items-center relative">
                <Search className="absolute left-3 w-4 h-4 text-[#091d2b]/40" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-9 pr-4 py-2 rounded-lg border border-[#091d2b]/10 text-sm focus:outline-none focus:border-[#f16c20] focus:ring-1 focus:ring-[#f16c20]/20 w-48"
                />
              </div>
              <button className="relative p-2 rounded-lg hover:bg-[#091d2b]/5 text-[#091d2b]">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#f16c20] rounded-full" />
              </button>
              <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-[#091d2b]/10">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-[#091d2b]">Admin User</p>
                  <p className="text-xs text-[#091d2b]/60">Manager</p>
                </div>
                <Avatar className="h-9 w-9 border-2 border-[#f16c20]/20">
                  <AvatarFallback className="bg-[#091d2b] text-white text-sm font-semibold">{initials}</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
            {stats.map((stat) => (
              <Card key={stat.label} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-[#091d2b]/60 font-medium">{stat.label}</p>
                      <p className="text-2xl lg:text-3xl font-bold text-[#091d2b] mt-1">{stat.value}</p>
                      <div className="flex items-center gap-1 mt-2">
                        {stat.trend === "up" ? (
                          <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-red-500" />
                        )}
                        <span className="text-xs font-medium text-emerald-600">{stat.change}</span>
                        <span className="text-xs text-[#091d2b]/40 ml-1">vs last month</span>
                      </div>
                    </div>
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}15` }}
                    >
                      <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            <Card className="lg:col-span-2 border-0 shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-display font-bold text-[#091d2b]">Revenue Overview</CardTitle>
                    <CardDescription className="text-[#091d2b]/50">Monthly revenue & bookings</CardDescription>
                  </div>
                  <Badge variant="secondary" className="bg-[#f16c20]/10 text-[#f16c20] hover:bg-[#f16c20]/20">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +18.2%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyRevenue} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={ORANGE} stopOpacity={0.2} />
                          <stop offset="95%" stopColor={ORANGE} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        tickFormatter={(value) => `$${value / 1000}k`}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "8px",
                          border: "none",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke={ORANGE}
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-display font-bold text-[#091d2b]">Tour Distribution</CardTitle>
                <CardDescription className="text-[#091d2b]/50">Bookings by tour type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={tourDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {tourDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-2">
                  {tourDistribution.map((tour) => (
                    <div key={tour.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: tour.color }} />
                        <span className="text-[#091d2b]/80">{tour.name}</span>
                      </div>
                      <span className="font-semibold text-[#091d2b]">{tour.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bookings & Schedule */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
            <Card className="xl:col-span-2 border-0 shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-display font-bold text-[#091d2b]">Recent Bookings</CardTitle>
                    <CardDescription className="text-[#091d2b]/50">Latest customer reservations</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="border-[#091d2b]/15 text-[#091d2b] hover:bg-[#091d2b]/5">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#091d2b]/10">
                        <th className="text-left py-3 px-2 text-xs font-semibold text-[#091d2b]/60 uppercase tracking-wider">
                          Booking
                        </th>
                        <th className="text-left py-3 px-2 text-xs font-semibold text-[#091d2b]/60 uppercase tracking-wider">
                          Tour
                        </th>
                        <th className="text-left py-3 px-2 text-xs font-semibold text-[#091d2b]/60 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="text-left py-3 px-2 text-xs font-semibold text-[#091d2b]/60 uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="text-left py-3 px-2 text-xs font-semibold text-[#091d2b]/60 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((booking) => (
                        <tr key={booking.id} className="border-b border-[#091d2b]/5 last:border-0 hover:bg-[#091d2b]/[0.02]">
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-[#f16c20]/10 text-[#f16c20] text-xs font-semibold">
                                  {booking.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-[#091d2b] text-sm">{booking.name}</p>
                                <p className="text-xs text-[#091d2b]/50">{booking.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-2 text-sm text-[#091d2b]/80">{booking.tour}</td>
                          <td className="py-3 px-2 text-sm text-[#091d2b]/70">{booking.date}</td>
                          <td className="py-3 px-2 text-sm font-semibold text-[#091d2b]">${booking.amount}</td>
                          <td className="py-3 px-2">
                            <Badge
                              variant="secondary"
                              className={`text-xs capitalize ${
                                booking.status === "confirmed"
                                  ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                                  : booking.status === "pending"
                                    ? "bg-amber-100 text-amber-700 hover:bg-amber-100"
                                    : "bg-red-100 text-red-700 hover:bg-red-100"
                              }`}
                            >
                              {booking.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-display font-bold text-[#091d2b]">Today&apos;s Schedule</CardTitle>
                <CardDescription className="text-[#091d2b]/50">Upcoming departures</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingTours.map((tour, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-[#091d2b]/[0.03] to-transparent border border-[#091d2b]/5"
                  >
                    <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-[#f16c20]/10 text-[#f16c20] shrink-0">
                      <span className="text-xs font-medium opacity-80">TIME</span>
                      <span className="text-xs font-bold">{tour.time.split(" ")[0]}</span>
                      <span className="text-[10px] opacity-80">{tour.time.split(" ")[1]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-[#091d2b] text-sm">{tour.name}</h4>
                      <div className="flex items-center gap-4 mt-1 text-xs text-[#091d2b]/60">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {tour.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {tour.guests} guests
                        </span>
                      </div>
                    </div>
                    <button className="text-[#091d2b]/30 hover:text-[#f16c20]">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                <Button className="w-full bg-[#091d2b] hover:bg-[#0f2a3d] text-white">View Full Calendar</Button>
              </CardContent>
            </Card>
          </div>

          {/* Popular Tours */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-display font-bold text-[#091d2b]">Most Popular Tours This Month</CardTitle>
              <CardDescription className="text-[#091d2b]/50">Top performing packages by bookings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: "Safari Blue Trip", bookings: 45, revenue: "$5,400", image: "/images/tours/safari-blue.jpg" },
                  { name: "Spice Farm Tour", bookings: 38, revenue: "$1,900", image: "/images/tours/spice-farm.jpg" },
                  { name: "Stone Town Walking", bookings: 32, revenue: "$1,600", image: "/images/tours/stone-town.jpg" },
                  { name: "Dolphin Tour", bookings: 28, revenue: "$2,240", image: "/images/tours/dolphin-tour.jpg" },
                ].map((tour, index) => (
                  <div
                    key={index}
                    className="group p-4 rounded-xl border border-[#091d2b]/5 bg-white hover:shadow-md transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-lg bg-[#091d2b]/5 flex items-center justify-center overflow-hidden">
                        <MapPin className="w-6 h-6 text-[#f16c20]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#091d2b] text-sm leading-tight">{tour.name}</h4>
                        <p className="text-xs text-[#091d2b]/50">{tour.bookings} bookings</p>
                      </div>
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs text-[#091d2b]/50">Revenue</p>
                        <p className="text-lg font-bold text-[#f16c20]">{tour.revenue}</p>
                      </div>
                      <div className="w-16 h-1 bg-[#091d2b]/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#f16c20] rounded-full"
                          style={{ width: `${(tour.bookings / 45) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> This is a demonstration admin dashboard. All data shown is sample data for display
              purposes only. No actual booking or customer data is being stored or processed.
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
