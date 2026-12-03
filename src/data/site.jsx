// All site content lives here — edit text, phone numbers, projects etc. in this one file.

export const company = {
  name: 'SunPower EPC Pvt. Ltd.',
  short: 'SunPower EPC',
  since: 2017,
  address: 'Plot no.1, 6B, Airport road, Adipur - Gandhidham - kutch',
  email: 'sales@sunpowerenergy.in',
  phones: [
    { label: '+91 9099 277 377', tel: '+919099277377' },
    { label: '+91 99 7864 7864', tel: '+919978647864' },
  ],
  mapLink:
    'https://maps.google.com/maps?q=SUNPOWER%20EPC%20PVT%20LTD%201%2C%20Ward%2C%206B%2C%20Plot%20No%2C%20Ward%206%2C%20Adipur%2C%20Gandhidham%2C%20Gujarat%20370205',
  mapEmbed:
    'https://maps.google.com/maps?q=SUNPOWER%20EPC%20PVT%20LTD%201%2C%20Ward%2C%206B%2C%20Plot%20No%2C%20Ward%206%2C%20Adipur%2C%20Gandhidham%2C%20Gujarat%20370205&t=m&z=18&output=embed&iwloc=near',
  social: {
    instagram: 'https://www.instagram.com/sunpowerkutch/',
    facebook: 'https://www.facebook.com/SunPowerGujarat',
    linkedin: 'https://www.linkedin.com/in/sunpower-energy-systems-134146204/',
  },
  aboutVideo: 'https://www.youtube.com/watch?v=MLpWrANjFbI',
}

