'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import AnimateIn from '@/components/ui/AnimateIn'
import Link from 'next/link'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        router.push('/admin')
      } else {
        const { data, error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: {
              full_name: email.split('@')[0],
            }
          }
        })
        if (error) throw error
        
        // If "Confirm Email" is OFF in Supabase, we get a session immediately
        if (data.session) {
          router.push('/admin')
        } else {
          alert('Account created! Please check your email to verify (or disable verification in Supabase dashboard to login instantly).')
        }
      }
    } catch (error: any) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-obsidian px-6">
      <AnimateIn className="max-w-md w-full space-y-12 bg-charcoal p-12 shadow-2xl border border-white/5">
        <div className="text-center space-y-4">
          <div className="h-16 w-20 flex items-center justify-center border-2 border-brand-red mx-auto">
            <span className="text-4xl font-black text-white font-display -mr-1">T</span>
            <span className="text-4xl font-black text-brand-red font-display">K</span>
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tight">
            {isLogin ? 'Login' : 'Create Account'}
          </h1>
          <p className="text-ash text-[10px] font-bold uppercase tracking-widest">
            {isLogin ? 'Access your tools' : 'Join the movement'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <Input 
            label="Email Address" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            className="bg-obsidian text-white"
          />
          <Input 
            label="Password" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            className="bg-obsidian text-white"
          />
          <Button size="lg" className="w-full" isLoading={loading}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        <div className="text-center space-y-4">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-[10px] font-bold uppercase tracking-widest text-ash hover:text-brand-red transition-colors"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
          <div className="pt-4 border-t border-white/5">
            <Link href="/" className="text-[10px] font-bold uppercase tracking-widest text-silver hover:text-white">
              Back to Store
            </Link>
          </div>
        </div>
      </AnimateIn>
    </div>
  )
}
