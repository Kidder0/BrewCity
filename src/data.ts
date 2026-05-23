export const business = {
  name: 'Brew City Kitchen & Cocktails',
  tagline: 'Southern soul, polished cocktails, and Dallas nightlife energy.',
  concept: 'A vibrant Southern and soul food restaurant, cocktail bar, brunch room, and late-night social lounge.',
  address: '3427 E Trinity Mls Rd Suite 700, Dallas, TX 75287, United States',
  phoneDisplay: '+1 469-469-8997',
  phoneHref: '+14694698997',
  rating: 4.1,
  reviewCount: 696,
  priceRange: '$30-50',
  cuisine: ['Southern', 'Soul Food', 'Cocktail Bar', 'Brunch', 'Late-night dining'],
  mapUrl:
    'https://www.google.com/maps?q=Brew%20City%20Kitchen%20%26%20Cocktails%203427%20E%20Trinity%20Mls%20Rd%20Suite%20700%20Dallas%20TX%2075287&output=embed',
  directionsUrl:
    'https://www.google.com/maps/place/Brew+City+Kitchen+%26+Cocktails/@32.9879488,-96.8533417,17z/data=!3m1!4b1!4m6!3m5!1s0x864c2550ccfff06d:0x116a2d8708160d65!8m2!3d32.9879443!4d-96.8507668!16s%2Fg%2F11t5832wjt',
  hours: [
    ['Monday', 'Closed'],
    ['Tuesday', 'Closed'],
    ['Wednesday', '5:00 PM - 12:00 AM'],
    ['Thursday', '5:00 PM - 12:00 AM'],
    ['Friday', '5:00 PM - 1:00 AM'],
    ['Saturday', '12:00 PM - 2:00 AM'],
    ['Sunday', '11:00 AM - 10:00 PM'],
  ],
}

export const photos = {
  hero: [
    'https://cdn6.localdatacdn.com/images/7301351/d_brew_city_kitchen_cocktails_photo.jpg?q=69f71cc403cf5',
    'https://cdn6.localdatacdn.com/images/7301351/m_brew_city_kitchen_cocktails_photo.jpg?q=69f71cc403cee',
  ],
  gallery: [
    {
      src: 'https://cdn6.localdatacdn.com/images/7301351/d_brew_city_kitchen_cocktails_photo.jpg?q=69f71cc403cf5',
      alt: 'Brew City Kitchen & Cocktails shrimp pasta, wings, and fried fish collage',
    },
    {
      src: 'https://cdn6.localdatacdn.com/images/7301351/m_brew_city_kitchen_cocktails_photo.jpg?q=69f71cc403cee',
      alt: 'Brew City Kitchen & Cocktails collard greens, catfish, wings, and French toast collage',
    },
  ],
}

export const menu = [
  {
    category: 'Appetizers',
    item: 'BC Wings and Fries',
    description: 'Crisp sauced wings served over fries, built for sharing before the night opens up.',
    price: '$18.00',
    media: {
      type: 'image',
      src: photos.gallery[1].src,
      position: '0% 100%',
    },
  },
  {
    category: 'Appetizers',
    item: 'Brew Battered Shrimp',
    description: 'Golden battered shrimp with a Southern bar bite feel and a crisp finish.',
    price: '$15.00',
    media: {
      type: 'image',
      src: photos.gallery[1].src,
      position: '100% 100%',
    },
  },
  {
    category: 'Main Course',
    item: 'BC Bayou Catfish',
    description: 'A soulful catfish entree with the comfort-food richness guests expect here.',
    price: '$28.00',
    media: {
      type: 'image',
      src: photos.gallery[1].src,
      position: '0% 0%',
    },
  },
  {
    category: 'Main Course',
    item: 'BC Alfredo Pasta',
    description: 'Creamy pasta with a Cajun-leaning, indulgent dinner-service feel.',
    price: '$16.00',
    media: {
      type: 'image',
      src: photos.gallery[1].src,
      position: '100% 0%',
    },
  },
  {
    category: 'Brunch',
    item: 'Freestyle French Toast',
    description: 'Brioche loaf French toast with assorted side ingredients for a weekend brunch plate.',
    price: '$20.00',
    media: {
      type: 'image',
      src: photos.gallery[1].src,
      position: '100% 100%',
    },
  },
  {
    category: 'Brunch',
    item: 'Catfish Basket',
    description: 'A brunch basket with fried catfish comfort and a Southern plate feel.',
    price: '$20.00',
    media: {
      type: 'image',
      src: photos.gallery[1].src,
      position: '0% 0%',
    },
  },
  {
    category: 'Drinks',
    item: 'Top Shelf Lemon Drop Martini',
    description: 'A top-shelf citrus martini and guest-callout cocktail from the Toast menu.',
    price: '$15.00',
    media: {
      type: 'drink',
      tone: 'lemon',
    },
  },
  {
    category: 'Drinks',
    item: 'Upside Down Mimosa',
    description: 'A brunch cocktail with bright champagne sparkle and weekend energy.',
    price: '$12.00',
    media: {
      type: 'drink',
      tone: 'mimosa',
    },
  },
  {
    category: 'Drinks',
    item: 'Mimosa',
    description: 'Classic brunch bubbles listed on the cocktail menu.',
    price: '$6.00',
    media: {
      type: 'drink',
      tone: 'mimosa',
    },
  },
]

export const reviews = [
  {
    name: 'Taneesha Herndon',
    date: 'Jun 01, 2025',
    text: 'I made reservations for Saturday brunch and my server DJ was phenomenal. He made great recommendations, was funny, and very accommodating. The food came out fast and was extremely flavorful.',
  },
  {
    name: "Eshaunte' Williams",
    date: 'Apr 25, 2025',
    text: 'The food is good and the vibes are definitely there. I recommend the omelet. The DJ was playing hit after hit. Definitely one of the best brunch spots in Dallas.',
  },
  {
    name: 'Jordan Johnson',
    date: 'Apr 19, 2025',
    text: 'The wings and onion rings were fantastic. Drinks and vibes at the bar were top notch. The live band and DJ made it a grown, sexy vibe.',
  },
  {
    name: 'Ronya',
    date: 'Feb 23, 2025',
    text: 'Good food, music, and energy. The brunch shrimp and grits will have you cleaning the plate, and the lemon drops come with a thick sugar rim.',
  },
]

export const schema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: business.name,
  image: photos.gallery.map((photo) => photo.src),
  description: business.concept,
  servesCuisine: business.cuisine,
  priceRange: business.priceRange,
  telephone: business.phoneDisplay,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '3427 E Trinity Mls Rd Suite 700',
    addressLocality: 'Dallas',
    addressRegion: 'TX',
    postalCode: '75287',
    addressCountry: 'US',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
  },
  openingHoursSpecification: business.hours
    .filter(([, value]) => value !== 'Closed')
    .map(([day, value]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: day,
      opens: value.split(' - ')[0],
      closes: value.split(' - ')[1],
    })),
  url: business.directionsUrl,
}