export const products = [
  {
    slug: 'industrial-or-commercial-solar-rooftops',
    title: 'Industrial / Commercial Solar Rooftops',
    cardTitle: 'Industrial Solar Rooftops',
    card: 'Optimize space and reduce energy costs with our industrial solar rooftops, helping you achieve energy independence and support a sustainable future.',
    image: '/images/products/Industrial-or-Commercial-Solar-Rooftops.jpg',
    icon: '/images/products/Industrial-or-Commercial-Solar-Rooftops-icon.svg',
    gallery: [
      '/images/products/Industrial-or-Commercial-Solar-Rooftops-01.jpg',
      '/images/products/Industrial-or-Commercial-Solar-Rooftops-02.jpg',
      '/images/products/Industrial-or-Commercial-Solar-Rooftops-03.jpg',
    ],
    headline: 'Let your business grow under the power of the sun',
    intro:
      'Our Industrial and Commercial Rooftop solutions are engineered to handle large-scale energy demands for factories, offices, warehouses, malls, educational institutions, and more.',
    usage:
      'Perfect for manufacturing units, corporate buildings, hospitals, hotels, schools, and showrooms – especially those with high daytime energy usage.',
    requirements: [
      'Large shadow-free rooftop',
      'Monthly electricity bill for energy profiling',
      'Structural feasibility of the building',
    ],
    subsidy: (
      <>
        While commercial users do not get central subsidies, <strong>Accelerated Depreciation (AD)</strong> benefits,{' '}
        <strong>custom duty waivers</strong>, and <strong>state-specific incentives</strong> make it financially
        attractive. We help you make the most of these schemes.
      </>
    ),
    benefits: [
      'Drastically reduce operational costs',
      '25+ years of energy savings',
      'Green branding & sustainability compliance',
      'Quick ROI: 2–3 years',
      'Protection against rising power tariffs',
    ],
    process: [
      'Energy audit & financial analysis',
      'Engineering & design',
      'Approvals & documentation',
      'Turnkey installation',
      'Monitoring & AMC (Annual Maintenance Contracts)',
    ],
  },
  {
    slug: 'ground-mounted-solar-panels',
    title: 'Ground Mounted Solar Panels',
    cardTitle: 'Ground Mounted Solar Panels',
    card: 'Our ground-mounted solar panels are ideal for large-scale solar farms. They provide high efficiency and durability in tough conditions for reliable performance.',
    image: '/images/products/Ground-Mounted-Solar-Panels.jpg',
    icon: '/images/products/Ground-Mounted-Solar-Panels-icon.svg',
    gallery: [
      '/images/products/Ground-Mounted-Solar-Panels-01.jpg',
      '/images/products/Ground-Mounted-Solar-Panels-02.jpg',
      '/images/products/Ground-Mounted-Solar-Panels-03.jpg',
    ],
    headline: 'Power your land, empower your future.',
    intro:
      'Ground Mounted Solar Systems are ideal for clients who have unused open land and want to generate large-scale solar energy – either for captive use or to sell back to the grid.',
    usage: 'Farms, factories, institutional campuses, solar parks, large housing societies, and government lands.',
    requirements: [
      'Access to transmission or grid connectivity',
      'Minimum 3.5 acres of land per MW (can vary)',
      'Clearance from DISCOMs (we assist you end-to-end)',
    ],
    subsidy: (
      <>
        Large-scale ground-mounted private-use systems may not receive central subsidies, but{' '}
        <strong>open access models, net metering, banking options</strong>, and <strong>state-specific incentives</strong>{' '}
        apply. We offer full assistance with permissions and policies.
      </>
    ),
    benefits: [
      'Ideal for large energy demands',
      'Better cooling & efficiency than rooftop systems',
      'Optimal tilt and direction for maximum yield',
      'Scalable capacity',
      'Suitable for remote or high-power areas',
    ],
    process: [
      'Feasibility study & land evaluation',
      'Regulatory & land approvals',
      'System design & grid tie-in planning',
      'Construction & commissioning',
      'Long-term support & performance tracking',
    ],
  },
  {
    slug: 'residential-solar-rooftops',
    title: 'Residential Solar Rooftops',
    cardTitle: 'Residential Solar Rooftops',
    card: 'Cut energy bills and go green with our residential rooftop solar systems, designed for easy installation and seamless integration into any home.',
    image: '/images/products/Residential-Solar-Rooftops.jpg',
    icon: '/images/products/Residential-Solar-Rooftops-icon.svg',
    gallery: [
      '/images/products/Residential-Solar-Rooftops-01.jpg',
      '/images/products/Residential-Solar-Rooftops-02.jpg',
      '/images/products/Residential-Solar-Rooftops-03.jpg',
    ],
    headline: "Your home's power, now from the sun",
    intro:
      'Harness solar energy right from your rooftop! Our Residential Solar Rooftop systems are perfect for homeowners who want to reduce electricity bills, become energy-independent, and support a sustainable future.',
    usage:
      'Apartments, villas, bungalows, and societies – any house with access to sunlight for 4-5 hours a day is eligible.',
    requirements: [
      'Shadow-free rooftop space (preferably south-facing)',
      'Structural stability of the roof',
      'Basic electrical load information from your utility bill',
    ],
    subsidy: (
      <>
        The <strong>Government of India offers subsidies up to 40%</strong> for residential solar projects (under the PM
        Surya Ghar Yojana and similar state-specific schemes). We assist you with paperwork and guide you through the
        subsidy application.
      </>
    ),
    benefits: [
      'Save up to 90% on your electricity bill',
      'Low maintenance',
      'ROI in 3-5 years',
      'Increases property value',
      'Eco-friendly power generation',
    ],
    process: [
      'Site survey & load analysis',
      'Customized system design',
      'Subsidy & net-metering application',
      'Installation & commissioning',
      'Ongoing support & maintenance',
    ],
  },
]

// Order used on the home page product cards
export const homeProductOrder = ['ground-mounted-solar-panels', 'residential-solar-rooftops', 'industrial-or-commercial-solar-rooftops']

