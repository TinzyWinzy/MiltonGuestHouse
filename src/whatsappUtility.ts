import type { BookingDetails } from './types'
import { PROPERTY_INFO } from './data'

export function generateWhatsAppLink(details: BookingDetails = {}): string {
  const basePhone = PROPERTY_INFO.whatsapp.replace(/[^0-9]/g, '')

  let text = `Hello ${PROPERTY_INFO.name}, `

  if (details.customMessage) {
    text += details.customMessage
  } else if (details.roomName) {
    text += `I am interested in booking the *${details.roomName}*. Could you please check availability?`
  } else {
    text += 'I would like to inquire about accommodation availability and rates.'
  }

  if (details.checkIn || details.checkOut || details.guests || details.roomName) {
    text += '\n\n📋 *My Booking Draft:*'
    if (details.roomName) text += `\n• *Room:* ${details.roomName}`
    if (details.checkIn) text += `\n• *Check-in Date:* ${details.checkIn}`
    if (details.checkOut) text += `\n• *Check-out Date:* ${details.checkOut}`
    if (details.guests) text += `\n• *Guests:* ${details.guests}`
    text += '\n\nKindly confirm availability and let me know the total cost.'
  }

  return `https://wa.me/${basePhone}?text=${encodeURIComponent(text)}`
}

export function openWhatsApp(details: BookingDetails = {}): void {
  const link = generateWhatsAppLink(details)
  window.open(link, '_blank', 'noopener,noreferrer')
}
