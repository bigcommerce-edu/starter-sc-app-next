# Changelog

## 1.3.0

_Based on Next.js 16.5.0_

### Summary

Upgrades the base framework to Next.js 16.5.0 and upgrades the
project's other dependencies to their latest versions. With the newer
OpenNext adapter, the Cloudflare scaffold no longer has to switch the app to
fetch-level caching or rename `proxy.ts`. Some app code now follows
conventions introduced in Next.js 16.3–16.5. 

### Changed

- **Framework**: Upgrade Next.js to 16.5.0. The root commit keeps
  `create-next-app`'s defaults, including Cache Components, Partial
  Prefetching, and its default `AGENTS.md`. The next commit turns Cache
  Components and Partial Prefetching off and stops `next dev` from
  rewriting `AGENTS.md`.
- **Lab steps**: The Cloudflare enhancement no longer swaps the app to
  fetch-level caching or renames `proxy.ts`. The caching enhancement now
  also enables Partial Prefetching, switches `isAuthorizedForStore` to
  `io()`, and opts the `(root)` dev pages out of instant-navigation
  validation.
- **pnpm**: `packageManager` pnpm@11.28.12.
- **Dependencies**: `jose` 6.2.19, `zod` 4.6.7, `pg` 8.23.1, `@types/pg` 8.23.1, 
`node-pg-migrate` 9.0.1, and `@types/node` resolved 24.19.4.
- **BigDesign (Lab 1, step 1)**: `@bigcommerce/big-design` 5.1.0 and
  `styled-components` 6.7.0. 
- **Cloudflare**: `@opennextjs/cloudflare` 1.20.20 and `wrangler`
  `^4.171.0`.
- **Cloudflare scaffold**: `pnpm scaffold cloudflare` no longer runs the
  cache swap, sets `cacheComponents: false`, or renames `src/proxy.ts` to
  `src/middleware.ts`. 
- **Partial Prefetching**: `next.config.ts` sets `partialPrefetching: true`.
- **Instant-navigation validation**: the `(root)` dev pages export
  `instant = false`. 
- **Error boundaries**: `global-error.tsx`, `(root)/error.tsx`, and
  `store/[storeHash]/error.tsx` use `retry` instead of `reset`. 
- **`io()`**: `isAuthorizedForStore` calls `io()` from `next/cache` instead
  of `connection()`, as Next.js 16.3+ recommends.
- **Route page types**: the route pages use Next's generated
  `PageProps<route>` instead of hand-written `Promise<Record<...>>` types. 
- **Next.js agent files**: `next dev` in Next.js 16.5 writes its own agent
  rules and upgrade reminders into `AGENTS.md`. `next.config.ts` turns that
  off (`agentRules: false` and `experimental.agentUpgrade: false`). The
  original Next.js blocks are kept in the new `AGENTS-Next.md`, and
  `AGENTS.md` points to it.

### Deprecated

- **The cache swap** (Cache Components → fetch-level caching) is deprecated
  and likely to be removed in a future version. That covers
  `scripts/cache-swap/` (the swap script and its manifest), the
  `@cache-components-only` markers, fetch-level caching under a profile and
  tags through the REST client's `cache` option, and the `scaffold-hosting`
  skill's `cache-swap` profile. 

## 1.2.3

_Based on Next.js 16.2.9_

### Summary

Adds a coding agent skill for the hosting scaffolds and the cache swap, and
corrects docs that had drifted from the swap's actual behavior. Carried over
from `main`. No lab or enhancement was added, removed, or renumbered, no lab
code changed, and no dependency versions changed.

### Added

- **`scaffold-hosting` agent skill** (`.agents/skills/scaffold-hosting/`).
  Runs `pnpm scaffold vercel` or `pnpm scaffold cloudflare`, or only the
  cache swap. A read-only preflight first reports custom caching the swap
  can't handle, and whether the tree is already swapped or half-swapped, and
  the skill asks before fixing anything. It can rehearse the swap in a
  temporary git worktree, and verifies the result afterwards.
  Provider-specific checks are registered in
  `scripts/profiles/manifest.json`, so a new hosting profile is a manifest
  entry plus an optional module.

### Changed

