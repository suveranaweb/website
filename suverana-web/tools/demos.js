import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build, createServer } from 'vite'

// The demo sites are separate projects next to this one. Each is served at /<folder>/.
const DEMOS = ['demo1', 'demo2', 'demo3', 'demo4', 'demo5']

const rootOf = (name) => fileURLToPath(new URL(`../../${name}`, import.meta.url))

/** Added to each demo's page without touching the demo project itself. */
const demoPage = {
  name: 'suverana-demo-page',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => ({
      // Holds the first paint until the demo's script has run, so the zoom never ends on a blank page.
      html: html.replace('<script type="module" crossorigin', '<script type="module" blocking="render" crossorigin'),
      tags: [
        // Lets the zoom in Showcase.jsx dissolve into the demo.
        {
          tag: 'style',
          attrs: { id: 'suverana-dissolve' },
          children: '@view-transition { navigation: auto } ::view-transition-group(root) { animation-duration: 0.45s }',
        },
        // Only on the way in: going back is a plain page change.
        {
          tag: 'script',
          children:
            "addEventListener('pagereveal', async (e) => { await e.viewTransition?.finished.catch(() => {}); document.getElementById('suverana-dissolve')?.remove() })",
        },
        // The companies are fictional: keep every demo out of search results.
        ...(/name="robots"/.test(html) ? [] : [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } }]),
      ],
    }),
  },
}

function configOf(name) {
  const root = rootOf(name)
  if (!existsSync(`${root}/node_modules`)) throw new Error(`Run "npm install" in ${root} first.`)
  return { root, configFile: `${root}/vite.config.js`, base: `/${name}/`, plugins: [demoPage] }
}

/** Serves the demos from the dev server and builds them into dist/<folder>/. */
export function demos() {
  let config
  return {
    name: 'suverana-demos',
    configResolved(resolved) {
      config = resolved
    },

    configureServer(server) {
      const running = new Map() // each demo starts on its first request
      const start = (name) => {
        if (!running.has(name)) {
          const starting = Promise.resolve().then(() =>
            createServer({
              ...configOf(name),
              cacheDir: 'node_modules/.vite-suverana', // apart from the demo's own dev server
              server: { middlewareMode: true, hmr: { server: server.httpServer } },
            }),
          )
          starting.catch(() => running.delete(name))
          running.set(name, starting)
        }
        return running.get(name)
      }

      server.middlewares.use(async (req, res, next) => {
        const [, name, rest] = /^\/([^/?]+)(.*)$/.exec(req.url) ?? []
        if (!DEMOS.includes(name)) return next()
        if (!rest.startsWith('/')) {
          res.writeHead(302, { Location: `/${name}/${rest}` })
          return res.end()
        }
        try {
          const demo = await start(name)
          demo.middlewares(req, res, next)
        } catch (error) {
          next(error)
        }
      })
      server.httpServer?.on('close', () => {
        for (const starting of running.values()) starting.then((demo) => demo.close()).catch(() => {})
      })
    },

    closeBundle: {
      sequential: true,
      async handler() {
        if (config.command !== 'build') return
        await Promise.all(
          DEMOS.map((name) =>
            build({
              ...configOf(name),
              build: { outDir: fileURLToPath(new URL(`../dist/${name}`, import.meta.url)), emptyOutDir: true },
            }),
          ),
        )
      },
    },
  }
}
