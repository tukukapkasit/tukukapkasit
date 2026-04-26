'use client'

import React, { useEffect, useState } from 'react'
import { getLiveProducts } from '@/lib/actions/products'
import { Package, ShoppingBag, Users, TrendingUp } from 'lucide-react'
import { formatKES } from '@/lib/utils'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalValue: 0,
    activeOrders: 0,
    customers: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const products = await getLiveProducts()
        const totalValue = products?.reduce((sum: number, p: any) => sum + (p.price * p.stock), 0) || 0
        
        setStats({
          totalProducts: products?.length || 0,
          totalValue,
          activeOrders: 0, // Mock for now
          customers: 0    // Mock for now
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const statCards = [
    { name: 'Total Inventory', value: stats.totalProducts, icon: Package, color: 'text-brand-red' },
    { name: 'Inventory Value', value: formatKES(stats.totalValue), icon: TrendingUp, color: 'text-white' },
    { name: 'Active Orders', value: stats.activeOrders, icon: ShoppingBag, color: 'text-silver' },
    { name: 'New Customers', value: stats.customers, icon: Users, color: 'text-ash' },
  ]

  if (loading) return <div className="text-ash uppercase tracking-widest text-xs">Loading Dashboard...</div>

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">Control Center</h2>
        <h1 className="text-4xl font-black uppercase tracking-tight">Overview</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {statCards.map((stat) => (
          <div key={stat.name} className="bg-charcoal p-8 border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <stat.icon size={20} className={stat.color} />
              <span className="text-[8px] font-black uppercase tracking-widest text-ash">Live</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-silver mb-1">{stat.name}</p>
              <p className="text-2xl font-black uppercase tracking-tight text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-charcoal p-12 border border-white/5 space-y-6">
          <h3 className="text-xl font-black uppercase tracking-tight">Recent Activity</h3>
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-widest text-ash italic">No recent activity detected.</p>
          </div>
        </div>
        
        <div className="bg-brand-red p-12 space-y-6 text-white">
          <h3 className="text-xl font-black uppercase tracking-tight">Tukuk ap kasit</h3>
          <p className="text-sm uppercase tracking-widest leading-relaxed opacity-80">
            Welcome to your tools. From here, you control the visual declaration of the movement. Consistency in inventory is consistency in brand.
          </p>
          <div className="pt-4 border-t border-white/20">
            <p className="text-[10px] font-black uppercase tracking-[0.3em]">Status: System Operational</p>
          </div>
        </div>
      </div>
    </div>
  )
}
