import { business } from '../data'

export function Footer() {
  return (
    <footer className="bg-black px-5 py-10 text-cream/55 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 border-t border-cream/10 pt-8 sm:flex-row">
        <p className="font-serif text-2xl text-cream">{business.name}</p>
        <p className="max-w-lg text-sm leading-6">
          Business details, photos, hours, rating, menu mentions, and review excerpts are based on the Google Maps
          listing and public business profile data available for Brew City Kitchen & Cocktails.
        </p>
      </div>
    </footer>
  )
}
