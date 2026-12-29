# Proxy operations

The proxy lets developers and AI agents run `theme dev` and `theme pull` without
holding the Theme Access token. They get a sealed token that expires, reads any
theme, and writes only to development themes.

It is a Cloudflare Worker with no database. **Whoever runs it can decrypt every
token sent to it**, so host your own unless you trust the operator that far.

## Deploy

1. In `wrangler.toml`, set the route and `CANONICAL_HOST` to your hostname.
2. Create the keys and deploy from this directory:

   ```sh
   npm ci --ignore-scripts
   npm run -s keygen -- --public public.jwk | npx wrangler secret put PRIVATE_KEY_JWK
   npx wrangler secret put ADMIN_SSH_PUBLIC_KEY < ~/.ssh/github_auth.pub
   npx wrangler deploy
   ```

   The admin key must be ECDSA P-256, with its private half in the admin's SSH
   agent. Skip it if you only seal locally. `keygen` won't overwrite
   `public.jwk`, so move the old file before you rotate keys.
3. Add rate limits on `POST /seal` and `/cli/*`, with headroom for theme sync and
   live reload.
4. Before anyone uses it, and again when the pinned Shopify CLI changes, check
   that theme sync, live reload, password-protected previews, and a live-theme
   pull work, and that a live-theme write is refused.

## Issue a token

You need Node.js, OpenSSH, the 1Password CLI, and GNU timeout as `gtimeout`.

```sh
npm run -s issue -- \
  --secret 'op://Shopify/example/Theme Access token' \
  --key ~/.ssh/github_auth.pub \
  --store example \
  --label employee \
  --proxy proxy.example.com
```

Tokens last 30 days unless you pass `--days`, up to 365. Without `--proxy`, the
request goes to NoTambourine's proxy. Labels are notes and grant nothing. To
renew, issue a new token.

Send the printed token over a trusted channel. The developer sets:

```sh
SHOPIFY_CLI_THEME_TOKEN=shptka_sealed_...
SHOPIFY_CLI_CONDOM_PROXY=proxy.example.com
```

To seal without the admin key, use the server's public key:

```sh
gtimeout 15 op read 'op://Shopify/example/Theme Access token' | \
  npm run -s seal -- --public public.jwk --store example --label employee
```

## Revoke access

You can't revoke one sealed token. It works on its store until it expires, even
after the holder loses GitHub, 1Password, or admin-key access.

To cut everyone off, rotate the Theme Access token for that store, or the server's
private key for every store. Then issue new tokens.
