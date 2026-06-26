import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { REVIEWS } from '../data'

export default function ReviewsFeed() {
  const duplicated = [...REVIEWS, ...REVIEWS]

  return (
    <section id="reviews" className="relative py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-surface-soft" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-teal/3 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold text-brand-gold tracking-widest uppercase mb-3">
            Testimonials
          </span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] text-brand-teal mb-4">
            Guest Reviews
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-[clamp(0.9rem,1.5vw,1.05rem)]">
            Real feedback from our guests about their stay at Milton Park Guest House.
          </p>
        </div>

        <div className="relative max-w-lg mx-auto">
          <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-surface-soft to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-surface-soft to-transparent z-10 pointer-events-none" />

          <div className="h-[420px] overflow-hidden relative mask-fade">
            <div className="animate-scroll-up flex flex-col gap-4">
              {duplicated.map((review, index) => (
                <div
                  key={index}
                  className="glass-card rounded-xl p-5 md:p-6"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? 'text-brand-gold fill-brand-gold' : 'text-border'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-text-primary mb-4 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-text-secondary">{review.name}</span>
                    <span className="text-text-muted">
                      {review.date} &middot; {review.source}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
