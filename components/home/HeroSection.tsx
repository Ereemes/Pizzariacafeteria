'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Bike, Heart, Leaf, Moon, Store, Sun } from 'lucide-react'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

const bottomFeatures = [
  {
    icon: Leaf,
    title: 'Ingredientes selecionados',
    text: 'Sempre frescos e de qualidade',
  },
  {
    icon: Heart,
    title: 'Feito com amor',
    text: 'Em cada detalhe, em cada sabor',
  },
  {
    icon: Bike,
    title: 'Delivery rápido',
    text: 'Mais agilidade no seu pedido',
  },
  {
    icon: Store,
    title: 'Presencial em São José dos Campos',
    text: 'Ambientes pensados para você',
  },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020b07] text-white">
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-[34%_32%_34%]">
        <div
          className="hidden bg-cover bg-center lg:block"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85')",
          }}
        />
        <div className="bg-[radial-gradient(circle_at_center,rgba(27,67,50,0.78),#020b07_68%)]" />
        <div
          className="hidden bg-cover bg-center lg:block"
          style={{ backgroundImage: "url('/home-hero.png')" }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/70" />
      <div className="absolute left-[34%] top-0 hidden h-full w-px bg-encanto-gold/20 lg:block" />
      <div className="absolute right-[34%] top-0 hidden h-full w-px bg-encanto-gold/20 lg:block" />

      <div
        className="absolute inset-0 bg-cover bg-center opacity-45 lg:hidden"
        style={{ backgroundImage: "url('/home-hero.png')" }}
      />
      <div className="absolute inset-0 bg-[#020b07]/72 lg:hidden" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen px-4 pb-28 pt-28 sm:px-6 md:pt-32 lg:px-12"
      >
        <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-[1700px] grid-cols-1 items-center lg:grid-cols-[34%_32%_34%]">
          <motion.div variants={item} className="hidden self-end pb-24 lg:block">
            <div className="ml-12 max-w-[280px] rounded-3xl border border-encanto-gold/35 bg-encanto-green/82 p-7 shadow-2xl shadow-black/35 backdrop-blur-md">
              <Sun className="mb-4 h-9 w-9 text-encanto-gold" strokeWidth={1.5} />
              <p className="mb-4 text-sm font-black uppercase tracking-wide text-encanto-gold">
                Café à tarde
              </p>
              <p className="text-sm leading-relaxed text-encanto-cream/88">
                Ambientes acolhedores, cafés especiais e doces artesanais para tornar sua tarde leve.
              </p>
              <p className="mt-6 text-sm font-medium text-encanto-gold">Das 14h às 18h</p>
            </div>
          </motion.div>

          <div className="mx-auto max-w-xl text-center">
            <motion.div variants={item} className="mb-8 flex flex-col items-center">
              <div className="mb-5 h-10 w-px bg-encanto-gold/45" />
              <div className="flex w-full max-w-xs items-center gap-4 text-encanto-gold/60">
                <span className="h-px flex-1 bg-encanto-gold/35" />
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-encanto-gold/45 font-playfair text-4xl font-bold text-encanto-gold">
                  E
                </span>
                <span className="h-px flex-1 bg-encanto-gold/35" />
              </div>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-playfair text-5xl font-semibold leading-[1.02] text-encanto-cream sm:text-6xl md:text-7xl"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              Duas
              <br />
              experiências,
              <span className="mt-2 block font-cormorant text-5xl font-semibold italic text-encanto-gold sm:text-6xl md:text-7xl">
                um só encanto.
              </span>
            </motion.h1>

            <motion.div variants={item} className="mx-auto my-8 h-px w-12 bg-encanto-gold" />

            <motion.p
              variants={item}
              className="mx-auto max-w-sm text-base leading-relaxed text-encanto-cream/86 md:text-lg"
            >
              No Encanto, cada momento tem seu sabor. Café à tarde. Pizzaria à noite. Sempre com o
              mesmo cuidado, sempre inesquecível.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/cardapio"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-encanto-gold px-8 py-4 text-sm font-bold text-white shadow-lg shadow-encanto-gold/25 transition-all hover:bg-[#d8aa4a] active:scale-95"
              >
                Ver Cardápio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cardapio"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-encanto-cream/45 bg-black/15 px-8 py-4 text-sm font-bold text-encanto-cream backdrop-blur-sm transition-all hover:bg-encanto-cream/10 active:scale-95"
              >
                Fazer Pedido
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div variants={item} className="mx-auto mt-8 hidden h-10 w-px bg-encanto-gold/45 lg:block" />
          </div>

          <motion.div variants={item} className="hidden self-end justify-self-end pb-24 lg:block">
            <div className="mr-8 max-w-[280px] rounded-3xl border border-encanto-gold/35 bg-encanto-green/82 p-7 shadow-2xl shadow-black/35 backdrop-blur-md">
              <Moon className="mb-4 h-9 w-9 text-encanto-gold" strokeWidth={1.5} />
              <p className="mb-4 text-sm font-black uppercase tracking-wide text-encanto-gold">
                Pizzaria à noite
              </p>
              <p className="text-sm leading-relaxed text-encanto-cream/88">
                Pizzas artesanais de massa napolitana, feitas com ingredientes selecionados.
              </p>
              <p className="mt-6 text-sm font-medium text-encanto-gold">Das 18h às 23h</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="absolute bottom-5 left-4 right-4 hidden overflow-hidden rounded-3xl border border-encanto-gold/35 bg-encanto-green/80 shadow-2xl shadow-black/40 backdrop-blur-md md:block lg:left-[23%] lg:right-[23%]"
        >
          <div className="grid grid-cols-4">
            {bottomFeatures.map(({ icon: Icon, title, text }, index) => (
              <div
                key={title}
                className={`flex items-center gap-4 px-7 py-5 ${
                  index > 0 ? 'border-l border-encanto-gold/25' : ''
                }`}
              >
                <Icon className="h-9 w-9 shrink-0 text-encanto-gold" strokeWidth={1.5} />
                <div>
                  <p className="text-[12px] font-black uppercase leading-tight text-encanto-cream">
                    {title}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-encanto-cream/78">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
