export const siteConfig = {
  brand: 'Easy Hire',
  city: 'Mysore',
  state: 'Karnataka',
  phone: '9880218707',
  phoneLink: '+919880218707',
  whatsapp: '919880218707',
  whatsappDisplay: '+91 98802 18707',
  email: 'baqermohammed929@gmail.com',
  address: '#3423 Pulikeshi Road, Tilak Nagar, Mysore, Karnataka 570001',
  tagline: 'Airport taxis & outstation cabs, made simple.',
  title: 'Airport Taxi & Outstation Cabs in Mysore | Easy Hire',
  description: 'Book a driver-included taxi from Mysore to Bengaluru Airport, Ooty, Wayanad, Coorg and destinations across South India. Enquire with Easy Hire by WhatsApp, phone or email.',
  copy: {
    heroKicker: 'MYSORE, KARNATAKA',
    heroHeadline: ['Airport taxis &', 'outstation cabs', 'in Mysore.'],
    heroDescription: 'Reliable rides to Bengaluru Airport, Ooty, Wayanad and beyond.',
    quickRoutePrompt: 'Where are you headed?',
    contactCardEyebrow: 'LOCAL TEAM, DIRECT CONTACT',
    contactCardTitle: 'Talk to us',
    fleetEyebrow: 'DRIVER-INCLUDED CARS',
    fleetTitle: 'A comfortable ride for your group.',
    fleetDescription: 'Choose a vehicle to include it in your trip enquiry.',
    fleetDisclaimer: 'Passenger and luggage capacities are approximate. Confirm vehicle details when you enquire.',
    howEyebrow: 'SIMPLE FROM THE START',
    howTitle: 'Three steps to your ride.',
    ctaEyebrow: 'YOUR NEXT TRIP STARTS HERE',
    ctaTitle: 'Planning a trip?',
    ctaHighlight: 'Tell us where you’re headed.',
    ctaDescription: 'Airport transfers and outstation cabs from Mysore.',
    mapDisclaimer: 'Map location is approximate. Confirm the pickup point with Easy Hire.',
  },
  links: {
    instagram: '',
    facebook: '',
  },
  nav: [
    { label: 'Cars', href: '#cars' },
  ],
  showReviews: false,
  reviews: [],
}

export const destinations = [
  { name: 'Bengaluru International Airport', shortName: 'Bengaluru Airport', distance: 'Approx. 170 km', duration: 'Around 3–4 hours', type: 'airport-drop', pickup: 'Mysore', drop: 'Bengaluru International Airport' },
  { name: 'Ooty', shortName: 'Ooty', distance: 'Approx. 150 km', duration: 'Around 4–5 hours', type: 'outstation', pickup: 'Mysore', drop: 'Ooty' },
  { name: 'Wayanad (Kalpetta)', shortName: 'Wayanad', distance: 'Approx. 140 km', duration: 'Around 3–4 hours', type: 'outstation', pickup: 'Mysore', drop: 'Wayanad (Kalpetta)' },
  { name: 'Coorg (Madikeri)', shortName: 'Coorg', distance: 'Approx. 120 km', duration: 'Around 3–4 hours', type: 'outstation', pickup: 'Mysore', drop: 'Coorg (Madikeri)' },
  { name: 'Bandipur', shortName: 'Bandipur', distance: 'Approx. 80 km', duration: 'Around 1.5–2.5 hours', type: 'outstation', pickup: 'Mysore', drop: 'Bandipur' },
  { name: 'Kabini', shortName: 'Kabini', distance: 'Approx. 80 km', duration: 'Around 2–2.5 hours', type: 'outstation', pickup: 'Mysore', drop: 'Kabini' },
  { name: 'Bengaluru City', shortName: 'Bengaluru City', distance: 'Approx. 145 km', duration: 'Around 2.5–3.5 hours', type: 'outstation', pickup: 'Mysore', drop: 'Bengaluru City' },
]

export const cars = [
  { name: 'Toyota Innova Crysta', passengers: 7, ac: '[CONFIRM WITH OWNER]', driverIncluded: true, bestFor: 'Families and groups travelling to the airport or outstation.' },
  { name: 'Toyota Innova', passengers: 7, ac: '[CONFIRM WITH OWNER]', driverIncluded: true, bestFor: 'Family trips and small groups with extra luggage.' },
  { name: 'Toyota Etios', passengers: 4, ac: '[CONFIRM WITH OWNER]', driverIncluded: true, bestFor: 'Airport and city trips for a small group.' },
  { name: 'Maruti Swift Dzire', passengers: 4,ac: '[CONFIRM WITH OWNER]', driverIncluded: true, bestFor: 'Airport and city trips for a small group.' },
]

export const quickRoutes = [
  { label: 'Mysore to Bengaluru Airport' },
  { label: 'Bengaluru Airport to Mysore' },
  { label: 'Ooty' },
  { label: 'Wayanad' },
]

export const howItWorks = [
  { title: 'Call or message us', description: 'Use the enquiry form, call, or WhatsApp Easy Hire.' },
  { title: 'Tell us about your trip', description: 'Share where you are going and when you need a car.' },
  { title: 'We confirm your ride', description: 'Our team will contact you with the trip details.' },
]

export const tripTypes = [
  { id: 'airport-drop', label: 'Airport drop', route: 'Mysore → Airport' },
  { id: 'airport-pickup', label: 'Airport pickup', route: 'Airport → Mysore' },
  { id: 'outstation', label: 'Outstation trip', route: 'Mysore → Destination' },
  { id: 'other', label: 'Other', route: 'Custom route' },
]

export const whatsappUrl = (message) => {
  const digits = siteConfig.whatsapp.replace(/\D/g, '')
  const internationalNumber = digits.length === 10 ? `91${digits}` : digits
  return `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`
}
