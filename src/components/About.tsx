import { GlassWater, Music, Utensils } from 'lucide-react'
import { business, photos } from '../data'

const highlights = [
  { icon: Utensils, title: 'Southern plates', text: 'Soul food, brunch favorites, seafood, wings, and generous portions.' },
  { icon: GlassWater, title: 'Cocktail bar', text: 'Lemon drops, mimosas, margaritas, and late-night bar energy.' },
  { icon: Music, title: 'Live atmosphere', text: 'DJs, MCs, karaoke, game nights, birthdays, and private events.' },
]

export function About() {
  return (
    <section id="about" className="section bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="relative min-h-[520px] overflow-hidden">
          <img
            src={photos.gallery[0].src}
            alt={photos.gallery[0].alt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 border border-gold/35 bg-black/70 p-6 backdrop-blur">
            <p className="eyebrow">Price Range</p>
            <p className="mt-2 font-serif text-4xl text-gold">{business.priceRange}</p>
            <p className="mt-2 text-sm text-cream/70">Southern comfort, premium cocktails, and celebration service.</p>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p className="eyebrow">About the Room</p>
          <h2 className="section-title mt-4">A polished Dallas lounge with comfort food at full volume.</h2>
          <p className="mt-6 text-lg leading-8 text-cream/72">
            Brew City Kitchen & Cocktails brings together Southern and soul food favorites, a high-energy cocktail
            program, brunch service, live music, and private dining. It reads casual, cozy, and trendy on the listing,
            but the experience has the momentum of a celebration-first bar.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }) => (
              <article key={title} className="border border-cream/10 bg-cream/[0.03] p-5 transition hover:border-gold/50">
                <Icon className="text-gold" size={24} />
                <h3 className="mt-5 font-serif text-xl text-cream">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-cream/60">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
