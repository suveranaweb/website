import { useSyncExternalStore } from 'react'
import { MOTION_OK } from './gsap.js'
import { hasWebGL2 } from '../gl/utils.js'

const query = window.matchMedia(MOTION_OK)
const subscribe = (notify) => {
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

/** False with reduced motion or without WebGL2: sections then render a plain layout. */
export const useRichMotion = () => useSyncExternalStore(subscribe, () => query.matches) && hasWebGL2()
