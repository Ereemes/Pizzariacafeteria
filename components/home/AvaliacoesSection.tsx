'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'

const avaliacoes = [
  {
    name: 'Marina S.',
    avatar: 'M',
    rating: 5,
    text: 'Simplesmente perfeito! A massa napolitana é levíssima, ingredientes fresquíssimos. O ambiente é super aconchegante e o café do final ficou a cereja do bolo. Já virei cliente fiel!',
    date: 'há 2 semanas',
  },
  {
    name: 'Carlos R.',
    avatar: 'C',
    rating: 5,
    text: 'Pedi o delivery e chegou rapidíssimo e quente. A pizza Parma é uma obra de arte – o presunto de Parma com rúcula fresca e grana padano é de dar água na boca. 10/10!',
    date: 'há 1 mês',
  },
  {
    name: 'Beatriz T.',
    avatar: 'B',
    rating: 5,
    text: 'Que cafeteria incrível! O cappuccino cremoso é o melhor que já tomei em SJC. Junto com o croissant recheado foi o café da manhã perfeito. Muito caprichado em tudo!',
    date: 'há 3 semanas',
  },
]

export default function AvaliacoesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-20 bg-encanto-green overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-encanto-gold/20 text-encanto-gold px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Star className="w-4 h-4 fill-encanto-gold text-encanto-gold" />
            5.0 no Google – Avaliação perfeita
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-white"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            O que nossos clientes dizem
          </h2>
          <p className="text-encanto-cream/60 mt-2">
            Centenas de avaliações 5 estrelas em São José dos Campos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {avaliacoes.map((av, i) => (
            <motion.div
              key={av.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: av.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-encanto-gold text-encanto-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-encanto-cream/85 text-sm leading-relaxed mb-4 italic">
                &quot;{av.text}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-encanto-gold/30 text-encanto-gold font-bold text-sm flex items-center justify-center">
                  {av.avatar}
                </div>
                <div>
                  <p className="text-encanto-cream text-sm font-semibold">{av.name}</p>
                  <p className="text-encanto-cream/40 text-xs">{av.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
