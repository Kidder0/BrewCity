import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { business } from '../data'

const links = ['Home', 'About', 'Menu', 'Gallery', 'Reviews', 'Events', 'Contact']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-black/90 shadow-2xl shadow-black/40 backdrop-blur-xl' : 'bg-black/20 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center border border-gold/50 bg-olive/80 text-lg font-semibold text-cream">
            BC
          </span>
          <span>
            <span className="block font-serif text-lg text-cream transition-colors group-hover:text-gold">
              Brew City
            </span>
            <span className="block text-[0.65rem] uppercase tracking-[0.34em] text-cream/55">Kitchen & Cocktails</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-xs uppercase tracking-[0.24em] text-cream/75 transition hover:text-gold"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${business.phoneHref}`}
            aria-label={`Call ${business.name}`}
            className="grid h-11 w-11 place-items-center border border-gold/40 text-gold transition hover:bg-gold hover:text-black"
          >
            <Phone size={18} />
          </a>
          <a href="#reservation" className="btn-primary px-5 py-3 text-xs">
            Reserve
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="grid h-11 w-11 place-items-center border border-cream/25 text-cream lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-cream/10 bg-black/95 px-5 pb-6 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="border-b border-cream/10 py-4 text-sm uppercase tracking-[0.22em] text-cream/80"
                onClick={() => setOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
          <a href={`tel:${business.phoneHref}`} className="btn-outline w-full justify-center py-3">
            <Phone size={17} />
            Call now
          </a>
        </div>
      )}
    </header>
  )
}
