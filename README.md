# Suverana

The Suverana website and its five demo sites, built with React, Vite and Tailwind CSS.

| Folder | Contents |
| --- | --- |
| `suverana-web` | Main website |
| `demo1` to `demo5` | Demo sites, served at `/demo1/` to `/demo5/` |

## Development

Requires Node.js 24.

```sh
npm run setup    # install packages for all six projects
npm run dev      # start the main site with all demos
npm run build    # build everything into suverana-web/dist
npm run preview  # serve the finished build locally
```

## Hosting

`netlify.toml` contains the Netlify build settings. Import the repository in Netlify and every push to `main` is published.

`wrangler.jsonc` contains the Cloudflare Workers settings. Import the repository in Cloudflare with the build command `npm run setup && npm run build` and the deploy command `npx wrangler deploy`.

The contact form needs the environment variable `VITE_FORM_ENDPOINT`: a URL that accepts the inquiry as a JSON POST, such as a Formspree form. Set it in Netlify, or in Cloudflare as a build variable, then redeploy. Without it the form shows an error on the live site.

The site must be served from the root of a domain, because the demo links start with `/`.
