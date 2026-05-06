'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTASection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 bg-encanto-cream overflow-hidden">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative max-w-3xl mx-auto bg-gradient-to-br from-encanto-green to-encanto-greenMid rounded-3xl p-12 md:p-16 overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-encanto-gold/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-encanto-cream/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

          <Sparkles className="w-8 h-8 text-encanto-gold mx-auto mb-4" />

          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            Pronto para se encantar?
          </h2>
          <p className="text-encanto-cream/70 text-lg mb-8 max-w-md mx-auto">
            Escolha suas pizzas favoritas, monte seu pedido e receba em casa com rapidez.
          </p>
          <Link
            href="/cardapio"
            className="inline-flex items-center gap-2 bg-encanto-gold hover:bg-encanto-gold/90 text-white font-bold px-10 py-5 rounded-full text-lg transition-all duration-200 active:scale-95 shadow-xl shadow-black/20"
          >
            Montar Meu Pedido
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-encanto-cream/40 text-xs mt-4">
            Delivery e retirada disponíveis · Abre às 18h
          </p>
        </motion.div>
      </div>
    </section>
  )
}
