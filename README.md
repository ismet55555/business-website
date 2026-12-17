# Logic Lift Solutions Website

Source for [logiclift.solutions](https://logiclift.solutions), the website of
Logic Lift Solutions, LLC. Built with Astro and Tailwind CSS, hosted on GitHub
Pages.

## Pages

| Route                | What it is                                           |
| -------------------- | ---------------------------------------------------- |
| `/`                  | Home: tagline, services, about, certifications       |
| `/contact`           | Email, phone, contact file and contact form          |
| `/card`              | Business card QR target: greeting, then opens `/`    |
| `/ismet-handzic.vcf` | Contact file behind "Save my contact"                |
| `/404`               | Page not found                                       |

The QR code on the business card points to
`https://logiclift.solutions/card?src=qr`. Do not remove `/card`; printed
cards depend on it. The page opens the home page after a few seconds, unless
the visitor taps, scrolls or presses a key.

The contact file is built from `src/consts.ts`. People who already saved it
keep the old details when you change them there.

## Analytics

Visits are counted with [Umami Cloud](https://cloud.umami.is), without cookies.
It runs only on `logiclift.solutions`, not in local previews. Card scans are
the page views of `/card/`. On top of page views, these events are counted:

| Event            | Counted when                                        |
| ---------------- | --------------------------------------------------- |
| `get-in-touch`   | "Get in touch" or "Contact me" is clicked           |
| `email`          | The email address is clicked                        |
| `phone`          | The phone number is clicked                         |
| `text`           | "Text" is tapped (touch screens only)               |
| `copy-email`     | The copy button next to the email is clicked        |
| `copy-phone`     | The copy button next to the phone is clicked        |
| `save-contact`   | "Save my contact" is clicked                        |
| `form-attempt`   | Someone submits the contact form (text is not sent) |
| `form-sent`      | The message was accepted for delivery               |
| `form-failed`    | The message could not be sent                       |
| `scan-visit`     | "Visit the website" is clicked on the scan page     |
| `scan-forwarded` | The scan page countdown runs out                    |
| `scan-stayed`    | Someone stops the countdown and stays               |

Some events also say where on the site the click happened (`place`).

To leave your own visits out, open the site, open the browser's developer
console, and run this once per browser:

```js
localStorage.setItem('umami.disabled', 1)
```

The free plan keeps 6 months of data, so export it every few months. To turn
analytics off, empty `websiteId` in `src/consts.ts`.

## Contact Form

[Web3Forms](https://web3forms.com) receives each message and emails it to the
address set in its dashboard. Reply in your inbox goes to the visitor. Treat
the inbox as the only copy of a message.

- The access key and all wording are under `CONTACT_FORM` in
  [src/consts.ts](src/consts.ts). The key is public by design
- **Local previews send real messages.** Type "test" if you try the form there
- A hidden checkbox stops simple bots. If spam arrives, turn on hCaptcha, which
  Web3Forms supports on the free plan
- To use another service, change `CONTACT_FORM` and the script in
  [src/components/ContactForm.astro](src/components/ContactForm.astro)

## Requirements

Install these once on Ubuntu:

```bash
# uv (Python tool manager), if not installed yet
curl -LsSf https://astral.sh/uv/install.sh | sh

# Git hooks and task runner
uv tool install pre-commit
uv tool install rust-just        # or: sudo apt install just

# mise (Node version manager), see https://mise.jdx.dev/getting-started.html
curl https://mise.run | sh
echo 'eval "$(~/.local/bin/mise activate zsh)"' >> ~/.zshrc
```

The last line lets mise switch Node versions when you enter this folder. For
bash, use `activate bash` and `~/.bashrc`. Open a new terminal afterwards.
Without it, the project uses whatever Node is already installed; that works as
long as it is version 24 or newer.

## Setup

```bash
just setup    # installs Node 24 via mise, npm packages, and git hooks
just dev      # http://localhost:4321
```

## Commands

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `just setup`        | One-time setup: Node, npm packages, git hooks      |
| `just dev`          | Start the dev server                               |
| `just build`        | Build the site into `dist/`                        |
| `just preview`      | Build, then serve `dist/` locally                  |
| `just check`        | Format check, lint, type check, spelling, Markdown |
| `just fmt`          | Auto-format and auto-fix lint issues               |
| `just pre-commit`   | Run every pre-commit hook on every file            |
| `just update-hooks` | Update pre-commit hook versions                    |

Run `just` to list all recipes. `dev`, `build`, `preview`, `check` and `fmt`
wrap `npm run` scripts. `npm run check` only checks types; `just check` runs
more.

## Editing Content

- **Contact details and most text:** [src/consts.ts](src/consts.ts). The hero
  intro, headings, button labels and other short page text are in
  [src/pages/](src/pages/)
- **Email address:** change `OWNER.email` in `src/consts.ts`, and the address
  in the Web3Forms dashboard, which decides where form messages go. If that
  gives you a new access key, update `CONTACT_FORM.accessKey` too
- **Phone number:** change both `OWNER.phone` (shown) and `OWNER.phoneDial`
  (dialed) in `src/consts.ts`
- **Colors and font:** [src/styles/global.css](src/styles/global.css)
- **Logo (placeholder):** [src/components/Logo.astro](src/components/Logo.astro)
  and [public/favicon.svg](public/favicon.svg). To use a real logo, put the
  file in `src/assets/`, import it in `Logo.astro`, and render it with
  `<Image />` from `astro:assets`
- **Certification badges:** [src/assets/certs/](src/assets/certs/). List only
  certifications that are still valid

## Commit Messages

Commits must follow [Conventional Commits](https://www.conventionalcommits.org).
The commit-msg hook rejects other formats.

```text
feat: add pricing section
fix: correct email link on contact page
docs: update README setup steps
```

## Deploy

Every push to `main` builds and deploys the site through
[.github/workflows/deploy.yml](.github/workflows/deploy.yml).

Pull requests and pushes to `main` also run
[.github/workflows/ci.yml](.github/workflows/ci.yml): checks, link check,
spelling, Markdown lint, and Lighthouse. The two are separate: the site
deploys even if a check fails.

One-time GitHub setup:

1. **Settings > Pages > Source:** select "GitHub Actions".
2. **Settings > Pages > Custom domain:** enter `logiclift.solutions`, then
   turn on "Enforce HTTPS" once the certificate is ready. This setting
   counts, not `public/CNAME`, which GitHub ignores for workflow deploys.
3. **Renovate:** install the
   [Renovate GitHub app](https://github.com/apps/renovate) on this repository
   for automatic dependency updates.

DNS records at the domain registrar (from
[GitHub's docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)):

| Type    | Name  | Value                  |
| ------- | ----- | ---------------------- |
| `A`     | `@`   | `185.199.108.153`      |
| `A`     | `@`   | `185.199.109.153`      |
| `A`     | `@`   | `185.199.110.153`      |
| `A`     | `@`   | `185.199.111.153`      |
| `AAAA`  | `@`   | `2606:50c0:8000::153`  |
| `AAAA`  | `@`   | `2606:50c0:8001::153`  |
| `AAAA`  | `@`   | `2606:50c0:8002::153`  |
| `AAAA`  | `@`   | `2606:50c0:8003::153`  |
| `CNAME` | `www` | `ismet55555.github.io` |

## Editor Setup

- **VS Code:** open the folder and install the recommended extensions when
  prompted. Formatting on save is already configured.
- **Neovim:** add `vim.o.exrc = true` to your config. Neovim then loads
  [.nvim.lua](.nvim.lua) (80-column ruler, Markdown wrap) after you trust it
  once with `:trust`.
- Both editors read [.editorconfig](.editorconfig).

## Config Files

Each tool finds its config on its own, except Lighthouse CI, whose path is set
in `ci.yml`. Files that can live outside the root are in `.config/` or
`.github/`.

| Tool          | Config file                                                                  |
| ------------- | ---------------------------------------------------------------------------- |
| Astro         | [astro.config.mjs](astro.config.mjs)                                         |
| TypeScript    | [tsconfig.json](tsconfig.json)                                               |
| ESLint        | [eslint.config.js](eslint.config.js)                                         |
| Prettier      | [.prettierrc.mjs](.prettierrc.mjs), [.prettierignore](.prettierignore)       |
| just          | [justfile](justfile)                                                         |
| mise (Node)   | [.config/mise.toml](.config/mise.toml)                                       |
| pre-commit    | [.pre-commit-config.yaml](.pre-commit-config.yaml)                           |
| typos         | [.typos.toml](.typos.toml)                                                   |
| markdownlint  | [.markdownlint-cli2.jsonc](.markdownlint-cli2.jsonc)                         |
| Lighthouse CI | [.github/lighthouserc.json](.github/lighthouserc.json)                       |
| Renovate      | [.github/renovate.json](.github/renovate.json)                               |
| Editors       | [.editorconfig](.editorconfig), [.vscode/](.vscode/), [.nvim.lua](.nvim.lua) |

## Notes for AI Agents

See [AGENTS.md](AGENTS.md).
