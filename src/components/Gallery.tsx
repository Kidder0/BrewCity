import { photos } from '../data'

export function Gallery() {
  return (
    <section id="gallery" className="section bg-black">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 className="section-title mt-4">Food-first images from the business listing.</h2>
          </div>
          <p className="max-w-xl leading-7 text-cream/62">
            The layout treats the available listing photos like oversized editorial frames, giving the site the cinematic
            feel of a premium restaurant without hiding the actual food.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {photos.gallery.map((photo, index) => (
            <figure key={photo.src} className={`group overflow-hidden ${index === 0 ? 'lg:row-span-2' : ''}`}>
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full min-h-[360px] w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
