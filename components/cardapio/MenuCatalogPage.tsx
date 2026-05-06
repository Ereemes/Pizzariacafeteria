'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Coffee, ShoppingCart } from 'lucide-react'
import CategoryFilter from '@/components/cardapio/CategoryFilter'
import DoisSaboresModal from '@/components/cardapio/DoisSaboresModal'
import ProductCard from '@/components/cardapio/ProductCard'
import SearchBar from '@/components/cardapio/SearchBar'
import { MenuCategory } from '@/lib/data/menu'
import { Product } from '@/lib/types'
import { useCartStore } from '@/lib/store/cartStore'
import { formatCurrency } from '@/lib/utils/formatCurrency'

interface MenuCatalogPageProps {
  title: string
  subtitle: string
  initialCategory: string
  categories: readonly MenuCategory[]
  products: Product[]
  variant: 'pizzaria' | 'cafeteria'
}

export default function MenuCatalogPage({
  title,
  subtitle,
  initialCategory,
  categories,
  products,
  variant,
}: MenuCatalogPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory)
  const [search, setSearch] = useState('')
  const [doisSaboresOpen, setDoisSaboresOpen] = useState(false)
  const [doisSaboresProduct, setDoisSaboresProduct] = useState<Product | undefined>()
  const { totalItems, totalPrice, openCart } = useCartStore()

  const cartCount = totalItems()
  const cartTotal = totalPrice()
  const isPizzaria = variant === 'pizzaria'
  const currentCategory = categories.find((category) => category.id === activeCategory)

  const displayProducts = useMemo(() => {
    if (search.trim().length > 1) {
      const q = search.toLowerCase()
      return products.filter(
        (product) =>
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q)
      )
    }

    return products.filter((product) => product.category === activeCategory)
  }, [activeCategory, products, search])

  function handleDoisSabores(product: Product) {
    setDoisSaboresProduct(product)
    setDoisSaboresOpen(true)
  }

  return (
    <>
      <div className="pt-20 md:pt-24 bg-encanto-green pb-8">
        <div className="container-custom">
          {isPizzaria ? (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-encanto-gold/20 border border-encanto-gold/30 rounded-xl px-4 py-3 mb-6 flex items-center gap-2 text-sm"
            >
              <span className="text-encanto-gold font-semibold">Oferta</span>
              <span className="text-encanto-cream font-medium">
                Margherita Grande por apenas{' '}
                <strong className="text-encanto-gold">R$ 39,90</strong>
              </span>
              <button
                onClick={() => {
                  setSearch('')
                  setActiveCategory('promocoes')
                }}
                className="ml-auto text-xs text-encanto-gold hover:underline shrink-0"
              >
                Ver oferta
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 border border-encanto-gold/30 rounded-xl px-4 py-3 mb-6 flex items-center gap-3 text-sm"
            >
              <Coffee className="h-4 w-4 text-encanto-gold" />
              <span className="text-encanto-cream font-medium">
                Cafés especiais, pães, bolos e sobremesas para acompanhar seu momento.
              </span>
            </motion.div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1
                className="text-3xl md:text-4xl font-bold text-white mb-1"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                {title}
              </h1>
              <p className="text-encanto-cream/70 text-sm">{subtitle}</p>
            </div>

            <div className="sm:w-64">
              <SearchBar value={search} onChange={setSearch} />
            </div>
          </div>
        </div>
      </div>

      <CategoryFilter
        active={activeCategory}
        items={categories}
        onChange={(id) => {
          setActiveCategory(id)
          setSearch('')
        }}
      />

      <div className="container-custom py-8 pb-32 lg:pb-8">
        {!search && (
          <div className="mb-6">
            <h2
              className="text-xl font-bold text-encanto-dark"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              {currentCategory?.emoji} {currentCategory?.label ?? 'Produtos'}
            </h2>

            {isPizzaria && (activeCategory === 'pizzas-grandes' || activeCategory === 'pizzas-individuais') && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-encanto-gold/35 bg-white shadow-card">
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-encanto-gold text-base font-black text-white shadow-lg shadow-encanto-gold/20">
                      1/2
                    </div>
                    <div>
                      <p className="text-base font-bold text-encanto-green">
                        Monte sua pizza com 2 sabores
                      </p>
                      <p className="text-sm text-gray-500">
                        Escolha dois sabores na mesma pizza. O valor fica pelo sabor de maior preço.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setDoisSaboresProduct(undefined)
                      setDoisSaboresOpen(true)
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-encanto-gold px-5 py-3 text-sm font-bold text-white transition-all hover:bg-encanto-gold/90 active:scale-95 focus:outline-none focus:ring-2 focus:ring-encanto-gold focus:ring-offset-2"
                  >
                    Escolher 2 sabores
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {isPizzaria && activeCategory === 'pizzas-doces-grandes' && (
              <p className="text-xs text-gray-500 mt-1">
                Pedido com 2 sabores: valor calculado pelo sabor de maior preço.
              </p>
            )}
          </div>
        )}

        {search && (
          <p className="text-sm text-gray-500 mb-6">
            {displayProducts.length} resultado{displayProducts.length !== 1 ? 's' : ''} para &quot;
            {search}&quot;
          </p>
        )}

        {displayProducts.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="font-semibold">Nenhum item encontrado</p>
            <p className="text-sm mt-1">Tente outro termo ou navegue pelas categorias</p>
          </div>
        ) : (
          <motion.div
            key={activeCategory + search}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onDoisSabores={isPizzaria ? handleDoisSabores : undefined}
              />
            ))}
          </motion.div>
        )}
      </div>

      {cartCount > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/95 backdrop-blur-sm border-t border-gray-100 shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <button
              onClick={openCart}
              className="flex-1 flex items-center justify-between bg-encanto-green text-encanto-cream px-5 py-3.5 rounded-full font-semibold"
            >
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                <span className="text-sm">{cartCount} {cartCount === 1 ? 'item' : 'itens'}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold">{formatCurrency(cartTotal)}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
            <Link
              href="/checkout"
              className="shrink-0 bg-encanto-gold text-white px-4 py-3.5 rounded-full text-sm font-bold"
            >
              Pagar
            </Link>
          </div>
        </motion.div>
      )}

      {isPizzaria && (
        <DoisSaboresModal
          isOpen={doisSaboresOpen}
          onClose={() => setDoisSaboresOpen(false)}
          initialProduct={doisSaboresProduct}
        />
      )}
    </>
  )
}
