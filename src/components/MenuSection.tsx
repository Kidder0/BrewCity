import { Martini } from 'lucide-react'
import { menu } from '../data'

const categories = ['Appetizers', 'Main Course', 'Brunch', 'Drinks']

export function MenuSection() {
  return (
    <section id="menu" className="section bg-cream text-black">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow text-olive">Menu</p>
            <h2 className="section-title mt-4 text-black">Southern signatures, brunch rituals, and bar classics.</h2>
          </div>
          <p className="text-lg leading-8 text-black/62">
            Menu names and prices are aligned with the public Toast ordering menu, while dish visuals are cropped from
            the available Brew City business photos for the closest honest match.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {categories.map((category) => (
            <div key={category} className="border border-black/10 bg-white/50 p-5">
              <h3 className="font-serif text-2xl text-olive">{category}</h3>
              <div className="mt-5 space-y-5">
                {menu
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <article key={item.item} className="group">
                      {item.media.type === 'image' ? (
                        <div
                          role="img"
                          aria-label={`${item.item} at ${category}`}
                          className="menu-photo aspect-[4/3] overflow-hidden bg-black transition duration-700 group-hover:brightness-110"
                          style={{
                            backgroundImage: `url(${item.media.src})`,
                            backgroundPosition: item.media.position,
                          }}
                        />
                      ) : (
                        <div
                          className={`drink-visual aspect-[4/3] overflow-hidden ${
                            item.media.tone === 'lemon' ? 'drink-visual-lemon' : 'drink-visual-mimosa'
                          }`}
                          aria-label={`${item.item} cocktail visual`}
                        >
                          <div className="drink-glass">
                            <Martini size={78} strokeWidth={1.25} />
                          </div>
                          <span className="drink-garnish" />
                          <span className="drink-bubbles drink-bubbles-one" />
                          <span className="drink-bubbles drink-bubbles-two" />
                        </div>
                      )}
                      <div className="border-x border-b border-black/10 p-4">
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="font-serif text-xl leading-tight text-black">{item.item}</h4>
                          <span className="whitespace-nowrap text-sm uppercase tracking-[0.2em] text-gold-dark">
                            {item.price}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-black/60">{item.description}</p>
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
