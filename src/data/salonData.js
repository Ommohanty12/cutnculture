export const SALON_INFO = {
  name: 'Cut Culture',
  subtitle: "Premium Men's Salon",
  tagline: 'Define Your Look',
  scriptTagline: 'Style Speaks Before You Do.',
  isDemo: true,
  demoNotice:
    ' Interactive Demo Website — Service rates and online slot booking shown here are sample previews. Call the salon directly to confirm current pricing and walk-in availability.',
  address: {
    short: 'Dimna Road, Mango, Jamshedpur',
    full: 'Teachers Colony, Murti Line, Dimna Road, Mango, Jamshedpur, Jharkhand 831012',
    landmark: 'Around Madhusudan Building / Subash Colony area on Dimna Road',
    city: 'Jamshedpur',
    state: 'Jharkhand',
    pincode: '831012',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Teachers+Colony+Murti+Line+Dimna+Road+Mango+Jamshedpur+Jharkhand+831012',
  },
  phones: [
    {
      label: 'Primary (Local Promo)',
      number: '9431150509',
      display: '+91 94311 50509',
      href: 'tel:+919431150509',
      whatsapp: 'https://wa.me/919431150509',
    },
    {
      label: 'Salon Desk',
      number: '7481833326',
      display: '+91 74818 33326',
      href: 'tel:+917481833326',
      whatsapp: 'https://wa.me/917481833326',
    },
  ],
  hoursNote:
    'Hours listed from local social posts can shift occasionally — worth calling before you head over.',
  schedule: [
    { day: 'Friday', hours: '8:00 AM – 8:00 PM', open: true },
    { day: 'Saturday', hours: '8:00 AM – 8:00 PM', open: true },
    { day: 'Sunday', hours: '8:00 AM – 8:00 PM', open: true },
    { day: 'Monday', hours: '8:00 AM – 8:00 PM', open: true },
    { day: 'Tuesday', hours: '8:00 AM – 8:00 PM', open: true },
    { day: 'Wednesday', hours: '8:00 AM – 8:00 PM', open: true },
    { day: 'Thursday', hours: 'Closed', open: false },
  ],
};

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'haircuts', label: 'Haircuts & Fades' },
  { id: 'beard', label: 'Beard & Shave' },
  { id: 'colour', label: 'Hair Colour' },
  { id: 'facial', label: 'Facials & Face Care' },
  { id: 'spa', label: 'Hair Spa & Massage' },
];

