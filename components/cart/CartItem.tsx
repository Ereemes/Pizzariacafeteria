'use client'

import { motion } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import Image from 'next/image'
import { CartItem } from '@/lib/types'
import { useCartStore } from '@/lib/store/cartStore'
import { formatCurrency } from '@/lib/utils/formatCurrency'

interface CartItemRowProps {
  item: CartItem
}

export default function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex gap-3 items-start bg-encanto-cream/30 rounded-xl p-3"
    >
      {/* Image */}
      <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-encanto-green/10">
        {item.image ? (
          <Image src={item.image} alt={item.name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-2xl">🍕</div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-encanto-dark truncate">{item.name}</p>
        {item.size && <p className="text-xs text-gray-400">{item.size}</p>}
        {item.notes && (
          <p className="text-xs text-gray-400 italic truncate">Obs: {item.notes}</p>
        )}
        <p className="text-sm font-bold text-encanto-green mt-1">
          {formatCurrency(item.price * item.quantity)}
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <button
          onClick={() => removeItem(item.id)}
          className="text-red-300 hover:text-red-500 transition-colors"
          aria-label="Remover item"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-6 h-6 rounded-full bg-encanto-green/10 hover:bg-encanto-green hover:text-white text-encanto-green flex items-center justify-center transition-colors"
            aria-label="Diminuir"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="w-5 text-center text-sm font-semibold text-encanto-dark">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-6 h-6 rounded-full bg-encanto-green hover:bg-encanto-greenMid text-white flex items-center justify-center transition-colors"
            aria-label="Aumentar"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
