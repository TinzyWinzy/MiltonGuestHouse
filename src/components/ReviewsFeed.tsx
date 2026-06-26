import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { REVIEWS } from '../data'

export default function ReviewsFeed() {
  const duplicated = [...REVIEWS, ...REVIEWS]

  return (
    <section id="reviews" className="py-20 px-4 bg-brand-sand overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-teal mb-3">Guest Reviews</h2>
          <p className="text-brand-slate max-w-xl mx-auto">
            Real feedback from our guests about their stay at Milton Park Guest House.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-brand-sand to-transparent z-10" />
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-brand-sand to-transparent z-10" />

          <div className="h-[400px] overflow-hidden relative">
            <div className="animate-scroll-up flex flex-col gap-4">
              {duplicated.map((review, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5 border border-brand-border mx-auto max-w-lg"
                >
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'text-brand-gold fill-brand-gold' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-brand-charcoal mb-3 leading-relaxed">{review.text}</p>
                  <div className="flex items-center justify-between text-xs text-brand-slate">
                    <span className="font-semibold">{review.name}</span>
                    <span>{review.date} &middot; {review.source}</span>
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