export const SERVICES = [
  {
    id: 'haircuts-fades',
    category: 'haircuts',
    bannerTitle: 'Haircuts',
    title: 'Haircuts & Precision Fades',
    duration: '30 – 45 mins',
    demoPrice: '₹150 – ₹300*',
    popular: true,
    iconName: 'Scissors',
    description:
      'Tailored scissor cuts, skin fades, drop fades, and taper finishes crafted to match your head shape and daily style.',
    highlights: ['Classic & Executive Haircut', 'Skin / Mid / Taper Fade', 'Wash & Blow-Dry Styling'],
  },
  {
    id: 'beard-styling',
    category: 'beard',
    bannerTitle: 'Beard Styling',
    title: 'Beard Styling & Clean Shaves',
    duration: '20 – 35 mins',
    demoPrice: '₹100 – ₹220*',
    popular: true,
    iconName: 'Sparkles',
    description:
      'Sharp razor line-ups, sculpted beard geometry, or a traditional hot-towel clean shave with soothing aftershave care.',
    highlights: ['Precision Beard Sculpting', 'Royal Hot-Towel Clean Shave', 'Beard Conditioning Oil'],
  },
  {
    id: 'hair-colour',
    category: 'colour',
    bannerTitle: 'Hair Colour',
    title: 'Hair & Beard Colouring',
    duration: '45 – 75 mins',
    demoPrice: '₹350 – ₹900*',
    popular: false,
    iconName: 'Palette',
    description:
      'Rich natural black/brown coverage, ammonia-free touch-ups, or modern fashion streaks and highlights with gloss finish.',
    highlights: ['Global Hair Colour', 'Grey Blending & Root Touch-Up', 'Streaks & Highlights'],
  },
  {
    id: 'facial-care',
    category: 'facial',
    bannerTitle: 'Facial',
    title: 'Facials & Face Care',
    duration: '40 – 60 mins',
    demoPrice: '₹400 – ₹1,200*',
    popular: true,
    iconName: 'Sun',
    description:
      'Deep-pore cleansing, charcoal detox, de-tan rituals, and hydration facials formulated specifically for men’s skin.',
    highlights: ['Charcoal Detox Clean-Up', 'De-Tan & Brightening Care', 'Hydrating Men’s Facial'],
  },
  {
    id: 'hair-spa',
    category: 'spa',
    bannerTitle: 'Hair Spa',
    title: 'Nourishing Hair Spa',
    duration: '35 – 50 mins',
    demoPrice: '₹450 – ₹850*',
    popular: false,
    iconName: 'Droplets',
    description:
      'Restorative scalp and strand therapy with steam infusion to repair dryness, tame frizz, and boost hair strength.',
    highlights: ['Keratin Moisture Repair', 'Anti-Dandruff Scalp Ritual', 'Steam & Deep Conditioning'],
  },
  {
    id: 'relaxing-massage',
    category: 'spa',
    bannerTitle: 'Relaxing Massage',
    title: 'Relaxing Head & Shoulder Massage',
    duration: '20 – 40 mins',
    demoPrice: '₹200 – ₹450*',
    popular: false,
    iconName: 'HeartHandshake',
    description:
      'Unwind after a long day in Jamshedpur with rhythmic acupressure head, neck, and shoulder massage using aromatic oils.',
    highlights: ['Stress-Relief Champi', 'Neck & Shoulder Release', 'Cooling Menthol / Herbal Oil'],
  },
];

export const COMBO_PACKAGES = [
  {
    id: 'signature-refresh',
    badge: 'Most Popular Demo Combo',
    name: 'Cut & Beard Signature',
    items: ['Precision Haircut or Fade', 'Beard Styling / Clean Shave', 'Cooling Hair Wash & Styling'],
    duration: '60 mins',
    demoPrice: '₹299*',
  },
  {
    id: 'weekend-reset',
    badge: 'Deep Recharge',
    name: 'Weekend Grooming Reset',
    items: ['Haircut + Fade Finish', 'De-Tan Face Care Clean-Up', '20-Min Relaxing Head Massage'],
    duration: '85 mins',
    demoPrice: '₹699*',
  },
  {
    id: 'executive-ritual',
    badge: 'Full Makeover',
    name: 'The Culture Complete',
    items: ['Signature Cut & Beard Sculpt', 'Nourishing Hair Spa + Steam', 'Brightening Facial & Massage'],
    duration: '120 mins',
    demoPrice: '₹1,199*',
  },
];

export const TIME_SLOTS = [
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
  '07:00 PM',
];

export function getLiveSalonStatus() {
  // Compute status in Asia/Kolkata (IST) so local visitors see accurate Mango/Jamshedpur time
  const now = new Date();
  const istParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);

  const weekday = istParts.find((p) => p.type === 'weekday')?.value || 'Monday';
  const hour = Number(istParts.find((p) => p.type === 'hour')?.value || 12);
  const minute = Number(istParts.find((p) => p.type === 'minute')?.value || 0);
  const totalMinutes = hour * 60 + minute;

  if (weekday === 'Thursday') {
    return {
      isOpen: false,
      label: 'Closed Today (Thursday)',
      detail: 'Reopens Friday at 8:00 AM • Call to confirm',
      weekday,
    };
  }

  const openMins = 8 * 60; // 8:00 AM
  const closeMins = 20 * 60; // 8:00 PM
  const isOpen = totalMinutes >= openMins && totalMinutes < closeMins;

  return {
    isOpen,
    label: isOpen ? 'Open Now • Until 8:00 PM' : 'Currently Closed',
    detail: isOpen
      ? `${weekday} hours: 8:00 AM – 8:00 PM (IST)`
      : `Hours: Fri–Wed 8:00 AM – 8:00 PM (Closed Thu)`,
    weekday,
  };
}
