'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { Product } from '@/lib/types'
import { useCartStore } from '@/lib/store/cartStore'
import { formatCurrency } from '@/lib/utils/formatCurrency'

interface ProductCardProps {
  product: Product
  onDoisSabores?: (product: Product) => void
}

export default function ProductCard({ product, onDoisSabores }: ProductCardProps) {
  const [adding, setAdding] = useState(false)
  const { items, addItem, updateQuantity } = useCartStore()

  const cartItem = items.find((i) => i.productId === product.id)
  const quantity = cartItem?.quantity ?? 0

  const isPizza =
    product.category === 'pizzas-grandes' || product.category === 'pizzas-individuais'

  function handleAdd() {
    setAdding(true)
    setTimeout(() => setAdding(false), 300)

    addItem({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      size: product.size,
      image: product.image,
    })
  }

  function handleIncrease() {
    if (cartItem) updateQuantity(cartItem.id, cartItem.quantity + 1)
  }

  function handleDecrease() {
    if (cartItem) updateQuantity(cartItem.id, cartItem.quantity - 1)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="card overflow-hidden flex flex-col group"
    >
      {/* Image */}
      <div className="relative h-44 bg-encanto-green/10 overflow-hidden">
        <Image
          src={product.image ?? `https://placehold.co/400x300/1B4332/F5EDD6?text=${encodeURIComponent(product.name)}`}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Badges overlay */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {product.isPromo && (
            <span className="badge-promo text-[10px]">🔥 Oferta</span>
          )}
          {product.badge && !product.isPromo && (
            <span className="badge-gold text-[10px]">{product.badge}</span>
          )}
        </div>
        {product.size && (
          <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full">
            {product.size}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3
          className="font-semibold text-encanto-dark leading-tight"
          style={{ fontFamily: 'var(--font-playfair), serif' }}
        >
          {product.name}
        </h3>
        {product.description && (
          <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        )}

        {isPizza && onDoisSabores && (
          <button
            onClick={() => onDoisSabores(product)}
            className="mt-4 w-full overflow-hidden rounded-xl border border-encanto-gold/45 bg-encanto-gold/10 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-encanto-gold hover:bg-encanto-gold/15 hover:shadow-md hover:shadow-encanto-gold/10 focus:outline-none focus:ring-2 focus:ring-encanto-gold focus:ring-offset-2"
            title="Montar pizza com 2 sabores"
          >
            <span className="flex items-center gap-3 px-3 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-encanto-gold text-sm font-black text-white">
                1/2
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-encanto-green">
                  Monte com 2 sabores
                </span>
                <span className="block text-[11px] font-medium text-gray-500">
                  Escolha meio a meio pelo maior valor
                </span>
              </span>
            </span>
          </button>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <span
            className="text-lg font-bold text-encanto-green"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            {formatCurrency(product.price)}
          </span>

          {/* Add / Quantity controls */}
          {quantity === 0 ? (
            <div className="flex gap-1">
              <motion.button
                onClick={handleAdd}
                animate={adding ? { scale: [1, 0.9, 1] } : {}}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-1.5 bg-encanto-green hover:bg-encanto-greenMid text-encanto-cream text-sm font-semibold px-4 py-2 rounded-full transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Adicionar
              </motion.button>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-encanto-green rounded-full px-2 py-1">
              <button
                onClick={handleDecrease}
                className="w-6 h-6 flex items-center justify-center text-encanto-cream hover:opacity-80 transition-opacity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-encanto-cream font-bold text-sm w-5 text-center">
                {quantity}
              </span>
              <button
                onClick={handleIncrease}
                className="w-6 h-6 flex items-center justify-center text-encanto-cream hover:opacity-80 transition-opacity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