export const projects = [
  { capacity: '1000 KW', name: 'BHARAT FOODS CO-OP LTD', location: 'MITHI ROHAR, GANDHIDHAM - KUTCH', image: 'bharat-foods-co-op-ltd' },
  { capacity: '1500 KW', name: 'CARBON EDGE INDUSTRIES LTD', location: 'PATRI, MUNDRA - KUTCH', image: 'carbon-edge-industries-ltd' },
  { capacity: '300 KW', name: 'FRIENDS GROUP', location: 'GANDHIDHAM, KUTCH', image: 'friends-group' },
  { capacity: '400 KW', name: 'SUN POLYFILMS', location: 'BHIMASAR, GANDHIDHAM - KUTCH', image: 'sun-polyfilms' },
  { capacity: '75 MW', name: 'KHAVDA ADANI RE PARK', location: 'KHAVDA, KUTCH', image: 'khavda-adani-re-park' },
  { capacity: '500 KW', name: 'NATURAL PETROCHEMICALS', location: 'BHIMASAR - KUTCH', image: 'natural-petrochemicals' },
  { capacity: '245 KW', name: 'KAMAL TIMBER', location: 'BHIMASAR - KUTCH', image: 'kamal-timber' },
  { capacity: '240 KW', name: 'U S CLOTHING', location: 'KASEZ - KUTCH', image: 'u-s-clothing' },
  { capacity: '225 KW', name: 'K D MOTORS GROUP', location: 'BHUJ - KUTCH', image: 'k-d-motors-group' },
  { capacity: '180 KW', name: 'ASEAN BOX CORPORATION', location: 'MITHI ROHAR - KUTCH', image: 'asean-box-corporation' },
  { capacity: '145 KW', name: 'MK PINE', location: 'GANDHIDHAM - KUTCH', image: 'm-k-pine' },
  { capacity: '120 KW', name: 'MK TIMBER', location: 'GANDHIDHAM - KUTCH', image: 'm-k-timber' },
  { capacity: '120 KW', name: 'UTKAL LUMBERS', location: 'MITHI ROHAR GIDC, GANDHIDHAM - KUTCH', image: 'utkal-lumbers' },
  { capacity: '75 KW', name: 'NAVJIVAN NATURE CURE CENTRE', location: 'MANDVI - KUTCH', image: 'navjivan-nature-cure-centre' },
  { capacity: '100 KW', name: 'B S INDUSTRIES', location: 'GANDHIDHAM - KUTCH', image: 'b-s-industries' },
].map((p) => ({ ...p, image: `/images/projects/${p.image}.jpg` }))

export const competencies = [
  { icon: 'engineering', title: 'Engineering', text: 'Expert feasibility studies, structural design, and electrical planning.' },
  { icon: 'designing', title: 'Designing', text: 'Comprehensive layout planning and structural integrity assessments.' },
  { icon: 'finance', title: 'Financial Assistance', text: 'Tailored financing solutions and feasibility analysis.' },
  { icon: 'approvals', title: 'Approvals & Liaisoning', text: 'Dedicated team handling government approvals and net metering processes.' },
]

export const highlights = ['Expert Engineering', 'Seamless Installation', 'Reliable Maintenance', 'Skilled Technical Team']

export const steps = [
  { title: 'Make Appointment', text: 'Reach out to us and schedule a consultation at your convenience. Our team is ready to understand your energy needs and goals.' },
  { title: 'Consultation & Site Visit', text: 'We visit your site to assess feasibility and gather essential data. Based on this, we provide expert guidance and a customized solar solution.' },
  { title: 'System Design & Installation', text: 'Our in-house engineers design a robust, efficient system tailored to your property. We handle installation with safety, precision, and care.' },
  { title: 'Project Execution & Commissioning', text: 'From government approvals to system testing and commissioning, we ensure your solar project is fully operational and optimized for performance.' },
]

export const stats = [
  { value: 70, suffix: '+', label: 'Trained Staff' },
  { value: 4500, suffix: '+', label: 'Projects Completed' },
  { value: 8, suffix: '+', label: 'Years of Experience', pad: 2 },
  { value: 25000, suffix: 'KW', label: 'Power Generated' },
]

// NOTE: these testimonials and team members were placeholder content on the old site.
// Replace them with real ones (or delete the section in Home.jsx / About.jsx).
export const testimonials = [
  { text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua  Ut enim ad minim veniam', name: 'Regan Traynor', role: 'Entrepreneur' },
  { text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua  Ut enim ad minim veniam', name: 'Maisha Dunn', role: 'Entrepreneur' },
  { text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua  Ut enim ad minim veniam', name: 'Reis Leonard', role: 'Businessman' },
]

export const team = [
  { name: 'Addison Burn', role: 'Engineer', image: '/images/team/team-1.jpg' },
  { name: 'Roxie Hodgson', role: 'CEO Syngenic', image: '/images/team/team-2.jpg' },
  { name: 'Maxine Wynn', role: 'Engineer', image: '/images/team/team-3.jpg' },
]
