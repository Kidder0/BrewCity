import { ChevronDown, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { business, photos } from '../data'

export function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setActive((index) => (index + 1) % photos.hero.length), 5200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-black">
      {photos.hero.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`${business.name} food and dining atmosphere`}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1800ms] ${
            active === index ? 'scale-100 opacity-80' : 'scale-110 opacity-0'
          }`}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(191,153,83,0.20),transparent_30%),linear-gradient(90deg,rgba(0,0,0,0.92),rgba(0,0,0,0.58),rgba(0,0,0,0.25))]" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-20 pt-32 lg:px-8">
        <div className="max-w-3xl animate-rise">
          <div className="mb-6 inline-flex items-center gap-3 border border-gold/40 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.28em] text-gold backdrop-blur">
            <Star size={15} fill="currentColor" />
            {business.rating} Google rating / {business.reviewCount} reviews
          </div>
          <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] text-cream sm:text-7xl lg:text-8xl">
            Dallas brunch, cocktails, and grown-up nightlife in one room.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-cream/78 sm:text-lg">
            {business.concept} Expect signature wings, shrimp and grits, lemon drops, music, private celebrations, and
            the kind of weekend energy guests keep coming back for.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#reservation" className="btn-primary justify-center px-8 py-4">
              Reserve Table
            </a>
            <a href="#menu" className="btn-outline justify-center px-8 py-4">
              View Menu
            </a>
          </div>
        </div>
      </div>
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 z-10 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border border-cream/25 text-cream/70 transition hover:border-gold hover:text-gold"
      >
        <ChevronDown />
      </a>
    </section>
  )
}
