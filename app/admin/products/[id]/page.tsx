'use client'

import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createLiveProduct, getLiveProductById, updateLiveProduct, uploadProductImage } from '@/lib/actions/products'
import { categories } from '@/lib/data/products'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { ChevronLeft, Upload, X, Save, Trash2 } from 'lucide-react'
import Image from 'next/image'

export default function ProductEditPage() {
  const { id } = useParams()
  const router = useRouter()
  const isNew = id === 'new'
  
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [product, setProduct] = useState<any>({
    name: '',
    description: '',
    philosophy: '',
    price: 0,
    category: 'tees',
    image_url: '',
    stock: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    featured: false
  })

  useEffect(() => {
    if (!isNew) {
      fetchProduct()
    }
  }, [id])

  const fetchProduct = async () => {
    try {
      const data = await getLiveProductById(id as string)
      setProduct(data)
    } catch (error) {
      console.error('Failed to fetch product:', error)
      router.push('/admin/products')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setSaving(true)
      const url = await uploadProductImage(file)
      setProduct({ ...product, image_url: url })
    } catch (error: any) {
      alert('Failed to upload image: ' + (error.message || 'Unknown error'))
    } finally {
      setSaving(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    
    try {
      if (isNew) {
        await createLiveProduct(product)
      } else {
        await updateLiveProduct(id as string, product)
      }
      router.push('/admin/products')
    } catch (error) {
      alert('Failed to save product.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-ash uppercase tracking-widest text-xs">Loading Tool Details...</div>

  return (
    <div className="max-w-4xl space-y-12 pb-24">
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ash hover:text-brand-red transition-colors"
      >
        <ChevronLeft size={14} /> Back to Inventory
      </button>

      <div className="space-y-4">
        <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">
          {isNew ? 'New Tool' : 'Edit Tool'}
        </h2>
        <h1 className="text-4xl font-black uppercase tracking-tight">
          {isNew ? 'Craft New Item' : product.name}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Col: Info */}
        <div className="space-y-8">
          <Input 
            label="Product Name" 
            value={product.name} 
            onChange={(e) => setProduct({ ...product, name: e.target.value })} 
            required 
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Price (KES)" 
              type="number" 
              value={product.price} 
              onChange={(e) => setProduct({ ...product, price: parseFloat(e.target.value) })} 
              required 
            />
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Category</label>
              <select 
                value={product.category}
                onChange={(e) => setProduct({ ...product, category: e.target.value })}
                className="w-full bg-off-white dark:bg-charcoal text-obsidian dark:text-white border-none px-6 py-4 text-xs uppercase tracking-widest outline-none focus:ring-2 focus:ring-brand-red transition-all"
              >
                {categories.map(cat => cat !== 'all' && (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Description</label>
            <textarea 
              value={product.description}
              onChange={(e) => setProduct({ ...product, description: e.target.value })}
              rows={4}
              className="w-full bg-off-white dark:bg-charcoal text-obsidian dark:text-white border-none px-6 py-4 text-xs uppercase tracking-widest outline-none focus:ring-2 focus:ring-brand-red transition-all resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-ash">The Philosophy</label>
            <textarea 
              value={product.philosophy}
              onChange={(e) => setProduct({ ...product, philosophy: e.target.value })}
              rows={4}
              placeholder="The meaning behind this piece..."
              className="w-full bg-off-white dark:bg-charcoal text-obsidian dark:text-white border-none px-6 py-4 text-xs italic tracking-widest outline-none focus:ring-2 focus:ring-brand-red transition-all resize-none placeholder:text-ash"
            />
          </div>

          <div className="flex items-center gap-8 pt-4">
            <Input 
              label="Stock" 
              type="number" 
              value={product.stock} 
              onChange={(e) => setProduct({ ...product, stock: parseInt(e.target.value) })} 
              className="w-32"
            />
            <label className="flex items-center gap-3 cursor-pointer mt-6">
              <input 
                type="checkbox" 
                checked={product.featured} 
                onChange={(e) => setProduct({ ...product, featured: e.target.checked })}
                className="h-5 w-5 accent-brand-red"
              />
              <span className="text-[10px] font-bold uppercase tracking-widest text-ash">Featured Item</span>
            </label>
          </div>
        </div>

        {/* Right Col: Media */}
        <div className="space-y-8">
          <div className="space-y-4">
            <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Product Media</label>
            <div className="relative aspect-[3/4] bg-off-white dark:bg-obsidian border-2 border-dashed border-ash/20 flex flex-col items-center justify-center overflow-hidden group">
              {product.image_url ? (
                <>
                  <Image src={product.image_url} alt="Preview" fill className="object-cover" />
                  <button 
                    type="button"
                    onClick={() => setProduct({ ...product, image_url: '' })}
                    className="absolute top-4 right-4 bg-obsidian/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={16} />
                  </button>
                </>
              ) : (
                <div className="text-center space-y-4 p-8">
                  <div className="h-16 w-16 bg-ash/10 rounded-full flex items-center justify-center mx-auto">
                    <Upload size={24} className="text-ash" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ash">Upload Primary Image</p>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
              )}
            </div>
            <p className="text-[9px] text-ash uppercase tracking-widest text-center italic">
              Use high-quality lifestyle imagery (Portrait 3:4 ratio recommended)
            </p>
          </div>

          <div className="pt-12 border-t border-off-white dark:border-white/5 flex gap-4">
            <Button type="submit" size="lg" className="flex-grow" isLoading={saving}>
              <Save size={18} className="mr-3" /> {isNew ? 'Create Tool' : 'Save Changes'}
            </Button>
            {!isNew && (
              <Button 
                type="button" 
                variant="outline" 
                className="border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
                onClick={() => { if(confirm('Delete?')) router.push('/admin/products') }}
              >
                <Trash2 size={18} />
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}
