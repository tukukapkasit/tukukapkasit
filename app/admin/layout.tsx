'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { LayoutDashboard, ShoppingBag, Users, Settings, LogOut, Package } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        router.push('/auth')
        // Don't set loading false — the redirect is happening, keep spinner until navigation
        return
      }

      setLoading(false)
    }
    checkSession()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian">
        <div className="space-y-4 text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-red border-t-transparent mx-auto" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-ash">Verifying Access...</p>
        </div>
      </div>
    )
  }

  const menuItems = [
    { name: 'Overview',  href: '/admin',            icon: LayoutDashboard },
    { name: 'Products',  href: '/admin/products',   icon: Package },
    { name: 'Orders',    href: '/admin/orders',     icon: ShoppingBag },
    { name: 'Customers', href: '/admin/customers',  icon: Users },
    { name: 'Settings',  href: '/admin/settings',   icon: Settings },
  ]

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-[#111111] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-charcoal text-white flex flex-col fixed inset-y-0 left-0 z-50">
        <div className="p-8 border-b border-white/5">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="h-9 w-11 flex items-center justify-center border border-brand-red">
              <span className="text-2xl font-black text-white font-display -mr-1">T</span>
              <span className="text-2xl font-black text-brand-red font-display">K</span>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Admin</p>
              <p className="text-[8px] font-bold uppercase tracking-widest text-ash">Control Center</p>
            </div>
          </Link>
        </div>

        <nav className="flex-grow p-4 space-y-1 mt-4">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-4 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all',
                  isActive
                    ? 'bg-brand-red text-white'
                    : 'text-silver hover:text-white hover:bg-white/5'
                )}
              >
                <item.icon size={16} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <Link
            href="/"
            className="flex items-center gap-4 px-4 py-3 text-xs font-bold uppercase tracking-widest text-ash hover:text-white hover:bg-white/5 transition-all mb-1"
          >
            ← View Store
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 px-4 py-3 text-xs font-bold uppercase tracking-widest text-brand-red hover:bg-brand-red/10 w-full transition-all"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 min-h-screen p-10 lg:p-14">
        {children}
      </main>
    </div>
  )
}
