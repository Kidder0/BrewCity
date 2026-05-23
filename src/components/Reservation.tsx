import { CalendarDays, Users } from 'lucide-react'
import { business } from '../data'

export function Reservation() {
  return (
    <section id="events" className="section bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="eyebrow">Reservations & Private Dining</p>
          <h2 className="section-title mt-4">Reserve the brunch table, birthday booth, or private room.</h2>
          <p className="mt-6 leading-8 text-cream/68">
            The listing notes groups, table service, outdoor seating, private dining room availability, live music, and
            late-night service. Call the restaurant for final availability and event details.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="border border-cream/10 p-5">
              <CalendarDays className="text-gold" />
              <p className="mt-4 font-serif text-2xl text-cream">Brunch & dinner</p>
            </div>
            <div className="border border-cream/10 p-5">
              <Users className="text-gold" />
              <p className="mt-4 font-serif text-2xl text-cream">Groups & events</p>
            </div>
          </div>
        </div>

        <form id="reservation" className="grid gap-5 border border-gold/30 bg-black/40 p-5 sm:grid-cols-2 sm:p-8">
          <label className="field">
            Name
            <input type="text" name="name" autoComplete="name" />
          </label>
          <label className="field">
            Phone
            <input type="tel" name="phone" autoComplete="tel" />
          </label>
          <label className="field">
            Date
            <input type="date" name="date" />
          </label>
          <label className="field">
            Guests
            <input type="number" name="guests" min="1" max="24" />
          </label>
          <label className="field sm:col-span-2">
            Occasion
            <textarea name="occasion" rows={5} />
          </label>
          <a href={`tel:${business.phoneHref}`} className="btn-primary justify-center py-4 sm:col-span-2">
            Submit Request by Phone
          </a>
        </form>
      </div>
    </section>
  )
}
