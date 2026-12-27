// All site content lives here — edit text, numbers, images without touching components.
// Items marked "PLACEHOLDER" are sample content: replace with real data before launch.

const u = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const brand = {
  name: 'URBANNEST PROPERTIES',
  tagline: 'Real Estate & Development',
  mark: 'U',
  logo: '/images/urbannest-logo.svg',
}

export const contact = {
  phone: '+91-98765 43210',
  phoneHref: '+919876543210',
  email: 'hello@urbannest.example',
  address: '123 Demo Road, Sample City – 000000',
  shortAddress: 'Sample City',
  // Add the real profile URLs here; icons appear only for entries that exist.
  socials: [
    { name: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
    { name: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
    { name: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' },
  ] as { name: string; href: string; icon: 'facebook' | 'instagram' | 'youtube' | 'linkedin' }[],
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'What We Offer', href: '/what-we-offer' },
  { label: 'Contact', href: '/contact' },
]

export const moreNavLinks = [
  { label: 'Gallery', href: '/gallery' },
  { label: 'Achievers', href: '/achievers' },
  { label: 'Blacklisted', href: '/blacklisted' },
  { label: 'Career', href: '/career' },
]

// Banner text follows OSR Realtech: pill label → heading (2nd line italic) → bordered subtext → 2 buttons
export const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80',
    label: '15+ Years of Real Estate Excellence • Sample City & Metro Region',
    title: 'Luxury Farmhouses',
    accent: 'in Sample City & Region.',
    subtitle: 'Trusted real estate developer in Greenfield City. Farmhouses, Residential Plots, Farm Plots & Gated Communities.',
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=80',
    label: '700+ Farmhouses Developed • Greenfield, Lakeview & Hillcrest',
    title: 'Redefining Countryside',
    accent: 'Luxury Living.',
    subtitle: 'Open landscapes, private retreats and modern comfort — just minutes from Metro Region.',
  },
  {
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80',
    label: 'Near North Gate Airport • Central Corridor',
    title: 'Invest Where Growth',
    accent: 'Is Headed.',
    subtitle: 'Residential plots and farm land in high-potential growth corridors, with complete legal clarity.',
  },
]

// Dvayu-style "Who We Are"
export const whoWeAre = {
  title: 'UrbanNest Properties: Luxury Farmhouses in Sample City',
  body: 'At <strong>UrbanNest Properties</strong>, we create more than just farmhouses — we create experiences. With <strong>15+ years of expertise in real estate and land development</strong>, our mission is to bring you premium farmhouse living that feels worlds away from the city, yet just minutes from it.',
  badge: { value: '700+', label: 'Farmhouses Developed' },
  image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
  circle: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
}

// OSR-style numbers card. Values marked * are sample values — confirm with the client.
export const stats = [
  { value: 19, suffix: '+', label: 'Years of Excellence' },
  { value: 5000, suffix: '+', label: 'Happy Families Served' },
  { value: 700, suffix: '+', label: 'Farmhouses Developed*' },
  { value: 5, suffix: '', label: 'Featured Developments' },
]

