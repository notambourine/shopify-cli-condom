# shopify-cli-condom

Lets AI agents and developers work on a Shopify theme without being able to change the live one. Shopify's theme tokens cannot make that distinction, so this repo does. If Shopify ships a development-only token, the proxy is redundant.

```
Wrapper, limits the command         src/
Proxy, limits the token             worker/src/
Landing page                        worker/src/
Self-hosting and issuing tokens     worker/README.md
```

## The boundary

- Never write to, publish, or replace a live theme. Reading any theme is fine.
- The wrapper prevents accidents; only the proxy limits what a token can do. Keep that distinction in code and copy.
- Never claim that one sealed token can be revoked, or treat its label as authorization.

## Wrapper

- Build the child's arguments and environment from allowlists. Never pass caller input through.
- Before adding a flag, prove it cannot reach a live theme, publish, push, or select an environment.
- Cleanup never touches the source theme.

## Proxy

- Deny by default. Before forwarding any mutation or preview, confirm its target is a development theme.
- Widen the policy only when the pinned CLI needs it, and add denial tests in the same change.

## Dependencies

- Install with `--ignore-scripts`. Install scripts leave a tree that packs into a broken tarball.
- Merge Dependabot PRs by hand after reading the changelog. A merge that changes the bundled packages publishes to npm.
- Hold a Shopify CLI bump until that version is 24 hours old. Read it for new flags, environment variables, and background behavior such as self-upgrade, since each can bypass the wrapper.
- Check CLI behavior against the pinned version. A stale `node_modules` tests the wrong one.

## Shipping

- npm: bump `package.json` past the latest `v*` tag, merge, then push the matching tag.
- Worker: Cloudflare deploys every push to `main`. Confirm with the `Workers Builds` check on that commit, never a manual `wrangler deploy`.
- Back every public safety claim with a test, and write copy in the voice of the pinned `@notambourine/brand-kit`.
