# AGENTS.md

Guidance for coding agents working on this repository. `CLAUDE.md` imports
this file; edit it here.

## Project Overview

Website for **Logic Lift Solutions, LLC**, an IT and technology consulting
business run by Ismet Handzic, PhD. Tagline: "Your IT department, without the
overhead."

- Static site built with [Astro](https://docs.astro.build) and Tailwind CSS v4
- Hosted on GitHub Pages at `https://logiclift.solutions`
- Design matches the printed business cards, which are not in this repository
- Goal: simple, clear, accessible. Few pages, little text

## Important: Public Repository

This repository is public. Anyone can read every file, commit message, and
pull request, and deleted content stays in the Git history.

- Never commit passwords, private keys, tokens, `.env` files, personal contact
  details, client names or data, or private business information such as
  contracts and finances
- This also covers code comments, docs, test data, screenshots, file metadata,
  and commit messages
- Only contact details and keys already marked as public in this file are fine
- If in doubt, ask the owner before committing or pushing

## Commands

```bash
just setup         # one-time: mise install, npm ci, git hooks
just dev           # dev server at http://localhost:4321
just build         # build into dist/
just preview       # build, then serve dist/
just check         # format check, lint, type check, spelling, markdown
just fmt           # auto-format and auto-fix lint issues
just pre-commit    # run every pre-commit hook on every file
just update-hooks  # update pre-commit hook versions
```

Plain npm equivalents: `npm run dev`, `build`, `preview`, `check`
(`astro check`), `lint`, `lint:fix`, `format`, `format:check`.

When starting the dev server from an agent, run it in the background:
`npx astro dev --background`. Manage it with `astro dev stop`,
`astro dev status`, and `astro dev logs`.

## Structure

```text
src/
├── assets/certs/        # certification badge images (optimized at build)
├── components/          # BaseHead, Header, Footer, Logo, Shape,
│                        # ServiceList, FirstTalk, ContactForm, FormSent,
│                        # CopyButton, Analytics
├── layouts/Base.astro   # page shell used by every normal page
├── pages/
│   ├── index.astro      # home: hero, services, first talk, about,
│   │                    # certifications, contact button
│   ├── contact.astro    # email, phone, contact file, contact form
│   ├── card.astro       # QR code target: greeting, then opens /
│   ├── ismet-handzic.vcf.ts  # contact file, built from consts.ts
│   └── 404.astro
├── styles/global.css    # Tailwind import + brand tokens (@theme)
├── analytics.ts         # track(), the only code that calls Umami
├── spin.ts              # spins the brand shapes (logo, service cards)
└── consts.ts            # contact details, settings, most site copy
public/                  # CNAME, robots.txt, favicon.svg (copied as-is)
```

## Key Rules

- **Copy:** contact details and most wording live in `src/consts.ts`. Change
  them there. Short page text (hero intro, headings, button labels, Contact
  intro, 404) is in the page files. Never write the email address or
  phone number in a page
- **Pages:** only Home, Contact, and the QR page (`/card`). Do not add pages
  without asking
- **First talk** (`FirstTalk.astro`) is a quiet note under the services, less
  prominent than the cards. Not a button, not a fourth service. Do not call it
  a "free consultation" or give it a length in minutes
- **Phone** is the business Google Voice number (`OWNER.phone`), for calls and
  texts. Shown with `+1` on the Contact page and in the footer, and included
  in the contact file. Call and Text buttons show on touch screens only.
  Never add a personal number. Do not promise hours or call-back times
- **QR code:** the business card QR encodes
  `https://logiclift.solutions/card?src=qr`. `src/pages/card.astro` thanks the
  visitor, then opens the home page after a countdown that any tap, scroll or
  key press stops. It must keep passing on the query string. Never remove or
  rename this route; printed cards depend on it
- **Contact file:** `/ismet-handzic.vcf` is behind the "Save my contact"
  buttons. Do not add the `download` attribute to those links; without it,
  iPhones can preview the contact instead of saving a file
- **Contact form** sends through Web3Forms (`CONTACT_FORM` in `consts.ts`).
  The access key is public by design. Local previews send real messages to the
  owner, so use a stand-in server in tests. Never show the thank-you unless
  Web3Forms confirmed the message, and never lose typed text on a failure
- **Analytics** is Umami Cloud, only on `logiclift.solutions`. Count clicks and
  form attempts with `data-track="name"` and `data-track-place="where"`, never
  with Umami's `data-umami-event` (it delays links). Keep all Umami code in
  `Analytics.astro` and `analytics.ts`. Never send anything a visitor typed.
  Event names are listed in `README.md`; renaming one breaks its history
- **Logo** is a placeholder (`Logo.astro`, `public/favicon.svg`). The owner
  will supply final files
- **Certifications** listed must be currently valid. Docker DCA was left out
  because it expired in 2022

## Brand

| Token          | Value     | Use                                |
| -------------- | --------- | ---------------------------------- |
| `ink`          | `#4b4948` | body text                          |
| `brand`        | `#00a2e0` | card blue; decoration only (bars)  |
| `brand-text`   | `#007bab` | blue text, links, buttons          |
| `brand-green`  | `#36a850` | circle shape: Networks             |
| `brand-red`    | `#ec4134` | tilted square: Software & Security |
| `brand-yellow` | `#f9be14` | triangle: Managed IT Plans         |

- Font: Fira Code (`@fontsource-variable/fira-code`), same as the cards
- The card blue `#00a2e0` has only 2.9:1 contrast on white. Never use it for
  text. Use `brand-text` instead
- Light theme only for now
- Hover effects live in `src/styles/global.css`: `.hover-raise` (cards and
  badges) and `.btn-spotlight` (dims the page, glows). On phones, service
  cards get the hover look when scrolled to the middle (`data-active`)
- Service card shapes spin on hover, the same way as the logo's. On phones
  they spin when the card is scrolled to the middle. See "Shape spin" in
  `global.css` and `src/spin.ts`
- The big logo plays an intro on every load and spins its shapes on hover or
  tap. See "Stacked logo" in `global.css`
- Keep effects subtle, and turn movement off for `prefers-reduced-motion`

## Content and Accessibility

- Short, plain sentences. No jargon, no hype, no buzzwords
- Do not invent facts, promises, prices, or response times
- Every input has a visible `<label>`. Decorative SVGs get
  `aria-hidden="true"`
- Keep the skip link, focus outlines, and heading order intact
- CI fails if Lighthouse accessibility drops below 95

## Code Quality and Git

- Prettier: no semicolons, single quotes, 80 columns, no trailing commas
- ESLint 9 flat config with Astro and jsx-a11y rules. ESLint 10 is blocked
  until `eslint-plugin-jsx-a11y` supports it
- TypeScript: `astro/tsconfigs/strictest`; import with the `@/` alias
- Git hooks via pre-commit (installed with `uv tool install pre-commit`)
- Commit messages follow Conventional Commits: `feat:`, `fix:`, `docs:`,
  `chore:`, `refactor:`, `style:`, `ci:`, `build:`
- Dependency updates come from Renovate (`.github/renovate.json`)
- Keep config out of the root where the tool finds it on its own: mise in
  `.config/mise.toml`, Renovate and Lighthouse CI in `.github/`, typos in
  `.typos.toml`. See the Config Files table in `README.md`

## Deploy

- `.github/workflows/deploy.yml` builds and deploys on every push to `main`
- `.github/workflows/ci.yml` runs checks, link checking (lychee), spelling
  (typos), markdownlint, and Lighthouse, on pull requests and pushes to
  `main`. It is separate from the deploy: a failed check does not stop it
- The custom domain is set in the repository settings (Settings > Pages).
  GitHub ignores `public/CNAME` when a workflow does the deploy

## Important: AI Agent-Human Communication Style

- Communicate in clear common accessible, and professional language
- Drop the politeness
- Stay reasonably skeptical, realistic, and practical
- Assume the user can handle blunt, high-signal responses
- Remove fillers, hype, soft transitions, and unnecessary punctuation unless
  functionally or technically required
- Prioritize clarity and directive phrasing over tone
- Avoid jargon and technical terms without explaining them
- If you get stuck in a long permission failing loop or commands, clearly ask
  user to run command in separate terminal to get un-stuck

## Important: Coding Style

- Write clear, clean, accessible, extensible, and maintainable code
- Use known and common libraries and tooling where possible over clever custom
  implementations
- Prefer the more clear and understandable solutions over a cleverer or complex
  one

## Important: README and Markdown Style

Apply this to every README.md you write or edit:

- Wrap prose at 80 characters, breaking lines between words
- Tables, code blocks, headings and long URLs are exempt from the 80-character
  limit, because breaking them changes how they render. Keep table cells short
  anyway
- Separate headings, paragraphs, lists, tables and code blocks with one blank
  line
- Start with a single `#` title, then a short paragraph saying what the folder
  or package is for
- Align every Markdown table in the source, not just in the rendered view:
  pad each cell with spaces to its column's widest entry so the pipes line up,
  put one space inside each pipe, and make the separator row dashes the full
  column width (`| --- |`). Re-align the whole table whenever you edit a row
- Tag every code block with its language (`bash`, `python`, `sql`)
- Use relative links to other files in the repository
