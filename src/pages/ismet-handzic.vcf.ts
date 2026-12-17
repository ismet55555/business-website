/**
 * Contact file (vCard 3.0) behind the "Save my contact" buttons. Phones offer
 * to add it to the address book. Built from consts.ts at build time.
 */
import type { APIRoute } from 'astro'
import { OWNER, SITE } from '@/consts'

/** Commas, semicolons and backslashes have a special meaning in vCards. */
const escape = (text: string) => text.replace(/[\\,;]/g, '\\$&')

export const GET: APIRoute = () => {
  const name = [OWNER.lastName, OWNER.firstName, '', '', OWNER.suffix]

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${name.map(escape).join(';')}`,
    `FN:${escape(OWNER.name)}`,
    `ORG:${escape(SITE.legalName)}`,
    `TITLE:${escape(OWNER.role)}`,
    `EMAIL;TYPE=INTERNET,WORK:${OWNER.email}`,
    `TEL;TYPE=WORK,VOICE:${OWNER.phoneDial}`,
    `URL:${SITE.url}`,
    'END:VCARD'
  ]

  // The vCard format requires Windows-style line endings.
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' }
  })
}
