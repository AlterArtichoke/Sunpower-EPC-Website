// All site content lives here — edit text, phone numbers, projects etc. in this one file.

export const company = {
  name: 'Sun Power EPC Pvt. Ltd.',
  short: 'Sun Power EPC',
  since: 2017,
  address: 'Plot no.1, 6B, Airport road, Adipur - Gandhidham, Kutch - 370201',
  email: 'sales@sunpowerenergy.in',
  emailSubject: 'Enquiry from website', // pre-filled subject when someone clicks the email address
  phones: [
    { label: '+91 90992 77377', tel: '+919099277377' },
    { label: '+91 99786 47864', tel: '+919978647864' },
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

// Email link used across the site: opens the visitor's mail app with the subject filled in
company.mailto = `mailto:${company.email}?subject=${encodeURIComponent(company.emailSubject)}`

export const products = [
  {
    slug: 'ground-mounted-solar-panels',
    title: 'Ground Mounted Solar Solutions',
    cardTitle: 'Ground Mounted Solar Systems',
    card: 'Our ground-mounted solar systems are ideal for large-scale solar farms. They provide high efficiency and durability in tough conditions for reliable performance.',
    image: '/images/products/ground-mounted-solar-01.jpg',
    icon: '/images/products/Ground-Mounted-Solar-Panels-icon.svg',
    gallery: [
      '/images/products/ground-mounted-solar-01.jpg',
      '/images/products/Ground-Mounted-Solar-Panels-02.jpg',
      '/images/products/Ground-Mounted-Solar-Panels-03.jpg',
    ],
    heroVideo: { youtube: '5SmHFzS5Iec' }, // 5 MW drone shot (YouTube)
    showHsat: true, // in-house HSAT tracker section (components/HsatSection.jsx)
    videos: [{ youtube: '-AHW2MKw5vA', title: '5 MW ground-mounted tracker plant' }],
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
    slug: 'industrial-or-commercial-solar-rooftops',
    title: 'Industrial Roof-Top Solar',
    cardTitle: 'Industrial Roof-Top Solar',
    card: 'Optimize space and reduce energy costs with our industrial solar rooftops, helping you achieve energy independence and support a sustainable future.',
    image: '/images/projects/bharat-foods.jpg',
    icon: '/images/products/Industrial-or-Commercial-Solar-Rooftops-icon.svg',
    gallery: [
      '/images/products/industrial-solar-01.jpg',
      '/images/products/Industrial-or-Commercial-Solar-Rooftops-02.jpg',
      '/images/products/Industrial-or-Commercial-Solar-Rooftops-03.jpg',
    ],
    heroVideo: { youtube: 'hv4zihzP83Y' }, // Industrial rooftop at sunset (YouTube)
    // Vertical video shown in the sidebar, under "Contact Us"
    sideVideo: { youtube: '9hskE4zlZ9I', title: 'Commercial rooftop installation' },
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
    slug: 'residential-solar-rooftops',
    title: 'Residential Roof-Top Solar',
    cardTitle: 'Residential Roof-Top Solar',
    card: 'Cut energy bills and go green with our residential rooftop solar systems, designed for easy installation and seamless integration into any home.',
    image: '/images/products/residential-solar-01.jpg',
    icon: '/images/products/Residential-Solar-Rooftops-icon.svg',
    gallery: [
      '/images/products/residential-solar-01.jpg',
      '/images/products/residential-solar-02.jpg',
      '/images/products/residential-solar-03.jpg',
    ],
    videos: [
      { youtube: 'YwUMivgiPJM', title: 'Residential rooftop system', portrait: true },
      { youtube: 'mAIFLSIEVl0', title: 'Residential rooftop system', portrait: true },
      { youtube: 'm7l19WcHruc', title: 'Our team installing a residential system', portrait: true },
      { youtube: 'Tjeco6j2ZDI', title: 'Our team installing a residential system', portrait: true },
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
export const homeProductOrder = ['residential-solar-rooftops', 'industrial-or-commercial-solar-rooftops', 'ground-mounted-solar-panels']

export const projects = [
  { capacity: '75 MWp', name: 'KHAVDA RE PARK (ADANI)', location: 'KHAVDA - KUTCH', image: 'khavda-adani-re-park' },
  { capacity: '5 MWp', name: 'NATURAL PETROCHEMICALS', location: 'CHANDRANI - KUTCH', image: 'natural-petrochemicals' },
  { capacity: '1500 kWp', name: 'CARBON EDGE INDUSTRIES LTD', location: 'MUNDRA - KUTCH', image: 'carbon-edge-industries-ltd' },
  { capacity: '1200 kWp', name: 'BHARAT FOODS CO-OP LTD', location: 'GANDHIDHAM - KUTCH', image: 'bharat-foods' },
  { capacity: '300 KW', name: 'FRIENDS GROUP', location: 'GANDHIDHAM, KUTCH', image: 'friends-group' },
  { capacity: '400 KW', name: 'SUN POLYFILMS', location: 'BHIMASAR, GANDHIDHAM - KUTCH', image: 'sun-polyfilms' },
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
  { value: 7000, suffix: '+', label: 'Projects Completed' },
  { value: 8, suffix: '+', label: 'Years of Experience', pad: 2 },
  { value: 100, suffix: 'MWp', label: 'Power Generated' },
]

// In testimonials, <strong> makes numbers bold and <mark> highlights key phrases.
export const testimonials = [
  {
    text: (
      <>
        Sunpower delivered on every commitment made at the start of our <strong>75 MW</strong> project. Generation has
        matched the figures promised, and their team managed <mark>all documentation and approvals</mark> for us.
        Whenever we raise a service query, it is resolved within <strong>three days</strong>.
      </>
    ),
    name: 'Khavda RE Park',
    role: '75 MW',
  },
  {
    text: (
      <>
        Sunpower commissioned our <strong>5 MW</strong> plant in just <strong>three months</strong>, on the timeline
        they promised. They handled the <mark>GEDA and CEIG approvals</mark> in parallel, so construction never waited
        on paperwork. The Generation has matched their projections from the first month.
      </>
    ),
    name: 'Natural Petrochemicals',
    role: '5 MW',
  },
  {
    text: (
      <>
        <strong>Four years</strong> on, our structures look and perform as they did on day one:{' '}
        <mark>no rust, no loosening, no realignment</mark>. Near the Mundra coast, salt air and strong winds test
        everything, and Sunpower&apos;s engineering has held up completely.
      </>
    ),
    name: 'Carbon Edge Industries',
    role: '1500 kW',
  },
  {
    text: (
      <>
        Our edible oil plant&rsquo;s roof runs extremely hot, and we doubted any solar system could perform on it.
        Sunpower engineered the <strong>1,200 kW</strong> system for those conditions, and it has never dropped below{' '}
        <strong>6 units per kW per day</strong>, which is over <strong>7,200 units daily</strong>. Mounted{' '}
        <strong>40 feet</strong> above the ground and exposed to Kutch winds,{' '}
        <mark>the structure has not moved an inch</mark>. They promised a generation figure, and they have delivered it.
      </>
    ),
    name: 'Bharat Foods Co-op Ltd.',
    role: '1200 kW',
  },
]

// NOTE: these team members were placeholder content on the old site. Replace them with real ones.
export const team = [
  { name: 'Vinesh Tejwani', role: 'Director', image: '/images/team/team-1.jpg' },
  { name: 'Anant Kulkarni', role: 'Director', image: '/images/team/team-2.jpg' },
  { name: 'Krish Tejwani', role: 'Engineer', image: '/images/team/team-3.jpg' },
]