// OSR-style project cards. Data aligned to the live UrbanNest Properties reference site.
export const projects = [
  {
    name: 'Greenview Residences',
    slug: 'greenview-residences',
    status: 'Now Selling',
    type: 'Residential Plots',
    city: 'Greenfield City',
    location: 'Near North Gate Airport, Riverfront, Central Corridor',
    image: u('1600607687939-ce8a6c25118c'),
    text: 'UrbanNest presents a premium residential project near North Gate Airport with plot options and modern amenities.',
    shortSummary: 'A premium residential plot destination near the upcoming North Gate Airport corridor, designed for future-focused families and investors seeking long-term value.',
    price: 'Price on Request',
    area: 'Near International Airport',
    possession: 'Registration / Immediate Booking',
    overview: 'UrbanNest presents a luxurious residential project on the Central Corridor near North Gate Airport. The plots are available with modern and essential amenities in multiple sizes.',
    highlights: ['Near North Gate International Airport', 'Central Corridor connectivity', 'Residential plots with modern amenities', 'Strong appreciation potential'],
    amenities: ['Clubhouse', 'Swimming Pool', 'Fitness Centre', 'Playground', 'Security', 'Green Landscape'],
    gallery: [
      u('1600607687939-ce8a6c25118c'),
      u('1600607687920-4e2a09cf159d'),
      u('1600047509807-ba8f99d2cdde'),
    ],
  },
  {
    name: 'Lakeview Retreat',
    slug: 'lakeview-retreat',
    status: 'Now Selling',
    type: 'Farmhouse',
    city: 'Lakeview Town',
    location: 'Lakeside, Heritage Town, Lakeview',
    image: u('1600566753086-00f18fb6b3ea'),
    text: 'A luxury farmhouse opportunity in Lakeside, Lakeview Town with open skies, spiritual serenity, and ultra-luxury lifestyle appeal.',
    shortSummary: 'An ultra-luxury farmhouse destination blending green surroundings, modern comfort, and spiritual calm in the heart of Lakeview Town.',
    price: 'Price on Request',
    area: 'Farmhouse Plots',
    possession: 'Immediate Registration',
    overview: 'An opportunity for dreamers to make their dream of building a luxurious Farm House in the heart of city. A lush green with breath-taking view of sunrise is the new way of Ultra luxury lifestyle. Invest today, Build now.',
    highlights: ['Demo University', 'Sample Medical College', 'Central Temple', 'Lakeview Temple', 'Central Corridor', 'North Gate International Airport'],
    amenities: ['Club House', 'Swimming Pool', 'Cricket Ground', 'GYM', 'Kids Play Area', 'Helipad (Proposed)', 'Stud Farming', 'Horse Riding', 'Restaurant', 'Golf Chip & Putt'],
    gallery: [
      u('1600566753086-00f18fb6b3ea'),
      u('1600607687939-ce8a6c25118c'),
      u('1600585154340-be6161a56a0c'),
    ],
  },
  {
    name: 'Hillcrest Enclave',
    slug: 'hillcrest-enclave',
    status: 'Delivered',
    type: 'Residential Plots',
    city: 'Lakeview Town',
    location: 'Lakeview Expressway, Near North Gate Airport',
    image: u('1600047509807-ba8f99d2cdde'),
    text: 'A delivered residential project on the Lakeview Town NH2 Expressway with plots sized from 100 Sq. Yds to multiple sizes.',
    shortSummary: 'A delivered community project with plot options and essential amenities, ideal for buyers seeking practical, secure, and lifestyle-driven land ownership.',
    price: 'Price on Request',
    area: '100 Sq. Yds to Multiple Sizes',
    possession: 'Delivered',
    overview: 'UrbanNest presents you the luxurious residential project which is situated on Lakeview Town NH2 Expressway, Near North Gate International Airport. The plots are available with all types of amenities that are both basic and modern ranging from 100 Sq. Yds To Multiple Size.',
    highlights: ['Lakeview Town NH2 Expressway', 'Near North Gate Airport', 'Delivered project', 'Plots with modern amenities'],
    amenities: ['Security', 'Road Infrastructure', 'Green Planning', 'Community Amenities'],
    gallery: [
      u('1600047509807-ba8f99d2cdde'),
      u('1600566753086-00f18fb6b3ea'),
      u('1600607687920-4e2a09cf159d'),
    ],
  },
  {
    name: 'Sunrise Farms',
    slug: 'sunrise-farms',
    status: 'Fresh Launch',
    type: 'Farm Plots',
    city: 'Greenfield City',
    location: 'Sunrise Farms, Greenfield City',
    image: u('1600607687920-4e2a09cf159d'),
    text: 'A premium farm-plot community in Greenfield City combining highway access, lifestyle comfort, and investment potential.',
    shortSummary: 'A premium township in Greenfield City that blends city access with green, serene living and strategic investment upside.',
    price: 'Price on Request',
    area: 'Farm Plots',
    possession: 'Pre-launch',
    overview: 'Located in the thriving and rapidly developing city of Greenfield City, our township offers the best of both worlds - the convenience of city living combined with the serenity of a suburban community. With easy access to major highways, our location is unbeatable.',
    highlights: ['Demo University', 'Sports District', 'Community Stadium', 'International Budha Circuit', 'Central Corridor', 'Greenfield City International Airport', 'Tech District', 'Studio District'],
    amenities: ['Road Connectivity', 'Landscape Planning', 'Community Lifestyle', 'Secure Entry'],
    gallery: [
      u('1600607687920-4e2a09cf159d'),
      u('1600607687939-ce8a6c25118c'),
      u('1600047509807-ba8f99d2cdde'),
    ],
  },
  {
    name: 'Verdant Valley',
    slug: 'verdant-valley',
    status: 'Delivered',
    type: 'Farmhouse',
    city: 'Hillcrest',
    location: 'Hillcrest, Demo State',
    image: u('1600585154340-be6161a56a0c'),
    text: 'A serene farmhouse retreat in the hills of Hillcrest with fresh air, open views, and a peaceful premium lifestyle.',
    shortSummary: 'A beautiful hill-side farmhouse destination delivering privacy, open views, and calm luxury in the heart of Hillcrest.',
    price: 'Price on Request',
    area: 'Hillside Farmhouse Retreat',
    possession: 'Delivered',
    overview: 'Are you looking for a peaceful and serene retreat from the hustle and bustle of city life? Look no further! Our real estate property in the hills offers breathtaking views and a chance to escape the noise and stress of daily life. Nestled in the rolling hills, this property is the perfect place to call home.',
    highlights: ['Peaceful hill lifestyle', 'Breathtaking views', 'Private deck / patio living', 'Fresh air and serenity'],
    amenities: ['Private Deck', 'Natural Views', 'Open Landscapes', 'Luxury Living'],
    gallery: [
      u('1600585154340-be6161a56a0c'),
      u('1600566753086-00f18fb6b3ea'),
      u('1600607687920-4e2a09cf159d'),
    ],
  },
]

