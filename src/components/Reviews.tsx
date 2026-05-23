import { Star } from 'lucide-react'
import { business, reviews } from '../data'

export function Reviews() {
  return (
    <section id="reviews" className="section bg-olive">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2 className="section-title mt-4">Real guest notes from the Google review profile.</h2>
            <div className="mt-8 inline-flex items-center gap-3 border border-gold/35 bg-black/20 px-5 py-4">
              <Star size={20} fill="currentColor" className="text-gold" />
              <span className="font-serif text-3xl text-cream">{business.rating}</span>
              <span className="text-sm uppercase tracking-[0.22em] text-cream/62">{business.reviewCount} reviews</span>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {reviews.map((review) => (
              <article key={review.name} className="border border-cream/12 bg-black/20 p-6 transition hover:border-gold/50">
                <div className="flex gap-1 text-gold" aria-label="Five star review">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-5 leading-7 text-cream/78">"{review.text}"</p>
                <div className="mt-6">
                  <p className="font-serif text-xl text-cream">{review.name}</p>
                  <p className="text-sm uppercase tracking-[0.18em] text-cream/45">{review.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
