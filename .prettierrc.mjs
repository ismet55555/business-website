// @ts-check
/** Same style as the blog: no semicolons, single quotes, 80 columns. */
/** @type {import('prettier').Config} */
export default {
  printWidth: 80,
  semi: false,
  singleQuote: true,
  trailingComma: 'none',
  tabWidth: 2,
  endOfLine: 'lf',
  // Tailwind plugin must be last.
  plugins: ['prettier-plugin-astro', 'prettier-plugin-tailwindcss'],
  tailwindStylesheet: './src/styles/global.css',
  overrides: [{ files: '*.astro', options: { parser: 'astro' } }]
}
