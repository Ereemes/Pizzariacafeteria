'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Info } from 'lucide-react'
import { Product } from '@/lib/types'
import { pizzasGrandes, pizzasIndividuais } from '@/lib/data/menu'
import { useCartStore } from '@/lib/store/cartStore'
import { formatCurrency } from '@/lib/utils/formatCurrency'

interface DoisSaboresModalProps {
  isOpen: boolean
  onClose: () => void
  initialProduct?: Product
}

export default function DoisSaboresModal({
  isOpen,
  onClose,
  initialProduct,
}: DoisSaboresModalProps) {
  const sizeOptions = [
    { value: 'grande', label: 'Grande (35cm)', products: pizzasGrandes },
    { value: 'individual', label: 'Individual (25cm)', products: pizzasIndividuais },
  ] as const

  const defaultSize =
    initialProduct?.category === 'pizzas-individuais' ? 'individual' : 'grande'

  const [size, setSize] = useState<'grande' | 'individual'>(defaultSize)
  const [flavor1, setFlavor1] = useState<string>(initialProduct?.id ?? '')
  const [flavor2, setFlavor2] = useState<string>('')

  const { addItem, openCart } = useCartStore()

  useEffect(() => {
    if (!isOpen) return

    setSize(defaultSize)
    setFlavor1(initialProduct?.id ?? '')
    setFlavor2('')
  }, [defaultSize, initialProduct?.id, isOpen])

  const currentProducts =
    size === 'grande' ? pizzasGrandes : pizzasIndividuais

  const p1 = currentProducts.find((p) => p.id === flavor1)
  const p2 = currentProducts.find((p) => p.id === flavor2)

  const finalPrice =
    p1 && p2 ? Math.max(p1.price, p2.price) : p1?.price ?? p2?.price ?? 0

  function handleConfirm() {
    if (!p1 || !p2) return
    const name = `Pizza Meio a Meio: ${p1.name} + ${p2.name}`
    addItem({
      id: `dois-sabores-${Date.now()}`,
      productId: `dois-sabores-${p1.id}-${p2.id}`,
      name,
      price: finalPrice,
      category: p1.category,
      size: size === 'grande' ? 'Grande (35cm)' : 'Individual (25cm)',
      image: p1.image,
    })
    openCart()
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 bg-white rounded-2xl shadow-2xl max-w-lg mx-auto p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2
                  className="text-xl font-bold text-encanto-green"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  Escolha 2 Sabores
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Monte sua pizza meio a meio
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Size selector */}
            <div className="mb-5">
              <label className="text-sm font-semibold text-encanto-dark mb-2 block">
                Tamanho da pizza
              </label>
              <div className="grid grid-cols-2 gap-2">
                {sizeOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setSize(opt.value)
                      setFlavor1('')
                      setFlavor2('')
                    }}
                    className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                      size === opt.value
                        ? 'border-encanto-green bg-encanto-green/5 text-encanto-green'
                        : 'border-gray-200 text-gray-600 hover:border-encanto-green/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Flavor selectors */}
            <div className="space-y-4 mb-5">
              <div>
                <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                  1º Sabor
                </label>
                <select
                  value={flavor1}
                  onChange={(e) => setFlavor1(e.target.value)}
                  className="input-field"
                >
                  <option value="">Selecione o 1º sabor...</option>
                  {currentProducts.map((p) => (
                    <option key={p.id} value={p.id} disabled={p.id === flavor2}>
                      {p.name} – {formatCurrency(p.price)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                  2º Sabor
                </label>
                <select
                  value={flavor2}
                  onChange={(e) => setFlavor2(e.target.value)}
                  className="input-field"
                >
                  <option value="">Selecione o 2º sabor...</option>
                  {currentProducts.map((p) => (
                    <option key={p.id} value={p.id} disabled={p.id === flavor1}>
                      {p.name} – {formatCurrency(p.price)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price info */}
            {p1 && p2 && (
              <div className="bg-encanto-cream rounded-xl p-3 mb-5 flex items-start gap-2">
                <Info className="w-4 h-4 text-encanto-gold shrink-0 mt-0.5" />
                <div className="text-xs text-gray-600">
                  <p>
                    O valor é calculado pelo sabor de maior preço:{' '}
                    <strong className="text-encanto-green">
                      {formatCurrency(finalPrice)}
                    </strong>
                  </p>
                  <p className="text-gray-400 mt-0.5">
                    {p1.name} ({formatCurrency(p1.price)}) + {p2.name} ({formatCurrency(p2.price)})
                  </p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={onClose} className="btn-secondary flex-1 py-3">
                Cancelar
              </button>
              <button
                onClick={handleConfirm}
                disabled={!p1 || !p2}
                className="btn-primary flex-1 py-3 disabled:opacity-50 disabled:pointer-events-none"
              >
                Adicionar – {formatCurrency(finalPrice)}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
