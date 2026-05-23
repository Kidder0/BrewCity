import { Martini, Sparkles } from 'lucide-react'
import { photos } from '../data'

export function Signature() {
  return (
    <section id="signature" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <img
        src={photos.gallery[1].src}
        alt={photos.gallery[1].alt}
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/35" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_0.75fr] lg:px-8">
        <div>
          <p className="eyebrow">Signatures</p>
          <h2 className="section-title mt-4">Chicken and French Toast. Shrimp and grits. Lemon drops with a sugar rim.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="border border-gold/35 bg-black/65 p-6 backdrop-blur">
            <Sparkles className="text-gold" />
            <h3 className="mt-5 font-serif text-2xl text-cream">Weekend Brunch</h3>
            <p className="mt-3 leading-7 text-cream/65">
              Guests call out the mimosa tower, DJ sets, and deeply flavorful plates as the reason to reserve ahead.
            </p>
          </div>
          <div className="border border-gold/35 bg-black/65 p-6 backdrop-blur">
            <Martini className="text-gold" />
            <h3 className="mt-5 font-serif text-2xl text-cream">Late Night Bar</h3>
            <p className="mt-3 leading-7 text-cream/65">
              A grown, social cocktail room for birthdays, live bands, hookah, karaoke, and after-dinner drinks.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