- `docs/CACHE-IMPLEMENTATION-SWAP.md`: the swap's leftover check doesn't
  cover `updateTag()`, runs after files are rewritten, and only scans
  `searchDirs`. "Invalidating a New Tag" now says to leave `updateTag()`
  unmarked unless its tag exists only on a Cache Components boundary.
- `docs/USING-AS-A-STARTER.md`: the cached-read example now uses markers and
  `cacheProfile()`, and the cache profiles are described as living in
  `lib/cache/cache-profiles.ts` rather than `next.config.ts`.
- `docs/CLOUDFLARE-DEPLOYMENT.md`: the D1 tag cache description says
  `updateTag()` instead of `revalidateTag()`.
- `docs/CLOUDFLARE-DEPLOYMENT.md` and `docs/VERCEL-DEPLOYMENT.md` each gain a
  "Using an AI Coding Agent Instead" sub-section in step 1.
- `AGENTS.md`, `README.md`, and the `bootstrap-app` skill mention
  `scaffold-hosting`.

## 1.2.2

_Based on Next.js 16.2.9_

### Summary

Fixes the customers mock data's `email:in` filter and standardizes how the
setup docs generate secrets. Carried over from `main`. No lab or enhancement
was added, removed, or renumbered, and no dependency versions changed.

### Fixed

- **Customers mock `email:in` filter**
  (`src/lib/gift-certs-manager/customers/mock/customers-list-handler.ts`).
  The mock now treats `email:in` as a comma-separated list, matching the real
  endpoint, so the by-email account lookups (which send every certificate's
  address in one request) match each address instead of none. Folded into the
  customers enhancement, with a matching note on the
  `handleCustomersListRequest` TODO.

### Changed

- `docs/LOCAL-SINGLE-CLICK-APP.md`, `docs/VERCEL-DEPLOYMENT.md`, and
  `docs/CLOUDFLARE-DEPLOYMENT.md` generate secrets with
  `openssl rand -base64 32` instead of a Node one-liner.

## 1.2.1

_Based on Next.js 16.2.9_

### Summary

Adds two coding agent skills for developers using this repository as a
starter, plus the documentation that introduces them. Carried over from
`main`. No lab or enhancement was added, removed, or renumbered, no lab code
changed, and no dependency versions changed.

### Added

- **`bootstrap-app` agent skill** (`.agents/skills/bootstrap-app/`). Removes
  the gift certificates example, bootstraps a single starter page for the
  developer's own feature, and replaces the lab project's docs with app docs.
- **`scaffold-data-access` agent skill**
  (`.agents/skills/scaffold-data-access/`). Scaffolds a data access layer in
  `src/lib/<feature>/` for BigCommerce API resources, with optional mock
  handlers, or adds operations to an existing one.
- `.claude/skills`, a symlink to `.agents/skills` so Claude Code picks up
  the skills.

### Changed

- `AGENTS.md` gains a "System Setup & Tools" section describing where the
  skills live and how to mirror them into `.claude/skills`.
- `README.md` and `docs/USING-AS-A-STARTER.md` describe the skills, including
  a new "Using an AI Coding Agent Instead" section in the starter guide.

## 1.2.0

_Based on Next.js 16.2.9_

### Summary

Adds a Cloudflare Workers deployment path alongside the existing Vercel one,
and the cache-implementation swap it depends on. Two new enhancements were
added and no existing lab or enhancement was renumbered; no dependency
versions changed.

### Added

- **New enhancement — Enable swapping Cache Components for fetch-level caching
  (`cache-swap`).** Introduces the swap script and its manifest, the
  `@cache-components-only` markers that drive it, cache options on the REST
  client, and the `no-cache` profile. Positioned immediately after the
  `caching` enhancement; every enhancement after it carries its own markers
  and manifest entries.
- **New enhancement — Cloudflare Workers deployment with OpenNext
  (`cloudflare`).** Builds the Workers deployment directly into the app: the
  D1 credentials-store driver and its migrations, the OpenNext and Wrangler
  configuration, the deployment scripts, and the swap to fetch-level caching.
- **New enhancement — Opt-in Cloudflare deployment scaffolding
  (`scaffold-cloudflare`).** Strips that implementation back out behind a
  `pnpm scaffold cloudflare` command, mirroring how the Vercel tooling is
  introduced and then made opt-in.
