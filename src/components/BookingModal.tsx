import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { format, differenceInCalendarDays, startOfDay } from 'date-fns'
import { DayPicker, type DateRange } from 'react-day-picker'
import { X, ChevronLeft, ChevronRight, Users, CalendarDays, MapPin } from 'lucide-react'
import { ROOMS, PROPERTY_INFO } from '../data'
import { openWhatsApp } from '../whatsappUtility'
import type { Room } from '../types'
import 'react-day-picker/style.css'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  defaultRoom?: Room
  defaultCheckIn?: Date
  defaultCheckOut?: Date
  defaultGuests?: number
}

type Step = 'dates' | 'room' | 'review'

export default function BookingModal({ isOpen, onClose, defaultRoom, defaultCheckIn, defaultCheckOut, defaultGuests }: BookingModalProps) {
  const [step, setStep] = useState<Step>('dates')
  const [range, setRange] = useState<DateRange>({
    from: defaultCheckIn,
    to: defaultCheckOut,
  })
  const [selectedRoom, setSelectedRoom] = useState<Room | undefined>(defaultRoom)
  const [guests, setGuests] = useState(defaultGuests || 1)
  const [guestName, setGuestName] = useState('')
  const [guestPhone, setGuestPhone] = useState('')

  const reset = useCallback(() => {
    setStep('dates')
    setRange({ from: defaultCheckIn, to: defaultCheckOut })
    setSelectedRoom(defaultRoom)
    setGuests(defaultGuests || 1)
    setGuestName('')
    setGuestPhone('')
  }, [defaultCheckIn, defaultCheckOut, defaultRoom, defaultGuests])

  const handleClose = () => {
    reset()
    onClose()
  }

  const checkIn = range.from
  const checkOut = range.to
  const nights = checkIn && checkOut ? differenceInCalendarDays(checkOut, checkIn) : 0
  const total = selectedRoom && nights ? selectedRoom.rate * nights : 0
  const discount = nights >= 7 ? 10 : 0
  const discountedTotal = discount > 0 ? total - (total * discount) / 100 : total

  const handleSelectRange = (rng: DateRange | undefined) => {
    if (rng) setRange(rng)
  }

  const handleConfirm = () => {
    openWhatsApp({
      roomName: selectedRoom?.name,
      checkIn: checkIn ? format(checkIn, 'dd MMM yyyy') : undefined,
      checkOut: checkOut ? format(checkOut, 'dd MMM yyyy') : undefined,
      guests,
      customMessage: [
        guestName ? `Guest: ${guestName.trim()}` : '',
        guestPhone ? `Phone: ${guestPhone.trim()}` : '',
        discount > 0 ? `Long Stay Discount (${discount}%): Applied` : '',
      ].filter(Boolean).join('\n') || undefined,
    })
    handleClose()
  }

  const canGoNext = {
    dates: checkIn && checkOut && nights > 0,
    room: selectedRoom !== undefined,
    review: true,
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border">
              <div className="flex items-center gap-2">
                {step !== 'dates' && (
                  <button
                    onClick={() => setStep(step === 'room' ? 'dates' : 'room')}
                    className="p-1.5 hover:bg-primary-soft rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 text-text-secondary" />
                  </button>
                )}
                <span className="text-sm font-semibold text-text-primary">
                  {step === 'dates' ? 'Select Dates' : step === 'room' ? 'Choose Room' : 'Review Booking'}
                </span>
              </div>
              <button onClick={handleClose} className="p-1.5 hover:bg-primary-soft rounded-lg transition-colors">
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {step === 'dates' && (
                <motion.div
                  key="dates"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="p-4 sm:p-6"
                >
                  <div className="flex justify-center [&_.rdp-day]:rounded-lg [&_.rdp-day_selected]:bg-brand-teal [&_.rdp-day_selected]:text-white [&_.rdp-day_today]:text-brand-teal [&_.rdp-day_today]:font-bold [&_.rdp-button_reset]:!font-sans [&_.rdp-caption_label]:text-brand-teal [&_.rdp-caption_label]:font-semibold [&_.rdp-caption_label]:text-base [&_.rdp-nav_button]:text-brand-teal [&_.rdp-day_range_start]:bg-brand-teal [&_.rdp-day_range_start]:text-white [&_.rdp-day_range_end]:bg-brand-teal [&_.rdp-day_range_end]:text-white [&_.rdp-day_range_middle]:bg-brand-teal/30 [&_.rdp-day_range_middle]:text-white">
                    <DayPicker
                      mode="range"
                      selected={range}
                      onSelect={handleSelectRange}
                      disabled={{ before: startOfDay(new Date()) }}
                      numberOfMonths={1}
                    />
                  </div>

                  {checkIn && (
                    <div className="mt-4 p-3 bg-primary-soft rounded-xl flex items-center justify-between text-sm">
                      <div>
                        <span className="text-text-muted">Check-in: </span>
                        <span className="font-semibold text-text-primary">{format(checkIn, 'dd MMM yyyy')}</span>
                      </div>
                      {checkOut && (
                        <>
                          <ChevronRight className="w-4 h-4 text-text-muted" />
                          <div>
                            <span className="text-text-muted">Check-out: </span>
                            <span className="font-semibold text-text-primary">{format(checkOut, 'dd MMM yyyy')}</span>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {nights > 0 && (
                    <div className="mt-3 text-center text-sm text-text-secondary">
                      <span className="font-semibold text-brand-teal">{nights}</span> night{nights > 1 ? 's' : ''}
                    </div>
                  )}

                  <div className="mt-5 flex justify-end">
                    <button
                      onClick={() => setStep('room')}
                      disabled={!canGoNext.dates}
                      className="px-6 py-2.5 bg-brand-teal text-white rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-brand-teal-light hover:shadow-lg disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'room' && (
                <motion.div
                  key="room"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="p-4 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col gap-3">
                    {ROOMS.map((room) => {
                      const isSelected = selectedRoom?.id === room.id
                      return (
                        <button
                          key={room.id}
                          onClick={() => setSelectedRoom(room)}
                          className={`flex items-start gap-3 p-3 rounded-xl border-2 transition-all duration-200 text-left ${
                            isSelected
                              ? 'border-brand-teal bg-primary-soft'
                              : 'border-border hover:border-brand-teal/30'
                          }`}
                        >
                          <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0">
                            <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-text-primary">{room.name}</h4>
                            <p className="text-xs text-text-muted mt-0.5">{room.bedType} &middot; Up to {room.capacity} guests</p>
                            <div className="flex items-center gap-3 mt-1.5">
                              <span className="text-sm font-bold text-brand-teal">${room.rate}<span className="font-normal text-text-muted text-xs">/night</span></span>
                              {nights > 0 && (
                                <span className="text-xs text-text-muted">${room.rate * nights} total</span>
                              )}
                            </div>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${
                            isSelected ? 'border-brand-teal bg-brand-teal' : 'border-border'
                          }`}>
                            {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  <div className="flex items-center justify-between p-3 bg-surface-soft rounded-xl">
                    <span className="text-sm text-text-secondary flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Guests
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-primary hover:bg-surface-soft transition-colors"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-semibold text-sm text-text-primary">{guests}</span>
                      <button
                        onClick={() => setGuests(Math.min(selectedRoom?.capacity || 4, guests + 1))}
                        className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-primary hover:bg-surface-soft transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button onClick={() => setStep('dates')} className="px-4 py-2.5 text-sm text-text-secondary hover:text-text-primary transition-colors">
                      Back
                    </button>
                    <button
                      onClick={() => setStep('review')}
                      disabled={!canGoNext.room}
                      className="px-6 py-2.5 bg-brand-teal text-white rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-brand-teal-light disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      Review Booking
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'review' && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="p-4 sm:p-6 space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-primary-soft rounded-xl">
                      <CalendarDays className="w-5 h-5 text-brand-teal shrink-0" />
                      <div className="text-sm">
                        <span className="text-text-secondary">Check-in: </span>
                        <span className="font-semibold text-text-primary">{checkIn ? format(checkIn, 'dd MMM yyyy') : ''}</span>
                        <br />
                        <span className="text-text-secondary">Check-out: </span>
                        <span className="font-semibold text-text-primary">{checkOut ? format(checkOut, 'dd MMM yyyy') : ''}</span>
                      </div>
                    </div>

                    {selectedRoom && (
                      <div className="flex items-center gap-3 p-3 bg-primary-soft rounded-xl">
                        <div className="w-14 h-10 rounded-lg overflow-hidden shrink-0">
                          <img src={selectedRoom.images[0]} alt={selectedRoom.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="text-sm flex-1">
                          <span className="font-semibold text-text-primary">{selectedRoom.name}</span>
                          <br />
                          <span className="text-text-muted text-xs">{guests} guest{guests > 1 ? 's' : ''} &middot; {selectedRoom.bedType}</span>
                        </div>
                      </div>
                    )}

                    {nights > 0 && selectedRoom && (
                      <div className="p-3 bg-surface-soft rounded-xl space-y-1.5 text-sm">
                        <div className="flex justify-between text-text-secondary">
                          <span>${selectedRoom.rate} x {nights} night{nights > 1 ? 's' : ''}</span>
                          <span>${total}</span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-green-700">
                            <span>Long Stay Discount ({discount}%)</span>
                            <span>-${total - discountedTotal}</span>
                          </div>
                        )}
                        <div className="flex justify-between font-bold text-text-primary pt-1.5 border-t border-border mt-1.5">
                          <span>Total</span>
                          <span className="text-brand-teal">${discountedTotal}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <input
                      type="text"
                      placeholder="Your name (optional)"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal transition-all"
                    />
                    <input
                      type="tel"
                      placeholder="Phone number (optional)"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal transition-all"
                    />
                  </div>

                  <div className="flex justify-between pt-1">
                    <button onClick={() => setStep('room')} className="px-4 py-2.5 text-sm text-text-secondary hover:text-text-primary transition-colors">
                      Back
                    </button>
                    <button
                      onClick={handleConfirm}
                      className="px-6 py-2.5 bg-[#25D366] text-white rounded-xl font-semibold text-sm transition-all duration-300 hover:brightness-110 hover:shadow-lg active:scale-[0.98] flex items-center gap-2"
                    >
                      Confirm via WhatsApp
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
