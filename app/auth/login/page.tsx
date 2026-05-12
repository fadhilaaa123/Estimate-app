'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) throw error
      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
            `${window.location.origin}/auth/callback`,
        },
      })
      if (error) throw error
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google login gagal')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-brand-blue text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-display text-5xl md:text-6xl mb-4">
            EstiMate
          </h1>
          <p className="text-lg opacity-90">Masuk ke akunmu</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 border-2 border-danger bg-danger/10">
            <p className="text-sm text-danger-foreground">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleEmailLogin} className="space-y-4 mb-6">
          <div>
            <label className="text-label block mb-2">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@gmail.com"
              required
              className="w-full px-4 py-3 border-2 border-white bg-brand-blue text-white placeholder-white/50 text-label"
              disabled={loading}
            />
          </div>

          <div>
            <label className="text-label block mb-2">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 border-2 border-white bg-brand-blue text-white placeholder-white/50 text-label"
              disabled={loading}
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-3 bg-white text-brand-blue border-2 border-white font-bold text-lg hover:bg-white/90 disabled:opacity-50"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px border-t border-white/20"></div>
          <span className="text-label opacity-70">ATAU</span>
          <div className="flex-1 h-px border-t border-white/20"></div>
        </div>

        {/* Google Login */}
        <Button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full px-4 py-3 bg-white text-brand-blue border-2 border-white font-bold text-lg hover:bg-white/90 disabled:opacity-50 mb-6"
        >
          {loading ? 'Memproses...' : 'Masuk dengan Google'}
        </Button>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-sm opacity-80">
            Belum punya akun?{' '}
            <Link href="/auth/sign-up" className="font-bold underline hover:opacity-80">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