- **Uncached reads for Server Actions.** `fetchGiftCertificateUncached` and
  `fetchCustomersByEmailUncached` let an action validate against current
  state rather than a cached copy, using an explicit `no-cache` profile.

### Changed

- The Postgres driver alias in `next.config.ts` is now built by a
  `buildCredentialsDriverAliases()` helper, introduced with the alias itself
  rather than extracted later.
- Cache Components imports are grouped into marker blocks from the commit
  that first adds them, so the swap has a single region to remove.
- `pnpm-workspace.yaml` approves the `esbuild` and `workerd` builds.

## 1.1.3

_Based on Next.js 16.2.9_

### Summary

Two non-structural fixes carried over from `main`: a performance fix to
credential encryption/decryption, and a README cleanup. No lab or
enhancement was added, removed, or renumbered, and no dependency versions
changed.

### Changes

- Replaced `scrypt` with a cached SHA-256 key derivation in
  `src/lib/credentials-store/encryption.ts` (part of the boilerplate, not a
  lab step). `scrypt` is deliberately slow, which bought no security against
  a machine-generated secret while costing real per-call latency; `decrypt`
  falls back to the old `scrypt`-derived key so credentials written before
  the switch stay readable.
- Removed the "BigDesign and React 19" warning section from the project
  README, which was addressing incompatibility concerns that no longer
  apply.

## 1.1.2

_Based on Next.js 16.2.9_

### Summary

Moved the **Add to Balance** gift certificate action out of Lab 1 and into
the gift certificate enhancement that is meant to teach it. No framework or
dependency versions changed, and the final state of the code is identical to
1.1.1 — this release only changes *which step* introduces the action. No lab
or enhancement was added, removed, or renumbered.

In 1.1.1, `gift-certificate-balance-tab.tsx` already declared the `"add"`
balance action from Lab 1 Step 7 onward: the `BalanceAction` union, its
`ACTION_LABEL` entry, the `getConfirmationMessage` case, and the `addAmount`
state were all present hundreds of commits before the `gift-certs-enh`
enhancement whose "Add to Balance action for gift certificates" step is
supposed to introduce them. That left the enhancement step with almost
nothing to do, and gave Lab 1 learners a balance tab containing an action no
lab step had explained.

### Changes

- Narrowed `BalanceAction` to `"refill"` in Lab 1's "Status update and
  balance refill actions" step, and dropped the matching `ACTION_LABEL`
  entry, so Lab 1 introduces only the refill action its own step covers.
- Reinstated the `add` action in the enhancement's "Add to Balance action
  for gift certificates" step, which now adds the union member, the
  `ACTION_LABEL` entry, the `getConfirmationMessage` case, and the
  `addAmount` state itself — matching the TODO comment that precedes it.
- Adjusted the pending-action TODO markers between those two points to read
  `// TODO: Add "add" and "transfer" actions` while the `add` action is
  still outstanding.

## 1.1.1

_Based on Next.js 16.2.9_

### Summary

Consolidated the caching configuration into a single module. The lifetime
profiles and the switch that enables caching moved out of `next.config.ts`
into `lib/cache/cache-profiles.ts`, and the environment variable that
controls caching was renamed from `CACHE_COMPONENTS_ENABLED` to
`CACHE_ENABLED`. Caching behavior is unchanged. No lab or enhancement was
added, removed, or renumbered.