// Leadership — names, titles and lines from urbannest.example "Meet the Team".
// Add a `photo` path (e.g. '/images/vansh-thakur.jpg') to show a portrait instead of the monogram.
export const directors = {
  kicker: 'Leadership',
  title: 'The Minds Behind',
  accent: 'UrbanNest Properties.',
  intro: 'Founded in Greenfield City, UrbanNest Properties is guided by Chairman / Founder Alex Morgan, with 19 years of real estate experience, and Co-Founder Jordan Lee, with 12 years in the field. Together, they bring more than 31 years of industry experience to land development, project planning, and long-term client relationships.',
  people: [
    {
      name: 'Alex Morgan',
      role: 'Chairman / Founder',
      initials: 'AM',
      quote: '19 years of experience in real estate.',
      bio: 'With 19 years of experience in real estate, Chairman / Founder Alex Morgan leads the company’s vision and long-term direction. His work focuses on identifying promising locations, shaping considered developments, and keeping customer confidence at the centre of every decision.',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80',
    },
    {
      name: 'Jordan Lee',
      role: 'Co-Founder',
      initials: 'JL',
      quote: '12 years of experience in real estate.',
      bio: 'With 12 years of experience in real estate, Co-Founder Jordan Lee supports project development and day-to-day leadership. He focuses on thoughtful planning, clear communication, and building lasting relationships with customers and partners.',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
    },
  ],
}

export const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Capital City',
    quote: 'The service provided by UrbanNest Properties was incredible. They helped me to clear all my doubts & queries about purchasing the property. Thanks for all your help & support.',
    draft: false,
  },
  {
    name: 'Sample Review 02',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 03',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 04',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 05',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 06',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 07',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 08',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 09',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 10',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 11',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 12',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 13',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 14',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
  {
    name: 'Sample Review 15',
    role: 'Draft — replace with approved client feedback',
    quote: 'Add an approved client review here before publishing this testimonial.',
    draft: true,
  },
]

// Dvayu-style "What We Offer": FAQ on the left, 2×2 tiles on the right (tiles with `image` show a photo)
export const offer = {
  title: 'Farms That Transform Your Living Experience',
  tiles: [
    { title: 'Spacious Landscaped Gardens' },
    { title: 'Living and Dining Spaces', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80' },
    { title: 'Parking and Security Systems', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80' },
    { title: 'Private Swimming Pools' },
  ],
  faqs: [
    { q: 'How far are your farmhouses from Capital City?', a: 'Our Greenfield City projects are around <strong>15 minutes from Capital City</strong>, with easy access via the Greenfield City Expressway — ideal for both weekend getaways and long-term living.' },
    { q: 'Can I customize the design of my farmhouse?', a: 'Yes. We offer flexible layout options and design support so your farmhouse reflects your style.' },
    { q: 'Is this a good investment option?', a: 'Rapid development across Greenfield City and the Central Corridor, along with rising demand, gives our projects strong appreciation potential — a lifestyle and a financial investment.' },
  ],
}

export const footer = {
  tagline: 'Experience modern farmhouse living surrounded by greenery, comfort, and peace — all just minutes away from Greenfield City.',
  quickLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Our Directors', href: '/#directors' },
    { label: 'What We Offer', href: '/what-we-offer' },
    { label: 'Our Achievers', href: '/achievers' },
    { label: 'Blacklisted Notice', href: '/blacklisted' },
    { label: 'Testimonials', href: '/#testimonials' },
    { label: 'Career', href: '/career' },
  ],
  findUs: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Book a Site Visit', href: '/contact' },
    { label: 'Call Us', href: `tel:${contact.phoneHref}` },
  ],
}
