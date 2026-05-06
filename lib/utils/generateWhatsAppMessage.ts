import { Order } from '@/lib/types'
import { formatCurrency } from './formatCurrency'

const WHATSAPP_NUMBER = '5512988494898'

export function generateWhatsAppMessage(order: Order): string {
  const itemLines = order.items
    .map((item) => `- ${item.quantity}x ${item.name} - ${formatCurrency(item.price * item.quantity)}`)
    .join('\n')

  const addressLine =
    order.deliveryMethod === 'delivery' && order.address
      ? `${order.address.street}, ${order.address.number}${order.address.complement ? ` (${order.address.complement})` : ''} - ${order.address.neighborhood}`
      : 'Retirada no local'

  const paymentLabel: Record<string, string> = {
    'credit-card': 'Cartão de Crédito (online)',
    pix: 'PIX (online)',
    cash: `Dinheiro na entrega${order.changeFor ? ` (troco para ${formatCurrency(order.changeFor)})` : ''}`,
    'card-on-delivery': 'Maquininha na entrega',
  }

  const message = [
    `🍕 *Novo Pedido - Encanto Pizzaria*`,
    ``,
    `📋 *Itens:*`,
    itemLines,
    ``,
    `📍 *Entrega em:* ${addressLine}`,
    `💰 *Pagamento:* ${paymentLabel[order.paymentMethod] ?? order.paymentMethod}`,
    order.observations ? `💬 *Observações:* ${order.observations}` : null,
    ``,
    `*Total: ${formatCurrency(order.total)}*`,
  ]
    .filter((line) => line !== null)
    .join('\n')

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function generateSimpleWhatsAppLink(text?: string): string {
  const defaultText = 'Olá! Vim pelo site e gostaria de fazer um pedido.'
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text ?? defaultText)}`
}
