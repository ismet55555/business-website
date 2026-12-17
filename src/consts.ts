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
  role: 'IT & Technology Consultant',
  email: 'Ismet.Handzic@gmail.com'
} as const

/** Opens a new Gmail message to OWNER.email in the browser. */
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${OWNER.email}`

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
