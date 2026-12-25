import { brandFavicon, brandLockup, brandStyles, ogImage } from './brand.generated.ts';

const title = 'shopify-cli-condom · safe theme development for AI agents';
const description = 'Your AI agent can work on your Shopify theme with real store data. It can read any theme but only edit development themes.';
const source = 'https://github.com/notambourine/shopify-cli-condom';
const hosting = `${source}/blob/main/worker/README.md`;

const lane = (request: string, destination?: string) => `
          <li class="lane${destination ? '' : ' lane--no'}">
            <span class="lane__ask">${request}</span>
            <span class="lane__end">${destination ? `<span class="sr">Allowed: </span>${destination}` : 'Refused'}</span>
            <span class="lane__in" aria-hidden="true"></span>
            <span class="lane__mark" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${destination ? '<path d="M20 6 9 17l-5-5"/>' : '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'}</svg></span>
            <span class="lane__out" aria-hidden="true"></span>
          </li>`;

const render = (host: string) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <title>${title}</title>
  <link rel="icon" type="image/svg+xml" href="${brandFavicon}">
  <link rel="canonical" href="https://${host}/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="NoTambourine">
  <meta property="og:url" content="https://${host}/">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="https://${host}/og.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Practice safe theme development. ${description}">
  <meta name="twitter:card" content="summary_large_image">
  <style>
    ${brandStyles}
    * { box-sizing: border-box; }
    body { margin: 0; }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    .intro { max-width: 38em; margin-top: var(--sp-6); font-size: 1.125rem; }
    .map { --gate: clamp(4.5rem, 16vw, 13rem); margin: clamp(2.5rem, 6vw, 4.5rem) 0 0; }
    .map ol { list-style: none; margin: 0; padding: 0; }
    .map__head, .lane { display: grid; grid-template-columns: minmax(0, 1fr) var(--gate) minmax(0, 1fr); }
    .map__head { font-size: var(--fs-caption); line-height: var(--lh-tight); }
    .map__head b { display: block; font-size: clamp(1rem, 2.2vw, 1.5rem); font-weight: var(--fw-bold); color: var(--fg1); }
    .map__head > * { padding-bottom: var(--sp-5); }
    .map__head > :last-child, .lane__end { text-align: right; }
    .map__gate { padding: var(--sp-5) var(--sp-2); text-align: center; border-radius: var(--r-md) var(--r-md) 0 0; }
    .lane { position: relative; grid-template-rows: 1fr auto; align-items: center; font-size: clamp(0.9375rem, 1.9vw, 1.25rem); line-height: var(--lh-tight); }
    .lane::before { content: ''; grid-area: 1 / 2 / 3 / 3; align-self: stretch; background: var(--nt-bg); }
    .lane:last-child::before { border-radius: 0 0 var(--r-md) var(--r-md); }
    .lane__ask, .lane__end { align-self: end; padding-top: var(--sp-6); color: var(--fg1); font-weight: var(--fw-semibold); }
    .lane__ask { grid-area: 1 / 1; padding-right: var(--sp-3); }
    .lane__end { grid-area: 1 / 3; padding-left: var(--sp-3); }
    .lane__in, .lane__out { height: 0; border-top: 4px solid var(--support-fg); }
    .lane__in { grid-area: 2 / 1; }
    .lane__out { grid-area: 2 / 3; position: relative; margin-right: 3px; }
    .lane__out::after { content: ''; position: absolute; right: 0; top: -9px; width: 14px; height: 14px; border: solid var(--support-fg); border-width: 4px 4px 0 0; transform: rotate(45deg); }
    .lane__mark { grid-area: 2 / 2; display: flex; align-items: center; height: 56px; color: var(--nt-mint); }
    .lane__mark::before, .lane__mark::after { content: ''; flex: 1; border-top: 4px solid; }
    .lane__mark svg { flex: none; margin-inline: var(--sp-2); }
    .lane--no .lane__end { color: var(--fg3); font-weight: var(--fw-regular); }
    .lane--no .lane__in { border-top: 4px dashed var(--line-control); }
    .lane--no .lane__out, .lane--no .lane__mark::before, .lane--no .lane__mark::after { visibility: hidden; }
    .lane--no .lane__mark { color: var(--nt-fg2-dark); }
    pre { overflow-x: auto; margin: var(--sp-8) 0 0; padding: var(--sp-6); background: var(--nt-bg); border-radius: var(--r-md); color: var(--nt-fg1-dark); line-height: 1.8; }
    .limits { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr)); gap: var(--sp-10) clamp(2rem, 6vw, 5rem); margin-top: var(--sp-10); }
    .limits p { max-width: 32em; margin-top: var(--sp-2); }
  </style>
