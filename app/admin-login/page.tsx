"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock, Mail, Eye, EyeOff, Compass, AlertCircle } from "lucide-react"
import Image from "next/image"

const ADMIN_EMAIL = "admin@velocityzanzibar.com"
const ADMIN_PASSWORD = "Velocity@2026"

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Simple client-side authentication for demo dashboard
    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem("admin_authenticated", "true")
        localStorage.setItem("admin_email", email)
        router.push("/admin")
      } else {
        setError("Invalid email or password. Please try again.")
        setLoading(false)
      }
    }, 600)
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-[#091d2b]">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, #f16c20 0%, transparent 50%), radial-gradient(circle at 75% 75%, #f16c20 0%, transparent 40%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#f16c20]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-[#f16c20]/15 rounded-full blur-3xl pointer-events-none" />

      <Card className="w-full max-w-md relative z-10 border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
        <CardHeader className="space-y-5 text-center pb-8">
          <div className="mx-auto relative">
            <div className="absolute inset-0 bg-[#f16c20]/10 rounded-full blur-xl" />
            <Image
              src="/images/admin-logo.png"
              alt="Velocity Zanzibar Logo"
              width={130}
              height={130}
              className="mx-auto relative z-10 drop-shadow-lg"
              priority
            />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-3xl font-display font-bold text-[#091d2b] flex items-center justify-center gap-2">
              <Compass className="w-7 h-7 text-[#f16c20]" />
              Admin Login
            </CardTitle>
            <p className="text-sm text-[#091d2b]/70">Velocity Zanzibar Tours & Safaris</p>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#091d2b] font-medium">
                Email Address
              </Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#091d2b]/40 group-focus-within:text-[#f16c20] transition-colors" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@velocityzanzibar.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-11 border-[#091d2b]/15 focus:border-[#f16c20] focus:ring-[#f16c20]/20 bg-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#091d2b] font-medium">
                Password
              </Label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#091d2b]/40 group-focus-within:text-[#f16c20] transition-colors" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-11 border-[#091d2b]/15 focus:border-[#f16c20] focus:ring-[#f16c20]/20 bg-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#091d2b]/40 hover:text-[#f16c20] transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm animate-in fade-in slide-in-from-top-1">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-11 bg-[#f16c20] hover:bg-[#d95a18] text-white font-semibold shadow-lg shadow-[#f16c20]/25 transition-all"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                "Sign In to Dashboard"
              )}
            </Button>
          </form>

          <div className="pt-2 text-center">
            <p className="text-xs text-[#091d2b]/50">
              Protected area. Only authorized personnel may access this dashboard.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
