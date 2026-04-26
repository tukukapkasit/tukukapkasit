'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Edit, Trash2, ExternalLink, Star } from 'lucide-react'
import { getLiveProducts, deleteLiveProduct, updateLiveProduct } from '@/lib/actions/products'
import { formatKES } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import { thumbImage } from '@/lib/cloudinary'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const data = await getLiveProducts()
      setProducts(data || [])
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this tool? This cannot be undone.')) return
    
    try {
      await deleteLiveProduct(id)
      setProducts(products.filter(p => p.id !== id))
    } catch (error) {
      alert('Failed to delete product.')
    }
  }

  const toggleFeatured = async (id: string, current: boolean) => {
    try {
      await updateLiveProduct(id, { featured: !current })
      setProducts(products.map(p => p.id === id ? { ...p, featured: !current } : p))
    } catch (error) {
      alert('Failed to update featured status.')
    }
  }

  if (loading) {
    return <div className="text-ash uppercase tracking-widest text-xs">Loading Inventory...</div>
  }

  return (
    <div className="space-y-12">
      <div className="flex items-end justify-between">
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">Inventory</h2>
          <h1 className="text-4xl font-black uppercase tracking-tight">Products</h1>
        </div>
        <Link href="/admin/products/new">
          <Button className="flex items-center gap-2">
            <Plus size={18} /> Add New Tool
          </Button>
        </Link>
      </div>

      <div className="bg-white dark:bg-charcoal shadow-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-obsidian text-white border-b border-white/5">
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest">Product</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest">Category</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest">Price</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest">Stock</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-off-white dark:divide-white/5">
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-ash uppercase tracking-widest text-xs">
                  No products found in the database.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="hover:bg-off-white/50 dark:hover:bg-white/5 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="relative h-12 w-10 bg-off-white dark:bg-obsidian overflow-hidden">
                        {product.image_url ? (
                          <Image src={thumbImage(product.image_url)} alt={product.name} fill className="object-cover" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-[8px] font-bold text-ash italic">NO IMG</div>
                        )}
                      </div>
                      <div>
                        <p className="font-bold uppercase tracking-wider text-sm">{product.name}</p>
                        <button 
                          onClick={() => toggleFeatured(product.id, product.featured)}
                          className={`flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest mt-1 ${product.featured ? 'text-brand-red' : 'text-ash'}`}
                        >
                          <Star size={8} fill={product.featured ? 'currentColor' : 'none'} /> 
                          {product.featured ? 'Featured' : 'Mark Featured'}
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="p-6 text-xs font-bold uppercase tracking-widest text-ash">
                    {product.category}
                  </td>
                  <td className="p-6 text-sm font-bold text-brand-red">
                    {formatKES(product.price)}
                  </td>
                  <td className="p-6 text-xs font-bold uppercase tracking-widest">
                    <span className={product.stock < 5 ? 'text-brand-red' : 'text-ash'}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/product/${product.id}`} target="_blank" className="p-2 text-ash hover:text-white transition-colors">
                        <ExternalLink size={16} />
                      </Link>
                      <Link href={`/admin/products/${product.id}`} className="p-2 text-ash hover:text-white transition-colors">
                        <Edit size={16} />
                      </Link>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-2 text-ash hover:text-brand-red transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
