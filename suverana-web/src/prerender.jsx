import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/** The page as HTML, in its plain layout. Used by tools/seo.js during the build. */
export const render = () => renderToString(<App />)
