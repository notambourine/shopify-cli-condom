# shopify-cli-condom

Practice safe theme development. Let AI agents and developers work on your
Shopify theme with real store data, and keep them off the live one.

Shopify has no token that can edit a development theme but not the live theme.
This project adds that limit in two layers:

- **The wrapper limits the command.** It runs `theme dev` and `theme pull` and
  rejects everything else, including `push` and `publish`. Use it alone to
  prevent accidents.
- **The proxy limits the token.** It keeps your real Theme Access token and gives
  out sealed copies that expire, read any theme, and write only to development
  themes. Add it when you don't trust whoever holds the token, such as an agent.

## Install

You need Node.js 24.1 or newer.

```sh
npm install --ignore-scripts --save-dev @notambourine/shopify-cli-condom
```

```json
{
  "scripts": {
    "dev": "shopify-cli-condom dev --store your-store",
    "pull": "shopify-cli-condom pull --store your-store --live"
  }
}
```

Load `SHOPIFY_CLI_THEME_TOKEN` from a secret manager, then run `npm run dev`. For
a sealed token, also set `SHOPIFY_CLI_CONDOM_PROXY` to the proxy's hostname.

To run the proxy and issue sealed tokens, see
[proxy operations](https://github.com/notambourine/shopify-cli-condom/blob/main/worker/README.md).

## Commands

`dev` creates a new development theme on every run and previews your local files
with live reload. Restart it if you add a top-level theme directory.

`pull` downloads the live theme, or any other with `--theme ID`, into your
working tree. **It overwrites changed files and deletes local theme files that
the remote theme lacks.** Pass `--nodelete` to keep them.

Both ignore `shopify.theme.toml`, `SHOPIFY_FLAG_*` variables, saved theme IDs, and
HTTP proxy variables. `.shopifyignore` still applies. Shopify CLI is bundled at
one exact version with auto-upgrade off, and its `shopify` binary stays off your
project's path.

Run `shopify-cli-condom --help` for every option.

## What it doesn't stop

- **A raw token.** Anyone who can read your Theme Access token can change the live
  theme with another Shopify CLI or a direct API call. Keep it away from agents.
- **Another Shopify CLI.** The wrapper warns if it finds one on `PATH` but can't
  block it.
- **A stolen sealed token.** Until it expires, it can read every theme and create,
  edit, and delete development themes on its store. You can't revoke just one.
  Rotating the Theme Access token invalidates them all.

---

[NoTambourine](https://notambourine.com) · a boutique AI-native engineering agency