This is groundwork for hosting the app on Cloudflare Workers, which cannot
run Cache Components: the staged-render path corrupts streamed HTML there
(see opennextjs-cloudflare#1225). A Cloudflare build has to cache at the
fetch level instead, so the parts of the caching setup that don't depend on
where caching attaches now live in one module that both approaches can
share.

### Changes

- Added `lib/cache/cache-profiles.ts`, holding the `standard` and `extended`
  lifetime profiles, the zero-second profile used when caching is off, and
  the `cacheProfile()` lookup each `use cache` boundary now calls. `cacheLife`
  accepts an inline `{ stale, revalidate, expire }` object as well as a named
  profile, so the `cacheLife` block and its helpers were removed from
  `next.config.ts`. Folded into the caching enhancement, which is where the
  module is introduced.
- Added a `CacheLifetimeProfile` interface and `CACHE_PROFILE_STANDARD` /
  `CACHE_PROFILE_EXTENDED` constants, so profiles are typed and selected by
  constant rather than by a bare string. All three lifetime fields are
  required, unlike Next's own `CacheLife`, where each is optional.
- Renamed `CACHE_COMPONENTS_ENABLED` to `CACHE_ENABLED`. The old name
  described the `cacheComponents` flag it worked around; the variable now
  simply turns caching on and off. Folded into the caching enhancement's
  step, alongside the `.env.example` entry.
- Converted the `cacheLife` call sites in the customers and App Extension
  enhancements to the new `cacheProfile()` form, each folded into the code
  commit that introduced that call.

## 1.1.0

_Based on Next.js 16.2.9_

### Summary

Upgraded BigDesign to 5.x and styled-components to 6.x, and promoted the
BigDesign dependency install out of the boilerplate into a lab step of its
own. Lab 1 gains a new first step, so its remaining steps shift by one:
`ui-01` through `ui-07` are now `ui-02` through `ui-08`. No other lab or
enhancement changed.

### Changes

- Upgraded `@bigcommerce/big-design` to 5.0.0, `@bigcommerce/big-design-icons`
  and `@bigcommerce/big-design-theme` to 3.0.0, and `styled-components` to
  6.5.3. `@types/styled-components` is gone — v6 ships its own types. The
  `peerDependencyRules` block that pinned BigDesign's React peers to 19 is no
  longer needed either, since BigDesign 5 supports React 19 directly.
- Removed the `components/ui/big-design.tsx` and
  `components/ui/big-design-icons.tsx` re-export barrels. They existed to put
  the `"use client"` boundary in one place; BigDesign 5 carries its own client
  boundaries, so every component now imports from `@bigcommerce/big-design`
  and `@bigcommerce/big-design-icons` directly. The barrels are never created
  anywhere in the history, so the labs teach direct imports from the start.
- Added Lab 1 Step 1, "Install the BigDesign and styled-components packages",
  which installs all four packages in one commit. Installing the UI toolkit is
  a core part of building a BigCommerce app, so it belongs in the lab rather
  than in the boilerplate a learner copies. It has no TODO commit, since a
  dependency install leaves nothing for a learner to fill in.
- Updated `docs/ARCHITECTURE.md` and `docs/USING-AS-A-STARTER.md`, which still
  described the removed re-export barrels.

## 1.0.4

_Based on Next.js 16.2.9_

### Summary

Two UAT fixes folded into the existing `customers` enhancement: the Name
column now sorts by the field it actually displays, and the main nav's active
pill is styled inline so it survives the control panel iframe. No lab steps
were added, renumbered, or removed, so the step tags are unchanged from
`1.0.3`.

### Changes

- Sorted the customers Name column on `first_name` instead of `last_name`.
  The v3 customers endpoint has no `name` field, and the column renders
  "{first_name} {last_name}", so sorting on the last name disagreed with what
  the user saw. The mock list handler now reads the sort *field* out of the
  `sort` param too — not just the direction — so MOCK mode orders rows the
  same way the real endpoint does instead of always sorting by full name.
- Styled the main nav's active pill with an inline `style` (values taken from
  the BigDesign theme) rather than `Box`'s `backgroundColor`/`padding` props.
  Those props resolve to a styled-components generated class, and in the
  control panel iframe the build-time prerender and the running server use
  different module registries that disagree on the component's group id.
  styled-components v5 swallows the resulting `insertRule` failure, silently
  dropping the rule and leaving the pill with no background or padding.
  Inline styles are attribute-level and can't be dropped that way.

## 1.0.3

_Based on Next.js 16.2.9_

### Summary

UAT fixes folded into the existing lab structure. Adds control panel logout
synchronization, distinguishes a deleted record from a generic failure in the
gift certificate Server Actions, makes caching switchable by environment
variable, and unifies the balance-action gating the list and detail pages had
drifted apart on. No lab steps were added, renumbered, or removed, so the step
tags are unchanged from `1.0.2`.

### Changes

