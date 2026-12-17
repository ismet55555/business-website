/**
 * The only code that talks to the analytics tool (Umami). To switch tools,
 * change this function and the script tag in components/Analytics.astro.
 */
declare global {
  interface Window {
    /** Set by the Umami script. Missing if it is blocked or still loading. */
    umami?: {
      track: (name: string, data?: Record<string, string>) => unknown
    }
  }
}

/** Record an event, e.g. track('save-contact', { place: 'card' }). */
export const track = (name: string, data?: Record<string, string>) => {
  window.umami?.track(name, data)
}
