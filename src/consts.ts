/**
 * Contact details, settings and most of the site text.
 *
 * Short page text, such as headings and button labels, is in src/pages/. Keep
 * sentences short and plain.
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
  email: 'Ismet.Handzic@gmail.com',
  /** Google Voice number for calls and texts, as shown on the site. */
  phone: '+1 (727) 300-3618',
  /** The same number in international format, for links and the contact file. */
  phoneDial: '+17273003618'
} as const

/** Buttons that copy the email address or phone number. */
export const COPY = {
  emailLabel: 'Copy email address',
  phoneLabel: 'Copy phone number',
  copiedLabel: 'Copied',
  failedLabel: 'Could not copy'
} as const

/**
 * Contact form, sent through Web3Forms. The access key is public by design: it
 * can only send messages to the owner's inbox, not read them.
 */
export const CONTACT_FORM = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '04f7c398-d525-49aa-835b-74fda830563a', // gitleaks:allow
  /** Subject and sender name of the email the owner gets. */
  subject: 'Website message',
  fromName: 'Logic Lift Solutions website',
  heading: 'Send a message',
  labels: {
    name: 'Name',
    email: 'Email',
    company: 'Company',
    optional: '(optional)',
    message: 'How can I help?'
  },
  safetyNote: 'Please do not include passwords or other sensitive details.',
  sendLabel: 'Send message',
  sendingLabel: 'Sending',
  sentHeading: 'Thanks, I got your message.',
  sentText: 'I will reply by email.',
  /** Followed by the email address. */
  failedText: 'Your message may not have been sent. Please email me directly at'
} as const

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

/** Quiet note under the services: how work with a new customer starts. */
export const FIRST_TALK = {
  heading: "Let's talk first",
  text:
    'Tell me what is going on. I will tell you what I would do, and whether ' +
    'I am the right person for it. This first short talk is free.'
} as const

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
