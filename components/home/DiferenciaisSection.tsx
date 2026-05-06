'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const diferenciais = [
  {
    emoji: '🍕',
    title: 'Massa Napolitana',
    desc: 'Longa fermentação de 24h, assada na pedra refratária a alta temperatura. Resultado: borda aerada e sabor inigualável.',
  },
  {
    emoji: '☕',
    title: 'Café Gourmet',
    desc: 'Grãos selecionados de origem especial, moídos na hora. Do espresso clássico ao latte cremoso.',
  },
  {
    emoji: '🚀',
    title: 'Entrega Rápida',
    desc: 'Delivery para toda São José dos Campos. Pedidos acompanhados em tempo real pelo WhatsApp.',
  },
]

export default function DiferenciaisSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-encanto-gold font-semibold text-sm uppercase tracking-widest mb-3">
            Por que a Encanto?
          </p>
          <h2 className="section-title">O que nos torna especiais</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {diferenciais.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group text-center p-8 rounded-2xl border border-gray-100 hover:border-encanto-green/20 hover:shadow-card transition-all duration-300"
            >
              <div className="text-5xl mb-5 transform group-hover:scale-110 transition-transform duration-300">
                {d.emoji}
              </div>
              <h3
                className="text-xl font-bold text-encanto-green mb-3"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                {d.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