- Added `components/layout/bigcommerce-control-panel-sync.tsx`, which loads
  BigCommerce's JS SDK and subscribes to its `onLogout` event, plus the
  `logoutFromControlPanel` Server Action and the `clearSession` cookie helper
  it calls. Mounted from the store layout so it only runs on store-scoped
  routes. The component, the action, the layout mount, and the
  `session-cookie.ts` stubs are all boilerplate; `clearSession` is implemented
  alongside the rest of the cookie behavior in the session cookie step.
- Added `isNotFoundError` to `lib/errors/app-error.ts`, recognizing both a
  404 from a v2 single-resource endpoint and an explicit `NOT_FOUND` raised
  by a v3 list-style lookup. Each gift certificate Server Action now reports
  a missing record distinctly, folded into the step that introduces it.
- Made caching opt-in via `CACHE_COMPONENTS_ENABLED`. `cacheComponents` stays
  `true` so the `use cache` directives still compile; the switch instead swaps
  both `cacheLife` profiles for a zero-second one. Folded into the caching
  enhancement, with the variable added to `.env.example` in the same commit.
- Extracted `canRefill`, `canAddToBalance`, and `canTransferToStoreCredit`
  into `gift-certificates/status.ts` so the list actions menu and the Balance
  tab share one definition of when each action is offered — they previously
  disagreed about Refill. All three ship with the gift certificates
  data-access layer; `canTransferToStoreCredit` is widened to require a
  registered customer account once the enhancement introduces the
  account-bearing certificate type.
- Dismissing a confirmation modal (Cancel, Esc, or the close button) now
  abandons the pending edit rather than just hiding the dialog, on both the
  Details and Balance tabs. Each tab's resets land in the step that
  introduces the corresponding action.
- Fixed the main nav to highlight Gift Certificates on the index route, and
  to keep a consistent weight and alignment across items.
- Treated a cleared date filter in `CustomerFilters` as no filter rather than
  an invalid date.
- Switched `ControlPanelLink`'s trailing icon from `OpenInNewIcon` to
  `LogoutIcon`, signalling that the link leaves the app.
- Added `public/northlight-logo-350x130.svg`, the aspect ratio the
  BigCommerce Dev Portal expects for an app listing logo.
- Documented control panel synchronization and the caching switch in
  `docs/ARCHITECTURE.md`, and noted the caching variable in
  `docs/TUTORIAL.md`.
- Tightened the refill validation: a refill must now raise the balance, so a
  new balance at or below the current one is rejected server-side rather than
  silently applied as a debit. The Balance tab says the amount must exceed the
  current balance and keeps the Refill button disabled until it does, and the
  Add to Balance and Transfer to Store Credit buttons are likewise disabled
  until an amount is entered.

### Lab step corrections

Fixes to existing steps that were teaching less than they appeared to. None
of these change the finished app — the final tree is unchanged.

- Made the `postgres-driver-loader.ts` stub genuinely compile-only. It
  previously shipped its finished one-line re-export in the stub commit, so
  the Postgres driver loader step had nothing left to write; that step now
  adds the export itself.
- Removed two stale `TODO:` comments in `data-mode-banner.tsx` and
  `developer-info-panel.tsx` that asked the learner to switch to the
  BigDesign barrel imports those files already used.
- Reworded the `globals.css` token header to describe the tokens as
  temporary stand-ins for the BigDesign theme, rather than a permanent port —
  the file is deleted two commits later when BigDesign is wired in.
- Made the gift certificate Server Actions refresh the UI from the step that
  first writes them, using `revalidatePath` on the list and detail routes.
  Previously a status update or refill returned success without the page
  reflecting it until the caching enhancement introduced `updateTag`, so the
  actions appeared broken for the several steps in between. The caching
  enhancement now replaces `revalidatePath` with tag-based invalidation
  rather than adding revalidation for the first time, and its TODO says so.

## 1.0.2

_Based on Next.js 16.2.9_

### Summary

Documentation-only release. Restructures the written guidance so the README
acts as a chooser between the project's three uses — running the example,
following the tutorial, and building on the starter — and moves the
four-step run-the-example walkthrough into a guide of its own. No lab code
changed, so the lab steps and their tags are unchanged from `1.0.1`.

### Changes

