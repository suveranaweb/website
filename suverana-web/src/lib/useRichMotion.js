import { useSyncExternalStore } from 'react'
import { MOTION_OK } from './gsap.js'
import { hasWebGL2 } from '../gl/utils.js'

// No window while the build renders the page to HTML (tools/seo.js): that uses the plain layout.
const query = typeof window === 'undefined' ? null : window.matchMedia(MOTION_OK)
const subscribe = (notify) => {
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

/** False with reduced motion or without WebGL2: sections then render a plain layout. */
export const useRichMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => query.matches,
    () => false,
  ) && hasWebGL2()
