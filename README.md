# CircuitGig website

Official landing page for CircuitGig, built as a static Cloudflare Pages site.

## Local preview

```sh
npx wrangler pages dev .
```

## Deployment

Pushes to `main` deploy the repository root to the `circuitgig-site` Cloudflare Pages project through GitHub Actions. The repository requires a `CLOUDFLARE_API_TOKEN` Actions secret with Cloudflare Pages edit access.

Production domain: <https://circuitgig.com/>
