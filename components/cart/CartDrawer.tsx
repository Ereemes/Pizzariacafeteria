'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { formatCurrency } from '@/lib/utils/formatCurrency'
import CartItemRow from './CartItem'

export default function CartDrawer() {
  const { isOpen, closeCart, items, totalPrice, clearCart } = useCartStore()
  const total = totalPrice()

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer – desktop: slide from right; mobile: slide from bottom */}
          <motion.aside
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full sm:w-96 z-50 bg-white flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-encanto-green" />
                <h2
                  className="text-lg font-bold text-encanto-green"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  Seu Carrinho
                </h2>
                {items.length > 0 && (
                  <span className="bg-encanto-gold/20 text-encanto-gold text-xs font-bold px-2 py-0.5 rounded-full">
                    {items.reduce((s, i) => s + i.quantity, 0)} itens
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Fechar carrinho"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Items list */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-5 py-10 text-center">
                <div className="w-20 h-20 rounded-full bg-encanto-cream flex items-center justify-center text-4xl">
                  🍕
                </div>
                <div>
                  <p className="font-semibold text-encanto-dark text-lg">Carrinho vazio</p>
                  <p className="text-gray-500 text-sm mt-1">
                    Adicione itens do cardápio para começar
                  </p>
                </div>
                <button onClick={closeCart} className="btn-primary text-sm">
                  <Link href="/cardapio">Ver Cardápio</Link>
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto cart-scroll px-5 py-3 space-y-3">
                  {items.map((item) => (
                    <CartItemRow key={item.id} item={item} />
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 px-5 py-4 space-y-4 bg-white">
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <button
                      onClick={clearCart}
                      className="flex items-center gap-1 text-red-400 hover:text-red-500 transition-colors text-xs"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Limpar carrinho
                    </button>
                    <span>Subtotal</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-encanto-dark text-lg">Total</span>
                    <span
                      className="font-bold text-encanto-green text-xl"
                      style={{ fontFamily: 'var(--font-playfair), serif' }}
                    >
                      {formatCurrency(total)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">
                    Taxa de entrega calculada no checkout
                  </p>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="btn-primary w-full justify-center py-3.5 text-base"
                  >
                    Finalizar Pedido
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={closeCart}
                    className="w-full text-sm text-gray-500 hover:text-encanto-green transition-colors py-2"
                  >
                    Continuar Comprando
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
