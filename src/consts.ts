/**
 * Site-wide text and contact details.
 *
 * Edit wording here instead of inside page files, so all copy lives in one
 * place. Keep sentences short and plain.
 */

export const SITE = {
  name: 'Logic Lift Solutions',
  legalName: 'Logic Lift Solutions, LLC',
  url: 'https://logiclift.solutions',
  tagline: 'Your IT department, without the overhead.',
  description:
    'IT and technology consulting. Networks, software, cybersecurity, and ' +
    'managed IT plans for businesses that need IT help without a full IT team.'
} as const

export const OWNER = {
  name: 'Ismet Handzic, PhD',
  /** Name parts, used by the contact file (ismet-handzic.vcf). */
  firstName: 'Ismet',
  lastName: 'Handzic',
  suffix: 'PhD',
  role: 'IT & Technology Consultant',
  email: 'Ismet.Handzic@gmail.com'
} as const

/** Opens a new Gmail message to OWNER.email in the browser. */
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${OWNER.email}`

/** Contact file for phones, built by src/pages/ismet-handzic.vcf.ts. */
export const SAVE_CONTACT = {
  url: '/ismet-handzic.vcf',
  label: 'Save my contact'
} as const

/** Page people see after scanning the QR code on the business card. */
export const SCAN = {
  heading: 'Thanks for scanning my card',
  visitLabel: 'Visit the website',
  stayLabel: 'Stay here',
  stayedText: 'Okay, this page stays open.',
  /** Seconds before the home page opens on its own. */
  seconds: 8
} as const

/** Umami analytics. The website ID is public. Empty it to turn it all off. */
export const ANALYTICS: Record<'scriptUrl' | 'websiteId' | 'domain', string> = {
  scriptUrl: 'https://cloud.umami.is/script.js',
  websiteId: '54509086-d95d-4604-bdab-356f79e98bd8',
  /** Visits are only counted here, so local previews and CI stay out. */
  domain: 'logiclift.solutions'
}

export type ShapeName = 'circle' | 'square' | 'triangle'

export interface Service {
  title: string
  shape: ShapeName
  text: string
}

/** Matches the three bullets on the business card, in the same order. */
export const SERVICES: Service[] = [
  {
    title: 'Networks & Infrastructure',
    shape: 'circle',
    text:
      'Wi-Fi, networks, servers, and cloud setups that just work. ' +
      'Planned, installed, and kept running.'
  },
  {
    title: 'Software & Cybersecurity',
    shape: 'square',
    text:
      'Custom tools and automation that save time, plus practical security ' +
      'to protect your data and accounts.'
  },
  {
    title: 'Managed IT Plans',
    shape: 'triangle',
    text:
      'A monthly plan for support, updates, and monitoring. ' +
      'One person to call for all things IT.'
  }
]

export const ABOUT = {
  heading: 'Who you work with',
  paragraphs: [
    'I am Ismet Handzic. I hold a PhD in engineering and work hands-on with ' +
      'networks, cloud systems, and software.',
    'You get one experienced person who learns your business, explains ' +
      'things in plain language, and fixes problems before they grow.'
  ]
} as const

/**
 * Image files live in src/assets/certs/ as <image>.png.
 * Only list certifications that are currently valid. Remove or renew any
 * that have expired. Docker DCA was left out: it expired in 2022.
 */
export const CERTIFICATIONS = [
  { name: 'AWS Certified Solutions Architect – Associate', image: 'aws-sa' },
  { name: 'Certified Kubernetes Administrator (CKA)', image: 'cka' },
  { name: 'HashiCorp Certified Terraform Associate', image: 'terraform' },
  { name: 'HashiCorp Certified Vault Associate', image: 'vault' },
  { name: 'CompTIA Linux+', image: 'linux-plus' },
  { name: 'Certified Jenkins Engineer', image: 'jenkins' }
] as const
