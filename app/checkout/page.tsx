'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  CreditCard,
  Banknote,
  Smartphone,
  Package,
  Check,
  Loader2,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/lib/store/cartStore'
import { formatCurrency } from '@/lib/utils/formatCurrency'
import { calculateDeliveryFee } from '@/lib/utils/calculateDeliveryFee'
import { generateWhatsAppMessage } from '@/lib/utils/generateWhatsAppMessage'
import { Order, DeliveryMethod, PaymentMethod, Address } from '@/lib/types'
import StepIndicator from '@/components/checkout/StepIndicator'

const STEPS = ['Revisão', 'Entrega', 'Pagamento', 'Confirmação']

const addressSchema = z.object({
  cep: z.string().regex(/^\d{5}-?\d{3}$/, 'CEP inválido'),
  street: z.string().min(3, 'Informe a rua'),
  number: z.string().min(1, 'Informe o número'),
  complement: z.string().optional(),
  neighborhood: z.string().min(2, 'Informe o bairro'),
})

type AddressForm = z.infer<typeof addressSchema>

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalPrice, clearCart, updateQuantity, removeItem } = useCartStore()
  const [step, setStep] = useState(1)
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix')
  const [changeFor, setChangeFor] = useState('')
  const [observations, setObservations] = useState('')
  const [deliveryFee, setDeliveryFee] = useState(10)
  const [loadingCep, setLoadingCep] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)

  const {
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressForm>({ resolver: zodResolver(addressSchema) })

  const cepValue = watch('cep')
  const neighborhoodValue = watch('neighborhood')

  // Redirect if cart is empty and not on confirmation step
  useEffect(() => {
    if (items.length === 0 && step !== 4) {
      router.push('/cardapio')
    }
  }, [items.length, step, router])

  // Auto-fetch address from CEP
  useEffect(() => {
    const cep = cepValue?.replace(/\D/g, '')
    if (cep?.length !== 8) return

    setLoadingCep(true)
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.erro) {
          setValue('street', data.logradouro)
          setValue('neighborhood', data.bairro)
          setValue('complement', data.complemento ?? '')
        }
      })
      .finally(() => setLoadingCep(false))
  }, [cepValue, setValue])

  // Update delivery fee when neighborhood changes
  useEffect(() => {
    if (neighborhoodValue) {
      setDeliveryFee(calculateDeliveryFee(neighborhoodValue))
    }
  }, [neighborhoodValue])

  const subtotal = totalPrice()
  const total = subtotal + (deliveryMethod === 'delivery' ? deliveryFee : 0)

  function handleNextStep() {
    setStep((s) => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handlePrevStep() {
    setStep((s) => s - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function onAddressSubmit(data: AddressForm) {
    setDeliveryFee(calculateDeliveryFee(data.neighborhood))
    handleNextStep()
  }

  function handleConfirmOrder() {
    const address: Address | undefined =
      deliveryMethod === 'delivery'
        ? {
            cep: watch('cep'),
            street: watch('street'),
            number: watch('number'),
            complement: watch('complement'),
            neighborhood: watch('neighborhood'),
            city: 'São José dos Campos',
            state: 'SP',
          }
        : undefined

    const newOrder: Order = {
      id: `ENC-${Date.now().toString(36).toUpperCase()}`,
      items: items.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        notes: i.notes,
      })),
      subtotal,
      deliveryFee: deliveryMethod === 'delivery' ? deliveryFee : 0,
      total,
      deliveryMethod,
      address,
      paymentMethod,
      changeFor: changeFor ? parseFloat(changeFor) : undefined,
      observations,
      createdAt: new Date(),
      estimatedTime: '45-60 minutos',
    }

    setOrder(newOrder)
    clearCart()
    setStep(4)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-encanto-cream pt-20 md:pt-24 pb-16">
      <div className="container-custom max-w-2xl">
        <div className="mb-8">
          <Link
            href="/cardapio"
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-encanto-green transition-colors mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            Voltar ao cardápio
          </Link>
          <h1
            className="text-3xl font-bold text-encanto-green"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            {step === 4 ? 'Pedido Confirmado! 🎉' : 'Finalizar Pedido'}
          </h1>
        </div>

        <StepIndicator currentStep={step} steps={STEPS} />

        <AnimatePresence mode="wait">
          {/* STEP 1: Review order */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-card p-6"
            >
              <h2 className="font-bold text-lg text-encanto-dark mb-5">
                Revise seu pedido
              </h2>

              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 items-center bg-encanto-cream/30 rounded-xl p-3"
                  >
                    <div className="w-12 h-12 rounded-lg bg-encanto-green/10 flex items-center justify-center text-xl shrink-0">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} width={48} height={48} className="rounded-lg object-cover" />
                      ) : '🍕'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{item.name}</p>
                      {item.size && <p className="text-xs text-gray-400">{item.size}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full bg-encanto-green text-white hover:bg-encanto-greenMid flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-encanto-green">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-red-300 hover:text-red-500"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Observations */}
              <div className="mb-6">
                <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                  Observações (opcional)
                </label>
                <textarea
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Ex: sem cebola na Margherita, alergia a frutos do mar..."
                  className="input-field h-20 resize-none"
                />
              </div>

              {/* Subtotal */}
              <div className="border-t border-gray-100 pt-4 flex justify-between items-center mb-5">
                <span className="text-gray-600 text-sm">Subtotal</span>
                <span className="font-bold text-encanto-dark">{formatCurrency(subtotal)}</span>
              </div>

              <button onClick={handleNextStep} className="btn-primary w-full justify-center py-4">
                Continuar
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* STEP 2: Delivery */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-card p-6"
            >
              <h2 className="font-bold text-lg text-encanto-dark mb-5">
                Como deseja receber?
              </h2>

              {/* Delivery method */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { id: 'delivery', label: 'Delivery', icon: MapPin, desc: 'Entrega em casa' },
                  { id: 'pickup', label: 'Retirar', icon: Package, desc: 'Retirar no local' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setDeliveryMethod(opt.id as DeliveryMethod)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      deliveryMethod === opt.id
                        ? 'border-encanto-green bg-encanto-green/5'
                        : 'border-gray-200 hover:border-encanto-green/40'
                    }`}
                  >
                    <opt.icon
                      className={`w-5 h-5 mb-2 ${
                        deliveryMethod === opt.id ? 'text-encanto-green' : 'text-gray-400'
                      }`}
                    />
                    <p className="font-semibold text-sm text-encanto-dark">{opt.label}</p>
                    <p className="text-xs text-gray-500">{opt.desc}</p>
                  </button>
                ))}
              </div>

              {/* Address form (delivery only) */}
              {deliveryMethod === 'delivery' ? (
                <form onSubmit={handleSubmit(onAddressSubmit)} className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                      CEP
                    </label>
                    <div className="relative">
                      <input
                        {...register('cep')}
                        placeholder="00000-000"
                        className="input-field pr-10"
                        maxLength={9}
                      />
                      {loadingCep && (
                        <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-encanto-green animate-spin" />
                      )}
                    </div>
                    {errors.cep && (
                      <p className="text-red-500 text-xs mt-1">{errors.cep.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                        Rua
                      </label>
                      <input {...register('street')} placeholder="Nome da rua" className="input-field" />
                      {errors.street && (
                        <p className="text-red-500 text-xs mt-1">{errors.street.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                        Número
                      </label>
                      <input {...register('number')} placeholder="Nº" className="input-field" />
                      {errors.number && (
                        <p className="text-red-500 text-xs mt-1">{errors.number.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                        Complemento
                      </label>
                      <input {...register('complement')} placeholder="Apto, bloco..." className="input-field" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                        Bairro
                      </label>
                      <input {...register('neighborhood')} placeholder="Bairro" className="input-field" />
                      {errors.neighborhood && (
                        <p className="text-red-500 text-xs mt-1">{errors.neighborhood.message}</p>
                      )}
                    </div>
                  </div>

                  {neighborhoodValue && (
                    <div className="bg-encanto-cream rounded-xl p-3 text-sm text-gray-600 flex justify-between">
                      <span>Taxa de entrega para {neighborhoodValue}:</span>
                      <span className="font-bold text-encanto-green">{formatCurrency(deliveryFee)}</span>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={handlePrevStep} className="btn-secondary flex-1 py-3.5">
                      <ChevronLeft className="w-4 h-4" />
                      Voltar
                    </button>
                    <button type="submit" className="btn-primary flex-1 py-3.5">
                      Continuar
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="bg-encanto-cream rounded-xl p-4 text-sm">
                    <p className="font-semibold text-encanto-dark mb-1">Endereço de retirada:</p>
                    <p className="text-gray-600">Rua Ipiranga, 164 – Vila Ema</p>
                    <p className="text-gray-600">São José dos Campos – SP</p>
                    <p className="text-encanto-green font-medium mt-2">Abre às 18h</p>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={handlePrevStep} className="btn-secondary flex-1 py-3.5">
                      <ChevronLeft className="w-4 h-4" />
                      Voltar
                    </button>
                    <button onClick={handleNextStep} className="btn-primary flex-1 py-3.5">
                      Continuar
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* STEP 3: Payment */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-card p-6"
            >
              <h2 className="font-bold text-lg text-encanto-dark mb-5">
                Como você quer pagar?
              </h2>

              {/* Online payment */}
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-encanto-gold mb-3">
                  Pagar agora online
                </p>
                <div className="space-y-2">
                  {[
                    { id: 'pix', icon: Smartphone, label: 'PIX', desc: 'Gera QR Code instantâneo' },
                    { id: 'credit-card', icon: CreditCard, label: 'Cartão de Crédito', desc: 'Processado via MercadoPago' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id as PaymentMethod)}
                      className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                        paymentMethod === opt.id
                          ? 'border-encanto-green bg-encanto-green/5'
                          : 'border-gray-200 hover:border-encanto-green/40'
                      }`}
                    >
                      <opt.icon className={`w-5 h-5 ${paymentMethod === opt.id ? 'text-encanto-green' : 'text-gray-400'}`} />
                      <div>
                        <p className="font-semibold text-sm text-encanto-dark">{opt.label}</p>
                        <p className="text-xs text-gray-500">{opt.desc}</p>
                      </div>
                      {paymentMethod === opt.id && (
                        <div className="ml-auto w-5 h-5 rounded-full bg-encanto-green flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* On delivery payment */}
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  Pagar na entrega
                </p>
                <div className="space-y-2">
                  {[
                    { id: 'cash', icon: Banknote, label: 'Dinheiro', desc: 'Informe para troco se necessário' },
                    { id: 'card-on-delivery', icon: CreditCard, label: 'Maquininha', desc: 'Débito ou crédito na entrega' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id as PaymentMethod)}
                      className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                        paymentMethod === opt.id
                          ? 'border-encanto-green bg-encanto-green/5'
                          : 'border-gray-200 hover:border-encanto-green/40'
                      }`}
                    >
                      <opt.icon className={`w-5 h-5 ${paymentMethod === opt.id ? 'text-encanto-green' : 'text-gray-400'}`} />
                      <div>
                        <p className="font-semibold text-sm text-encanto-dark">{opt.label}</p>
                        <p className="text-xs text-gray-500">{opt.desc}</p>
                      </div>
                      {paymentMethod === opt.id && (
                        <div className="ml-auto w-5 h-5 rounded-full bg-encanto-green flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'cash' && (
                  <div className="mt-3">
                    <label className="text-sm font-semibold text-encanto-dark mb-1.5 block">
                      Troco para quanto? (opcional)
                    </label>
                    <input
                      type="number"
                      value={changeFor}
                      onChange={(e) => setChangeFor(e.target.value)}
                      placeholder="Ex: 100.00"
                      className="input-field"
                    />
                  </div>
                )}
              </div>

              {/* TODO: Integrar MercadoPago SDK aqui para pagamento online */}

              {/* Order summary */}
              <div className="bg-encanto-cream rounded-xl p-4 space-y-2 mb-5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {deliveryMethod === 'delivery' && (
                  <div className="flex justify-between text-gray-600">
                    <span>Taxa de entrega</span>
                    <span>{formatCurrency(deliveryFee)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-encanto-dark pt-1 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-encanto-green text-base">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={handlePrevStep} className="btn-secondary flex-1 py-3.5">
                  <ChevronLeft className="w-4 h-4" />
                  Voltar
                </button>
                <button onClick={handleConfirmOrder} className="btn-primary flex-1 py-3.5">
                  Confirmar Pedido
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Confirmation */}
          {step === 4 && order && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-card p-6 text-center"
            >
              {/* Animated checkmark */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4"
              >
                <Check className="w-10 h-10 text-green-600" />
              </motion.div>

              <h2
                className="text-2xl font-bold text-encanto-green mb-2"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Pedido Recebido!
              </h2>
              <p className="text-gray-500 mb-1 text-sm">
                Pedido #{order.id}
              </p>
              <p className="text-encanto-gold font-semibold mb-6">
                Estimativa: {order.estimatedTime}
              </p>

              {/* Order summary */}
              <div className="bg-encanto-cream rounded-xl p-4 text-left space-y-2 mb-5 text-sm">
                <p className="font-bold text-encanto-dark mb-2">Resumo:</p>
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-gray-600">
                    <span>{item.quantity}x {item.name}</span>
                    <span>{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold">
                  <span>Total pago</span>
                  <span className="text-encanto-green">{formatCurrency(order.total)}</span>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={generateWhatsAppMessage(order)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-gold justify-center py-4 text-base mb-3 flex items-center gap-2"
              >
                📱 Acompanhar no WhatsApp
              </a>

              <Link href="/cardapio" className="block text-sm text-gray-500 hover:text-encanto-green transition-colors">
                Fazer outro pedido
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
