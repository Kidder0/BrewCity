import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { business } from '../data'

export function Contact() {
  return (
    <section id="contact" className="section bg-cream text-black">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-olive">Contact</p>
            <h2 className="section-title mt-4 text-black">Find Brew City Kitchen & Cocktails in Far North Dallas.</h2>
            <div className="mt-9 space-y-6">
              <div className="contact-row">
                <MapPin className="text-gold-dark" />
                <span>{business.address}</span>
              </div>
              <div className="contact-row">
                <Phone className="text-gold-dark" />
                <a href={`tel:${business.phoneHref}`}>{business.phoneDisplay}</a>
              </div>
              <div className="contact-row items-start">
                <Clock className="mt-1 text-gold-dark" />
                <div className="w-full space-y-2">
                  {business.hours.map(([day, value]) => (
                    <div key={day} className="flex justify-between gap-4 border-b border-black/10 pb-2 text-sm">
                      <span className="font-semibold">{day}</span>
                      <span className="text-right text-black/62">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={`tel:${business.phoneHref}`} className="btn-dark justify-center px-7 py-4">
                <Phone size={18} />
                Click to Call
              </a>
              <a href={business.directionsUrl} target="_blank" rel="noreferrer" className="btn-muted justify-center px-7 py-4">
                <MapPin size={18} />
                Directions
              </a>
            </div>
          </div>

          <div className="min-h-[480px] overflow-hidden border border-black/10">
            <iframe
              src={business.mapUrl}
              title={`${business.name} location map`}
              className="h-full min-h-[480px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <a
        href={`https://wa.me/${business.phoneHref.replace('+', '')}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`Message ${business.name} on WhatsApp`}
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-olive text-cream shadow-2xl shadow-black/30 transition hover:bg-gold hover:text-black"
      >
        <MessageCircle />
      </a>
    </section>
  )
}
