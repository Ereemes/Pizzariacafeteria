export type ProductCategory =
  | 'pizzas-grandes'
  | 'pizzas-individuais'
  | 'pizzas-doces-grandes'
  | 'pizzas-doces-individuais'
  | 'cafeteria'
  | 'paes-bolos'
  | 'sobremesas'
  | 'bebidas'
  | 'promocoes'

export type ProductSize = 'Grande (35cm)' | 'Individual (25cm)' | 'Para Compartilhar (25cm)' | 'Unidade' | 'Porção'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: ProductCategory
  size?: ProductSize
  image?: string
  badge?: string
  isFeatured?: boolean
  isPromo?: boolean
  tags?: string[]
}

export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  category: ProductCategory
  size?: string
  notes?: string
  image?: string
}

export interface DoisSaboresSelection {
  flavor1: Product
  flavor2: Product
  size: 'grande' | 'individual'
}

export type DeliveryMethod = 'delivery' | 'pickup'

export type PaymentMethod = 'credit-card' | 'pix' | 'cash' | 'card-on-delivery'

export interface Address {
  cep: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
}

export interface OrderItem {
  name: string
  quantity: number
  price: number
  notes?: string
}

export interface Order {
  id: string
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  total: number
  deliveryMethod: DeliveryMethod
  address?: Address
  paymentMethod: PaymentMethod
  changeFor?: number
  observations?: string
  createdAt: Date
  estimatedTime: string
}

export interface CheckoutFormData {
  deliveryMethod: DeliveryMethod
  cep?: string
  street?: string
  number?: string
  complement?: string
  neighborhood?: string
  paymentMethod: PaymentMethod
  changeFor?: string
  observations?: string
}
