import type { NextConfig } from "next";

// Server Actions are rejected as cross-origin unless the request's Origin
// header matches one of these host[:port] entries (no scheme) — see
// https://nextjs.org/docs/app/api-reference/config/next-config-js/serverActions#allowedorigins.
// APP_ORIGIN is the authoritative source (see lib/routing/app-url.ts), but it's
// a full URL there, so it has to be stripped down to just the host for this.
// localhost is also needed alongside it: APP_ORIGIN is only set to the tunnel
// host when developing through devtunnels.ms (see .env.local), but the app
// still needs to work when hit directly on localhost without a tunnel.
const allowedOrigins = ["localhost:3000"];

if (process.env.APP_ORIGIN) {
  allowedOrigins.push(new URL(process.env.APP_ORIGIN).host);
}

// For credentials-store drivers that must have an indirection layer when they're
// not actually in the configured stack, stub them by aliasing the driver-loader specifier.
//
// `pg` is the
// case in point — it reaches `pg-cloudflare` through a bare require() in
// pg/lib/stream.js, and that package is one of `pg`'s optionalDependencies, so
// it usually isn't installed. Plain `next build` doesn't hit this, because `pg`
// is in Next's default serverExternalPackages and so is left as a runtime
// require rather than bundled; a Workers build, which has to produce a
// self-contained bundle, does.
function buildCredentialsDriverAliases(): Record<string, string> {
  const configuredDriver = process.env.CREDENTIALS_STORE_DRIVER;
  const aliases: Record<string, string> = {};

  if (configuredDriver !== "POSTGRES") {
    aliases["@/lib/credentials-store/postgres-driver-loader"] =
      "@/lib/credentials-store/postgres-driver-loader.unavailable";
  }

  return aliases;
}

const nextConfig: NextConfig = {
  // Stop `next dev` from writing its agent rules into AGENTS.md.
  agentRules: false,
  // TODO: Enable Cache Components and Partial Prefetching
  //  - cacheComponents: true
  //  - partialPrefetching: true
  //  - Add CACHE_ENABLED to .env.example
  // create-next-app turns Cache Components and Partial Prefetching on by
  // default. This app starts with both turned off.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    resolveAlias: buildCredentialsDriverAliases(),
  },
  // Without this, Next's SWC compiler doesn't apply styled-components'
  // displayNameAndId transform, so every styled(...) component (AppLink,
  // ControlPanelLink, etc.) gets its class name generated purely at
  // runtime — which can come out in a different order on the server's
  // render pass than on the client's first hydration pass, causing a
  // "className didn't match" hydration error. This gives every
  // styled-component a stable, deterministic class name/id instead.
  compiler: {
    styledComponents: true,
  },
  experimental: {
    // Likewise stops `next dev` from writing its upgrade-reminder block into
    // AGENTS.md (it defaults to "security").
    agentUpgrade: false,
    serverActions: {
      allowedOrigins,
    },
  },
};

export default nextConfig;
