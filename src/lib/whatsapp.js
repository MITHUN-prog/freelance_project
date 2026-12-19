import { WHATSAPP_NUMBER, SHOP } from '../config';
import { inr } from './format';

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const enquiryLink = (text = `Hi ${SHOP.name}, I'd like to know more about your collection.`) =>
  waLink(text);

// Builds the order message sent to the shop's WhatsApp.
export function buildOrderMessage(order) {
  const lines = order.items.map(
    (it, i) =>
      `${i + 1}. ${it.name}\n   Size: ${it.size} | Colour: ${it.color} | Qty: ${it.qty} × ${inr(it.price)} = ${inr(
        it.qty * it.price
      )}`
  );
  return [
    `*New Order — ${SHOP.name}*`,
    `Order ID: *${order.id}*`,
    '',
    '*Items*',
    ...lines,
    '',
    `Subtotal: ${inr(order.subtotal)}`,
    `Delivery: ${order.delivery === 0 ? 'FREE' : inr(order.delivery)}`,
    `*Total: ${inr(order.amount)}*`,
    `Payment: ${order.paymentMethod}`,
    '',
    '*Customer Details*',
    `Name: ${order.customerName}`,
    `Mobile: ${order.mobile}`,
    `Address: ${order.address}`,
    `Pincode: ${order.pincode}`,
    order.notes ? `Notes: ${order.notes}` : null,
    '',
    'Please confirm my order. Thank you!',
  ]
    .filter((l) => l !== null)
    .join('\n');
}
