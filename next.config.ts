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

const nextConfig: NextConfig = {
  // Stop `next dev` from writing its agent rules into AGENTS.md.
  agentRules: false,
  // create-next-app turns Cache Components and Partial Prefetching on by
  // default. This app starts with both turned off.
  cacheComponents: false,
  partialPrefetching: false,
  // TODO: Add compiler.styledComponents: true
  //  - Needed so styled-components' displayName/id transform runs, avoiding a
  //    hydration mismatch between server and client class names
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
