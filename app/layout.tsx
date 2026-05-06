import type { Metadata } from 'next'
import { Inter, Playfair_Display, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import CartDrawer from '@/components/cart/CartDrawer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Encanto Pizzaria & Cafeteria | São José dos Campos',
  description:
    'Pizzas artesanais e café gourmet em SJC. Delivery e retirada. Massa napolitana de longa fermentação, ingredientes premium. Peça agora!',
  keywords: 'pizza SJC, pizzaria São José dos Campos, delivery pizza, pizza artesanal, cafeteria SJC',
  authors: [{ name: 'Encanto Pizzaria & Cafeteria' }],
  openGraph: {
    title: 'Encanto Pizzaria & Cafeteria',
    description: 'Pizzas artesanais e café gourmet em São José dos Campos',
    url: 'https://encantopizza.com.br',
    siteName: 'Encanto Pizzaria & Cafeteria',
    locale: 'pt_BR',
    type: 'website',
  },
  other: {
    'schema:type': 'Restaurant',
    'schema:name': 'Encanto Pizzaria & Cafeteria',
    'schema:address': 'Rua Ipiranga, 164 - Vila Ema, São José dos Campos - SP, 12243-400',
    'schema:telephone': '+55 12 98849-4898',
    'schema:openingHours': 'Mo-Su 18:00-00:00',
    'schema:aggregateRating': '5.0',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CartDrawer />
      </body>
    </html>
  )
}
