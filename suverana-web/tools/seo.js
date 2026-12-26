import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { PRICE } from '../src/data/site.js'

// Also written in public/robots.txt and public/sitemap.xml.
const URL_ROOT = 'https://suverana.si/'
const NAME = 'Suverana'
const TITLE = `Izdelava spletnih strani od ${PRICE.amount} | ${NAME}`
const DESCRIPTION = `Izdelava modernih spletnih strani za podjetja od ${PRICE.amount}. Izberite enega izmed 5 dizajnov, mi ga prilagodimo vašemu podjetju in objavimo na vaši domeni.`
const IMAGE = `${URL_ROOT}og.png`

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${URL_ROOT}#organization`,
      name: NAME,
      url: URL_ROOT,
      logo: `${URL_ROOT}icon-512.png`,
    },
    {
      '@type': 'WebSite',
      '@id': `${URL_ROOT}#website`,
      name: NAME,
      url: URL_ROOT,
      inLanguage: 'sl',
      publisher: { '@id': `${URL_ROOT}#organization` },
    },
    {
      '@type': 'Service',
      name: 'Izdelava spletnih strani',
      description: DESCRIPTION,
      url: URL_ROOT,
      provider: { '@id': `${URL_ROOT}#organization` },
      offers: {
        '@type': 'Offer',
        url: `${URL_ROOT}#cene`,
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: parseInt(PRICE.amount, 10),
          priceCurrency: 'EUR',
        },
      },
    },
  ],
}

const meta = (attrs) => ({ tag: 'meta', attrs })

const HEAD = [
  meta({ name: 'description', content: DESCRIPTION }),
  { tag: 'link', attrs: { rel: 'canonical', href: URL_ROOT } },
  meta({ property: 'og:type', content: 'website' }),
  meta({ property: 'og:site_name', content: NAME }),
  meta({ property: 'og:locale', content: 'sl_SI' }),
  meta({ property: 'og:url', content: URL_ROOT }),
  meta({ property: 'og:title', content: TITLE }),
  meta({ property: 'og:description', content: DESCRIPTION }),
  meta({ property: 'og:image', content: IMAGE }),
  meta({ property: 'og:image:width', content: '1200' }),
  meta({ property: 'og:image:height', content: '630' }),
  meta({ property: 'og:image:alt', content: 'Suverana: spletne strani, ki prodajajo.' }),
  meta({ name: 'twitter:card', content: 'summary_large_image' }),
  { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(STRUCTURED_DATA) },
]

/** Renders the React page to HTML, so its text is there before any script runs. */
async function prerender() {
  const server = await createServer({
    root: fileURLToPath(new URL('..', import.meta.url)),
    configFile: false,
    plugins: [react()],
    appType: 'custom',
    logLevel: 'error',
    cacheDir: 'node_modules/.vite-prerender',
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, ws: false, watch: null },
    ssr: { noExternal: ['gsap', '@gsap/react', 'lenis'] },
  })
  try {
    const { render } = await server.ssrLoadModule('/src/prerender.jsx')
    return render()
  } finally {
    await server.close()
  }
}

/** Adds the search and sharing tags, and in the build also the page's content. */
export function seo() {
  let building = false
  return {
    name: 'suverana-seo',
    configResolved(config) {
      building = config.command === 'build'
    },
    transformIndexHtml: {
      order: 'post',
      async handler(html, { path }) {
        if (path !== '/index.html') {
          // Other pages carry their own tags.
          const blank = html.match(/\[[A-ZČŠŽ][^\]<]*\]/g)
          if (building && blank) throw new Error(`Fill in ${path}: ${blank.join(', ')}`)
          return
        }
        const tags = [...HEAD]
        html = html.replace(/<title>.*<\/title>/, () => `<title>${TITLE}</title>`)
        if (building) {
          // The app replaces this copy when it starts. Until then the opening
          // screen stays empty, so its wordmark is not seen before it animates.
          const page = await prerender()
          html = html.replace('<div id="root"></div>', () => `<div id="root"><div data-prerendered>${page}</div></div>`)
          tags.push(
            { tag: 'style', children: '[data-prerendered] [data-loader] p { visibility: hidden }' },
            { tag: 'noscript', children: '<style>[data-loader] { display: none }</style>' },
          )
        }
        return { html, tags: tags.map((tag) => ({ ...tag, injectTo: 'head' })) }
      },
    },
  }
}
