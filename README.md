# CircuitGig website

Official landing page for CircuitGig, built as a static Cloudflare Pages site.

## Local preview

```sh
npx wrangler pages dev .
```

## Deployment

Pushes to `main` deploy the repository root to the `circuitgig-site` Cloudflare Pages project through GitHub Actions. The repository requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` Actions secrets.

Production domain: <https://circuitgig.com/>
