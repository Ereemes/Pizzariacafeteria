'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function SobreSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-20 bg-white overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-80 md:h-[480px] rounded-2xl overflow-hidden">
              <Image
                src="https://placehold.co/600x480/1B4332/F5EDD6?text=Encanto+Ambiente"
                alt="Ambiente da Encanto Pizzaria"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-encanto-gold text-white px-5 py-3 rounded-2xl shadow-lg">
              <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                5.0 ⭐
              </div>
              <div className="text-xs opacity-90">no Google</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-encanto-gold font-semibold text-sm uppercase tracking-widest mb-3">
              Nossa história
            </p>
            <h2 className="section-title mb-6">
              Nascemos do amor por{' '}
              <span className="italic text-encanto-gold">reunir pessoas</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              A Encanto nasceu do amor por reunir pessoas em torno de bons momentos. Unindo o sabor
              artesanal da pizzaria com o aconchego de uma cafeteria, criamos um espaço onde cada
              detalhe é pensado para encantar.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Do primeiro café do dia à última fatia de pizza da noite. Mais do que servir, queremos
              proporcionar experiências que aquecem o coração.
            </p>
            <Link href="/sobre" className="btn-secondary inline-flex gap-2">
              Conheça nossa história
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
