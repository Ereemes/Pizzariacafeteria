'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, ShoppingCart, X } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/cardapio', label: 'Cardápio' },
  { href: '/cafeteria', label: 'Cafeteria' },
  { href: '/cardapio', label: 'Pizzaria' },
  { href: '/sobre', label: 'Sobre' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartBounce, setCartBounce] = useState(false)
  const pathname = usePathname()
  const { toggleCart, totalItems } = useCartStore()
  const itemCount = totalItems()
  const isTransparent = pathname === '/' && !scrolled

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (itemCount > 0) {
      setCartBounce(true)
      const t = setTimeout(() => setCartBounce(false), 400)
      return () => clearTimeout(t)
    }
  }, [itemCount])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isTransparent ? 'bg-black/5' : 'bg-white/95 shadow-md backdrop-blur-sm'
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-12">
        <div className="flex h-20 items-center justify-between md:h-24">
          <Link href="/" className="group flex items-center gap-3">
            <span className="hidden text-encanto-gold/70 md:block">❧</span>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full font-playfair text-3xl font-bold transition-transform group-hover:scale-105 md:h-14 md:w-14 md:text-4xl ${
                isTransparent
                  ? 'bg-encanto-cream text-black shadow-[0_0_0_1px_rgba(200,150,62,0.35)]'
                  : 'bg-encanto-green text-encanto-cream'
              }`}
            >
              E
            </div>
            <div>
              <span
                className={`block font-playfair text-3xl font-bold leading-none transition-colors md:text-4xl ${
                  isTransparent ? 'text-encanto-cream' : 'text-encanto-green'
                }`}
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Encanto
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-encanto-gold md:text-xs">
                Pizzaria & Cafeteria
              </span>
            </div>
            <span className="hidden text-encanto-gold/70 md:block">❧</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex xl:gap-10">
            {navLinks.map((link, index) => {
              const active =
                pathname === link.href && (link.label !== 'Pizzaria' || pathname === '/cardapio')

              return (
                <Link
                  key={`${link.href}-${link.label}-${index}`}
                  href={link.href}
                  className={`relative text-base font-medium transition-colors duration-200 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-encanto-gold after:transition-all after:duration-200 hover:after:w-full ${
                    active
                      ? `${isTransparent ? 'text-encanto-gold' : 'text-encanto-green'} after:w-full`
                      : isTransparent
                        ? 'text-encanto-cream/86 hover:text-encanto-cream'
                        : 'text-gray-600 hover:text-encanto-green'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleCart}
              aria-label="Abrir carrinho"
              className={`relative rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                isTransparent
                  ? 'hover:bg-encanto-cream/10 focus:ring-encanto-cream focus:ring-offset-encanto-green'
                  : 'hover:bg-encanto-green/10 focus:ring-encanto-green focus:ring-offset-white'
              }`}
            >
              <motion.div
                animate={cartBounce ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                <ShoppingCart
                  className={`h-7 w-7 transition-colors ${
                    isTransparent ? 'text-encanto-cream' : 'text-encanto-green'
                  }`}
                />
              </motion.div>
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-encanto-gold text-[10px] font-bold text-white ring-2 ${
                      isTransparent ? 'ring-encanto-green' : 'ring-white'
                    }`}
                  >
                    {itemCount > 9 ? '9+' : itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <Link
              href="/cardapio"
              className={`hidden items-center justify-center rounded-full px-8 py-3 text-sm font-bold transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 md:inline-flex ${
                isTransparent
                  ? 'bg-encanto-gold text-white shadow-lg shadow-encanto-gold/25 hover:bg-encanto-gold/90 focus:ring-encanto-gold focus:ring-offset-encanto-green'
                  : 'bg-encanto-green text-encanto-cream hover:bg-encanto-greenMid focus:ring-encanto-green focus:ring-offset-white'
              }`}
            >
              Fazer Pedido
            </Link>

            <button
              className={`rounded-full p-2 transition-colors lg:hidden ${
                isTransparent ? 'hover:bg-encanto-cream/10' : 'hover:bg-encanto-green/10'
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? (
                <X className={`h-6 w-6 ${isTransparent ? 'text-encanto-cream' : 'text-encanto-green'}`} />
              ) : (
                <Menu className={`h-6 w-6 ${isTransparent ? 'text-encanto-cream' : 'text-encanto-green'}`} />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gray-100 bg-white lg:hidden"
          >
            <nav className="container-custom flex flex-col gap-1 py-4">
              {navLinks.map((link, index) => (
                <Link
                  key={`${link.href}-${link.label}-mobile-${index}`}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-encanto-green/10 text-encanto-green'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/cardapio"
                onClick={() => setMobileOpen(false)}
                className="mt-2 btn-primary text-center text-sm"
              >
                Fazer Pedido
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
