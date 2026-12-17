/**
 * Spins the brand shapes inside an element once. The class is removed only
 * when the animation ends, so a spin always finishes. The animation is in
 * global.css, under "Shape spin".
 */
export function spinShapes(element: Element) {
  element.classList.add('is-spinning')
}

/** Call once per element that uses spinShapes(), so it can spin again. */
export function resetAfterSpin(element: HTMLElement) {
  element.addEventListener('animationend', ({ animationName }) => {
    if (animationName.startsWith('shape-spin')) {
      element.classList.remove('is-spinning')
    }
  })
}