- Extracted the four-step progression (`MOCK` mode, a static token, the
  local single-click app, hosted deployment) out of `README.md` into a new
  `docs/RUN-EXAMPLE-APP.md`, and rewrote the README as a three-option
  chooser pointing at it. Repointed the cross-references in
  `docs/LOCAL-SINGLE-CLICK-APP.md`, `docs/USING-AS-A-STARTER.md`,
  `docs/VERCEL-DEPLOYMENT.md`, and `docs/TUTORIAL.md` from the README's
  Getting Started anchor to the new guide.
- Switched the tutorial's setup instructions from
  `create-next-app -e <tree-url>` to
  [`degit`](https://github.com/Rich-Harris/degit), in Getting Started and
  in each lab's "Fresh setup if needed" block, and added the `git init`
  steps for the learner's own repository.
- Documented the boilerplate segments in `AGENTS.md` (the reference-only
  `depend`, `root`, `mock-data`, and `boilerplate` tag pairs) and added a
  "The Boilerplate" section to `docs/TUTORIAL.md` linking each segment's
  diff, so a learner can review how the scaffolding was assembled.
- Added a warning to `docs/ARCHITECTURE.md` and the caching enhancement in
  `docs/TUTORIAL.md` that caching may be the wrong trade-off for an
  admin-targeted app, noting that the example invalidates on its own
  actions but serves stale data when a store changes externally, and
  recommending webhook-driven invalidation.
- Added upstream documentation links for the three tunneling options (VS
  Code port forwarding, GitHub Codespaces, and the ngrok agent) in
  `docs/LOCAL-SINGLE-CLICK-APP.md`, and short descriptions for the
  uninstall and caching enhancements in `docs/TUTORIAL.md`.
- Added `ARTIFACTS/*` to `.gitignore`.

## 1.0.1

_Based on Next.js 16.2.9_

### Summary

Documentation-only release. Expands the project's written guidance from a
single pointer-style README into a set of task-oriented guides covering
running the example app, running it locally as a real single-click app,
deploying it, and building on it as a starter. No lab code changed, so the
lab steps and their tags are unchanged from `1.0.0`.

### Changes

- Rewrote `README.md` as a staged onboarding path: what a single-click app
  is, what the BigCommerce developer portal provides (client credentials,
  callback URLs, OAuth scopes), and a four-step progression from `MOCK`
  mode through a static token, the full install/session flow, and
  deployment.
- Added `docs/LOCAL-SINGLE-CLICK-APP.md`, covering `MULTITENANT` mode, a
  public HTTPS tunnel to the dev server, and the minimum developer-portal
  configuration needed to install locally.
- Added `docs/USING-AS-A-STARTER.md`, covering removal of the gift
  certificates example feature and which layers to keep when building a
  real app.
- Added `docs/VERCEL-DEPLOYMENT.md`, covering deployment with a hosted
  Postgres database.
- Expanded `docs/ARCHITECTURE.md`.
- Resolved the two outstanding `TODO:` placeholders in `docs/TUTORIAL.md`
  into links to the new local-setup and deployment guides, added the
  dependency-install and dev-server commands to Getting Started, and
  grouped the enhancements under a "Taking It Further" section.

## 1.0.0

_Based on Next.js 16.2.9_

### Summary

Initial project-versioned progressive history. Establishes the lab's own
version line (separate from the base-framework version) and the
supporting structure: a tutorial document, a changelog, and the
traditional-branch / progressive-history Git model.

### Changes

- Introduced project versioning in `package.json` (`version`), tagged on
  the progressive history tip.
- Built the first progressive history: clean Next.js install,
  setup/boilerplate, and strict 1:1 TODO → code lab steps across 5 main
  labs (BigDesign UI, the REST API client, the single-click app auth
  workflow, session tracking, and the Postgres driver) plus 8
  enhancements (uninstall/remove-user, caching, rate-limiting, the
  Customers feature, gift certificate transfer-to-store-credit and
  account decoration, the GraphQL client and App Extension registration,
  control panel links, and opt-in Vercel deployment scaffolding).
- Added `docs/TUTORIAL.md` (with a "Based on version" banner),
  `docs/ARCHITECTURE.md`, this `CHANGELOG.md`, and `AGENTS.md` / `CLAUDE.md`
  documenting the lab repo model and conventions.
- Recorded the base-framework release as a `framework-16.2.9` anchor tag.
