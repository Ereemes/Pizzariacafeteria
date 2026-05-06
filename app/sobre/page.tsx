import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Phone, Clock, ExternalLink, ArrowRight } from 'lucide-react'

export default function SobrePage() {
  const photos = [
    { src: 'https://placehold.co/600x400/1B4332/F5EDD6?text=Ambiente+1', alt: 'Ambiente 1' },
    { src: 'https://placehold.co/600x400/2D6A4F/F5EDD6?text=Pizza+Artesanal', alt: 'Pizza artesanal' },
    { src: 'https://placehold.co/600x400/1B4332/F5EDD6?text=Cafeteria', alt: 'Cafeteria' },
    { src: 'https://placehold.co/600x400/2D6A4F/F5EDD6?text=Ingredientes', alt: 'Ingredientes frescos' },
    { src: 'https://placehold.co/600x400/1B4332/F5EDD6?text=Forno+a+Pedra', alt: 'Forno a pedra' },
    { src: 'https://placehold.co/600x400/C8963E/FFFFFF?text=Café+Gourmet', alt: 'Café gourmet' },
  ]

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <div className="relative h-72 md:h-96 bg-encanto-green overflow-hidden">
        <Image
          src="https://placehold.co/1920x600/1B4332/2D6A4F?text=Encanto+Pizzaria+e+Cafeteria"
          alt="Encanto Pizzaria"
          fill
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-encanto-gold text-sm font-semibold uppercase tracking-widest mb-3">
            Nossa história
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold text-white max-w-2xl"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            Sobre a Encanto
          </h1>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container-custom max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-encanto-gold font-semibold text-sm uppercase tracking-widest mb-3">
                Quem somos
              </p>
              <h2
                className="text-3xl font-bold text-encanto-green mb-6"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Nascemos do amor por reunir pessoas
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  A Encanto nasceu do amor por reunir pessoas em torno de bons momentos. Unindo o
                  sabor artesanal da pizzaria com o aconchego de uma cafeteria, criamos um espaço
                  onde cada detalhe é pensado para encantar.
                </p>
                <p>
                  Do primeiro café do dia à última fatia de pizza da noite. Mais do que servir,
                  queremos proporcionar experiências que aquecem o coração.
                </p>
                <p>
                  Nossa massa napolitana passa por 24 horas de fermentação lenta, resultando em uma
                  base leve, aerada e de sabor incomparável. Cada ingrediente é cuidadosamente
                  selecionado para garantir o máximo de qualidade em cada pedaço.
                </p>
              </div>
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden">
              <Image
                src="https://placehold.co/600x480/1B4332/F5EDD6?text=Nossa+Historia"
                alt="Nossa história"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nossa proposta */}
      <section className="py-16 bg-encanto-cream">
        <div className="container-custom max-w-4xl">
          <h2
            className="section-title text-center mb-10"
          >
            Nossa Proposta
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-card">
              <div className="text-4xl mb-4">🍕</div>
              <h3
                className="text-xl font-bold text-encanto-green mb-3"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Pizzaria Artesanal
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Massa napolitana de longa fermentação, assada em forno a pedra. Ingredientes frescos
                e de origem selecionada. Cada pizza é uma obra artesanal feita com amor.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-card">
              <div className="text-4xl mb-4">☕</div>
              <h3
                className="text-xl font-bold text-encanto-green mb-3"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Cafeteria Aconchegante
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Grãos especiais selecionados, moídos na hora para cada preparo. Do espresso clássico
                ao cappuccino cremoso, nosso café é um momento de prazer em cada gole.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="section-title text-center mb-8">Nossa Galeria</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {photos.map((photo, i) => (
              <div key={i} className="relative h-44 md:h-56 rounded-xl overflow-hidden group">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-encanto-cream">
        <div className="container-custom max-w-4xl">
          <h2 className="section-title text-center mb-8">Venha nos Visitar</h2>

          {/* Map embed */}
          <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-card mb-8">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.5!2d-45.9!3d-23.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRua+Ipiranga+164+Vila+Ema+São+José+dos+Campos!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Encanto Pizzaria"
            />
          </div>

          {/* Contact info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl p-5 shadow-card text-center">
              <MapPin className="w-6 h-6 text-encanto-gold mx-auto mb-2" />
              <p className="font-semibold text-encanto-dark text-sm">Endereço</p>
              <p className="text-gray-600 text-xs mt-1">
                Rua Ipiranga, 164<br />Vila Ema – SJC/SP
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-card text-center">
              <Clock className="w-6 h-6 text-encanto-gold mx-auto mb-2" />
              <p className="font-semibold text-encanto-dark text-sm">Horário</p>
              <p className="text-gray-600 text-xs mt-1">
                Segunda a Domingo<br />A partir das 18h
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-card text-center">
              <Phone className="w-6 h-6 text-encanto-gold mx-auto mb-2" />
              <p className="font-semibold text-encanto-dark text-sm">Contato</p>
              <a
                href="tel:+5512988494898"
                className="text-gray-600 text-xs mt-1 hover:text-encanto-green transition-colors block"
              >
                (12) 98849-4898
              </a>
              <a
                href="https://instagram.com/encanto.pizzaria"
                className="text-gray-600 text-xs hover:text-encanto-green transition-colors flex items-center justify-center gap-1 mt-1"
              >
                <ExternalLink className="w-3 h-3" />
                @encanto.pizzaria
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link href="/cardapio" className="btn-primary inline-flex gap-2">
              Fazer um Pedido
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
