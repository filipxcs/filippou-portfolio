// Single source of truth for the portfolio content.
// Source: Petros-Filippou-CV-2026 (public/Petros-Filippou-CV-2026.pdf) and the previous site's project list.

export type Link = { label: string; href: string }

export type Job = {
  role: string
  company: string
  href?: string
  place?: string
  period: string
  points: string[]
}

export type Project = {
  name: string
  description: string
  stack: string[]
  image: string
  href?: string
  note?: string
}

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://filippou-portfolio.pages.dev').replace(/\/+$/, ''),
  title: 'Petros Filippou | Full Stack Developer',
  description:
    'Petros Filippou, Full Stack Developer in Thessaloniki. Websites and e-commerce with Vue.js, Nuxt, WordPress and OpenCart, plus solar park SCADA integration.',
}

export const profile = {
  name: 'Petros Filippou',
  title: 'Full Stack Developer',
  focus: 'Solar Park SCADA Integration',
  location: 'Thessaloniki, Greece',
  email: 'filippou.petros.dev@gmail.com',
  phone: '+30 698 862 7133',
  phoneHref: 'tel:+306988627133',
  cv: '/Petros-Filippou-CV-2026.pdf',
  photo: '/images/petros.webp',
  availability: 'Open to work in Greece and across Europe',
  headline: ['Websites for businesses.', 'Logic for solar parks.'],
  summary:
    'Full Stack Developer with 6+ years of experience building custom websites, e-commerce extensions and business integrations with Vue.js, WordPress, OpenCart and Moodle LMS. Since 2026 I also work in the energy sector: commissioning solar park equipment, writing Lua logic for energy systems and connecting parks to DEDDIE SCADA.',
  links: [
    { label: 'GitHub', href: 'https://github.com/filipxcs' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/petros-filippou-55993b228/' },
  ] satisfies Link[],
}

// Numbers shown in the hero; each one is stated in the CV.
export const stats = [
  { from: 0, value: 6, suffix: '+', label: 'years building for the web' },
  { from: 0, value: 7, suffix: '', label: 'full websites shipped at CC-LIT SA' },
  { from: 2019, value: 2026, suffix: '', label: 'from first freelance site to solar parks' },
]

export const currentRole = {
  role: 'Solar Park Installation & SCADA Integration',
  company: 'Balkan Constructions',
  place: 'Greece',
  period: 'May 2026 – present',
  points: [
    'Install and commission Elseta WCC Lite units at photovoltaic parks.',
    'Connect parks to the DEDDIE (HEDNO) SCADA system for remote monitoring and control.',
    'Configure relays and dataloggers, set up Modbus and write Lua logic per park.',
  ],
  tags: ['Elseta WCC Lite', 'Modbus', 'Lua', 'DEDDIE SCADA'],
}

export const experience: Job[] = [
  {
    role: 'Co-Founder',
    company: 'Offload Studio',
    href: 'https://offload.studio',
    place: 'Thessaloniki',
    period: '2025 – present',
    points: ['Co-founded a web development and design agency delivering modern, responsive websites, branding and visual design.'],
  },
  {
    role: 'Full Stack Developer',
    company: 'CC-LIT SA',
    place: 'Thessaloniki',
    period: '2021 – 2024',
    points: [
      'Developed and deployed 7 full websites using WordPress, OpenCart and Moodle LMS.',
      'Built custom OpenCart extensions that automate business operations.',
      'Maintained ERP integrations, keeping data in sync and online.',
      'Contributed to internal tools and customer dashboards in Vue.js.',
    ],
  },
  {
    role: 'Freelance Web & FiveM Developer',
    company: 'Self-employed',
    period: '2019 – present',
    points: [
      'Custom websites with WordPress, OpenCart and Vue.js for small businesses.',
      'FiveM scripts in Lua and JavaScript, including UIs and server-side logic.',
    ],
  },
]

export const projects: Project[] = [
  {
    name: 'Haris Fish',
    description: 'Online shop for fresh fish and Greek products, with a mobile ordering flow and checkout.',
    stack: ['Vue.js', 'Nuxt.js', 'Tailwind', 'shadcn-vue'],
    image: '/images/projects/harisfish.webp',
    note: 'Built at Offload Studio',
  },
  {
    name: 'Karemfillis Olives',
    description: 'Brand site and shop for a family olive producer in Chalkidiki, built around their story and products.',
    stack: ['WordPress', 'PHP'],
    image: '/images/projects/karemfillis.webp',
    href: 'https://karemfillisolives.com/',
  },
  {
    name: 'NetConnect',
    description: 'Corporate site for a networking solutions provider, with custom service pages and contact flows.',
    stack: ['OpenCart', 'PHP', 'JavaScript'],
    image: '/images/projects/netconnect.webp',
    href: 'https://www.netconnect.gr/',
  },
  {
    name: 'PCShop',
    description: 'Online store for a local computer shop, with product catalogue, ordering and an admin dashboard.',
    stack: ['OpenCart', 'PHP', 'JavaScript'],
    image: '/images/projects/pcshop.webp',
    href: 'https://www.pcshop.gr/',
  },
]

export const skills = [
  { group: 'Frontend', items: ['Vue.js', 'Nuxt.js', 'Tailwind CSS', 'WordPress', 'Moodle LMS', 'Framer', 'UI/UX implementation'] },
  { group: 'Backend & integration', items: ['PHP', 'Node.js', 'SQL', 'OpenCart modules', 'REST APIs', 'ERP connections'] },
  { group: 'Energy & field', items: ['Modbus', 'Lua', 'Elseta WCC Lite', 'Relays & dataloggers', 'DEDDIE SCADA'] },
  { group: 'Tools', items: ['Git & GitHub', 'Figma', 'Odoo ERP/CRM', 'ChatGPT', 'Claude'] },
]

export const education = {
  title: 'Computer Application Technician',
  school: 'IEK DELTA 360',
  place: 'Thessaloniki',
  detail: 'Multimedia, web design and development, video games',
  languages: [
    { name: 'Greek', level: 'Native' },
    { name: 'English', level: 'B1' },
  ],
}