</head>
<body>
  <a class="nt-skip" href="#main">Skip to content</a>
  <div class="nt-cover theme-dark">
    <header class="nt-header">
      <a href="https://notambourine.com" class="nt-brand" aria-label="NoTambourine home"><img src="${brandLockup}" alt=""></a>
      <nav class="nt-header__links" aria-label="Primary">
        <a href="#how">How it works</a>
        <a href="#setup">Setup</a>
        <a href="#limits">Limits</a>
      </nav>
      <a class="nt-header__cta nt-btn nt-btn--secondary nt-btn--sm" href="https://notambourine.com/tom">Talk to Tom</a>
    </header>
    <div class="nt-wrap">
      <h1>Practice safe theme development.</h1>
      <p>Your AI agent can work on your Shopify theme with your real products and settings. It can look at any theme you have, but it can only edit development themes.</p>
      <a class="nt-btn nt-btn--primary nt-btn--lg" href="${source}">View on GitHub</a>
    </div>
  </div>
  <main id="main">
    <section class="nt-band theme-light" id="how">
      <div class="nt-wrap">
        <h2>Theme access that's intern and agent proof</h2>
        <p class="intro">On Shopify, anyone with a token to edit a development theme can also overwrite your live one. Shopify won't let you grant one without the other. The proxy does. It keeps your Theme Access token and accepts sealed copies that can only edit development themes.</p>
        <figure class="map" aria-label="Which requests the proxy allows">
          <div class="map__head" aria-hidden="true">
            <span><b>Agent or intern</b>has a sealed token</span>
            <span class="map__gate theme-dark"><b>Proxy</b>has the real one</span>
            <span><b>Your store</b>on Shopify</span>
          </div>
          <ol>${lane('Read any theme, even the live one', 'Any theme')}${lane('Edit a development theme', 'Development themes')}${lane('Edit any other theme')}${lane('Publish a theme')}
          </ol>
        </figure>
      </div>
    </section>
    <section class="nt-band theme-light" id="setup">
      <div class="nt-wrap">
        <h2>Install the package and give it a sealed token</h2>
        <p class="intro">The package runs <code>theme dev</code> and <code>theme pull</code> and rejects every other Shopify CLI command. Whoever runs your proxy issues the token. Load it from a secret manager.</p>
<pre tabindex="0"><code>npm install --ignore-scripts --save-dev @notambourine/shopify-cli-condom

SHOPIFY_CLI_CONDOM_PROXY=${host}
SHOPIFY_CLI_THEME_TOKEN=shptka_sealed_...

npx shopify-cli-condom dev --store your-store</code></pre>
      </div>
    </section>
    <section class="nt-band theme-light" id="limits">
      <div class="nt-wrap">
        <h2>What a sealed token can still do</h2>
        <div class="limits">
          <div>
            <h3>If someone copies it</h3>
            <p>They can read every theme and create, edit or delete development themes on that one store until the token expires.</p>
          </div>
          <div>
            <h3>If you need to cancel it</h3>
            <p>You can't cancel just one. Rotating the Theme Access token cancels every sealed copy.</p>
          </div>
          <div>
            <h3>If the agent also has the real token</h3>
            <p>It can go around the proxy and change your live theme. Keep the Theme Access token out of its environment.</p>
          </div>
          <div>
            <h3>If someone else runs the proxy</h3>
            <p>They can decrypt every token you send it. If you'd rather not trust them with that, <a href="${hosting}">host your own</a>.</p>
          </div>
        </div>
      </div>
    </section>
  </main>
  <div class="nt-cover nt-cover--end theme-dark">
    <div class="nt-wrap">
      <h2>Go ahead, give the intern a token.</h2>
      <p>The code and tests are on GitHub, along with instructions for running the proxy yourself.</p>
      <a class="nt-btn nt-btn--primary nt-btn--lg" href="${source}">View on GitHub</a>
    </div>
    <footer class="nt-footer">
      <a href="https://notambourine.com" class="nt-brand" aria-label="NoTambourine home"><img src="${brandLockup}" alt=""></a>
      <nav class="nt-footer__groups" aria-label="Site">
        <div>
          <p class="nt-footer__label">shopify-cli-condom</p>
          <ul>
            <li><a href="${source}">Source</a></li>
            <li><a href="${hosting}">Host your own proxy</a></li>
          </ul>
        </div>
        <div>
          <p class="nt-footer__label">NoTambourine</p>
          <ul>
            <li><a href="https://notambourine.com/tom">Talk to Tom</a></li>
          </ul>
        </div>
      </nav>
      <p class="nt-footer__legal">NoTambourine · a boutique AI-native engineering agency</p>
    </footer>
  </div>
</body>
</html>`;

let cached: { host: string; page: string } | undefined;

export function landing(method: string, host: string): Response {
  if (cached?.host !== host) cached = { host, page: render(host) };
  return new Response(method === 'HEAD' ? null : cached.page, {
    headers: {
      'cache-control': 'public, max-age=300',
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'content-type': 'text/html; charset=utf-8',
      'referrer-policy': 'no-referrer',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
    },
  });
}

const ogBytes = Uint8Array.from(atob(ogImage), (c) => c.charCodeAt(0));

export function og(method: string): Response {
  return new Response(method === 'HEAD' ? null : ogBytes, {
    headers: {
      'cache-control': 'public, max-age=86400',
      'content-type': 'image/png',
      'x-content-type-options': 'nosniff',
    },
  });
}
