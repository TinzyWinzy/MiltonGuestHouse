export interface Room {
  id: string
  name: string
  tagline: string
  description: string
  capacity: number
  rate: number
  bedType: string
  size: string
  images: string[]
  amenities: string[]
}

export interface Amenity {
  icon: string
  title: string
  description: string
  badge: 'active' | 'available' | 'info'
}

export interface Review {
  name: string
  text: string
  rating: number
  date: string
  source: string
}

export interface BookingDetails {
  roomName?: string
  checkIn?: string
  checkOut?: string
  guests?: number
  customMessage?: string
}

export type QuickBookType = 'business' | 'couple' | 'long-stay'
