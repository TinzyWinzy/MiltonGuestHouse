import type { Room, Amenity, Review } from './types'

export const PROPERTY_INFO = {
  name: 'Milton Park Guest House',
  address: 'Number 7 Danjudson Road',
  phone: '+263717590662',
  email: 'miltonparkguest@gmail.com',
  checkIn: '14:00',
  checkOut: '10:00',
  mapUrl: 'https://maps.google.com/?q=7+Danjudson+Road',
  whatsapp: '+263717590662',
}

export const ROOMS: Room[] = [
  {
    id: 'standard-single',
    name: 'Standard Single Room',
    tagline: 'Comfort and convenience for the solo traveler',
    description: 'A cozy en-suite room with a comfortable single bed, perfect for business travelers. Features include a work desk, wardrobe, and ample natural light overlooking our peaceful garden.',
    capacity: 1,
    rate: 35,
    bedType: 'Single Bed',
    size: '12 m²',
    images: ['/images/room-1.jpg', '/images/room-2.jpg'],
    amenities: ['En-suite', 'Work Desk', 'Wi-Fi', 'Fan', 'Wardrobe'],
  },
  {
    id: 'standard-double',
    name: 'Standard Double Room',
    tagline: 'Ideal for couples or colleagues sharing',
    description: 'A spacious en-suite room with a double bed, work area, and garden views. Well-suited for two guests seeking a quiet and productive stay in Milton Park.',
    capacity: 2,
    rate: 50,
    bedType: 'Double Bed',
    size: '16 m²',
    images: ['/images/room-3.jpg', '/images/room-4.jpg'],
    amenities: ['En-suite', 'Work Desk', 'Wi-Fi', 'Fan', 'Wardrobe', 'Garden View'],
  },
  {
    id: 'deluxe-executive',
    name: 'Deluxe Executive Room',
    tagline: 'Premium comfort for the discerning professional',
    description: 'Our largest and most refined room featuring a king-size bed, dedicated workspace, sitting area, and premium en-suite. The perfect choice for executives requiring space and comfort.',
    capacity: 2,
    rate: 70,
    bedType: 'King-Size Bed',
    size: '22 m²',
    images: ['/images/room-5.jpg', '/images/room-6.jpg'],
    amenities: ['En-suite', 'Work Desk', 'Sitting Area', 'Wi-Fi', 'Fan', 'Garden View', 'Mini Fridge'],
  },
]

export const AMENITIES: Amenity[] = [
  {
    icon: 'zap',
    title: 'Power Reliability',
    description: 'Never in the dark with our 24/7 generator and solar backup system. Your devices stay charged and your work stays on track.',
    badge: 'active',
  },
  {
    icon: 'wifi',
    title: 'High-Speed Wi-Fi',
    description: 'Free fiber-optic Wi-Fi included in every stay. Fast enough for video calls, streaming, and remote work without interruptions.',
    badge: 'active',
  },
  {
    icon: 'accessibility',
    title: 'Wheelchair Accessible',
    description: 'Our property features wheelchair-friendly entrances and pathways, ensuring comfort for all guests.',
    badge: 'available',
  },
  {
    icon: 'shield-check',
    title: 'Secure Parking',
    description: 'On-site secure parking lot with 24-hour security monitoring. Your vehicle is safe with us.',
    badge: 'available',
  },
  {
    icon: 'droplets',
    title: 'Borehole Water',
    description: 'Reliable borehole water supply ensures you never go without, regardless of municipal water schedules.',
    badge: 'active',
  },
  {
    icon: 'tree-pine',
    title: 'Peace & Quiet',
    description: 'Located in a tranquil neighborhood away from Harare\'s bustle, giving you the restful environment you deserve.',
    badge: 'info',
  },
]

export const REVIEWS: Review[] = [
  {
    name: 'Tatenda M.',
    text: 'Very neat and peaceful place. The rooms are clean and the staff is very welcoming. Good service delivery, will definitely be back.',
    rating: 5,
    date: 'March 2025',
    source: 'Google',
  },
  {
    name: 'Sarah K.',
    text: 'Great location in Milton Park, close to the CBD but quiet at night. The Wi-Fi was excellent — I worked remotely without any issues.',
    rating: 5,
    date: 'February 2025',
    source: 'Booking.com',
  },
  {
    name: 'Michael C.',
    text: 'The backup power is a game-changer. Load shedding didn\'t affect my stay at all. Highly recommend for business travelers.',
    rating: 5,
    date: 'January 2025',
    source: 'Google',
  },
  {
    name: 'Nomsa D.',
    text: 'Secure parking and friendly staff. The garden area is lovely for relaxing in the afternoon. Felt very safe as a solo female traveler.',
    rating: 4,
    date: 'December 2024',
    source: 'Google',
  },
  {
    name: 'James R.',
    text: 'Clean rooms, good value for money. The en-suite bathrooms are modern and well-maintained. Will recommend to colleagues.',
    rating: 4,
    date: 'November 2024',
    source: 'Booking.com',
  },
]

export const QUICK_BOOK_OPTIONS = {
  business: {
    label: 'Business Stay',
    icon: 'briefcase',
    description: 'Perfect for corporate travelers. Work desk, reliable Wi-Fi, and backup power included.',
    recommendedRoom: 'deluxe-executive',
    nights: 3,
    discount: 0,
  },
  couple: {
    label: 'Couple\'s Getaway',
    icon: 'heart',
    description: 'A peaceful retreat for two. Enjoy our garden setting and comfortable double rooms.',
    recommendedRoom: 'standard-double',
    nights: 2,
    discount: 0,
  },
  'long-stay': {
    label: 'Long Stay',
    icon: 'calendar',
    description: 'Stay 7+ nights and enjoy a 10% discount. Perfect for extended work trips or visits.',
    recommendedRoom: 'deluxe-executive',
    nights: 7,
    discount: 10,
  },
}

export const GALLERY_IMAGES = [
  { src: '/images/room-1.jpg', alt: 'Guest room with comfortable bedding', category: 'room' },
  { src: '/images/room-2.jpg', alt: 'Room interior with modern decor', category: 'room' },
  { src: '/images/room-3.jpg', alt: 'Spacious double room', category: 'room' },
  { src: '/images/room-4.jpg', alt: 'Room with natural lighting', category: 'room' },
  { src: '/images/room-5.jpg', alt: 'Deluxe room with king bed', category: 'room' },
  { src: '/images/room-6.jpg', alt: 'Executive room workspace', category: 'room' },
  { src: '/images/room-7.jpg', alt: 'Guest room interior', category: 'room' },
  { src: '/images/room-8.jpg', alt: 'Room with modern furnishings', category: 'room' },
  { src: '/images/room-9.jpg', alt: 'Cozy room setup', category: 'room' },
  { src: '/images/room-10.jpg', alt: 'Comfortable guest room', category: 'room' },
]

export const EMERGENCY_CONTACTS = {
  police: '999',
  ambulance: '994',
  fire: '993',
  guestHouse: '+263717590662',
}

export const GATE_PROCEDURE = 'Upon arrival, please call the guest house from the gate. Security will be notified to open for you. For late check-ins, please inform us in advance.'
