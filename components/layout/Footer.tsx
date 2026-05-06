import Link from 'next/link'
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contato" className="bg-encanto-green text-encanto-cream">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-encanto-gold/20 border border-encanto-gold/40 flex items-center justify-center text-encanto-gold font-bold text-lg">
                E
              </div>
              <div>
                <span
                  className="font-bold text-xl text-white block"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  Encanto
                </span>
                <span className="text-xs text-encanto-gold tracking-widest uppercase">
                  Pizzaria & Cafeteria
                </span>
              </div>
            </div>
            <p className="text-encanto-cream/70 text-sm leading-relaxed max-w-sm">
              Nascemos do amor por reunir pessoas em torno de bons momentos. Pizzas artesanais e
              café especial em São José dos Campos.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com/encanto.pizzaria"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-encanto-cream/10 hover:bg-encanto-gold/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/5512988494898"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-encanto-cream/10 hover:bg-green-500/40 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-encanto-gold mb-4 text-sm uppercase tracking-wider">
              Navegação
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Início' },
                { href: '/cardapio', label: 'Cardápio' },
                { href: '/sobre', label: 'Sobre nós' },
                { href: '/checkout', label: 'Finalizar Pedido' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-encanto-cream/70 hover:text-encanto-cream text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-encanto-gold mb-4 text-sm uppercase tracking-wider">
              Contato
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-encanto-cream/70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-encanto-gold" />
                <span>
                  Rua Ipiranga, 164 – Vila Ema
                  <br />
                  São José dos Campos – SP
                </span>
              </li>
              <li className="flex items-center gap-2 text-sm text-encanto-cream/70">
                <Phone className="w-4 h-4 shrink-0 text-encanto-gold" />
                <a href="tel:+5512988494898" className="hover:text-encanto-cream transition-colors">
                  (12) 98849-4898
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-encanto-cream/70">
                <Clock className="w-4 h-4 shrink-0 text-encanto-gold" />
                <span>Abre às 18h – Delivery e Presencial</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-encanto-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-encanto-cream/40 text-xs">
            © {new Date().getFullYear()} Encanto Pizzaria & Cafeteria. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1 text-encanto-cream/40 text-xs">
            <span className="text-encanto-gold">★★★★★</span>
            <span>5.0 no Google</span>
          </div>
        </div>
      </div>

      {/* WhatsApp CTA strip */}
      <div className="bg-encanto-gold/20 border-t border-encanto-gold/20">
        <div className="container-custom py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-encanto-cream text-sm font-medium">
            Dúvidas? Fale conosco pelo WhatsApp!
          </p>
          <a
            href="https://wa.me/5512988494898?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20fazer%20um%20pedido."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}
