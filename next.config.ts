import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stop `next dev` from writing its agent rules into AGENTS.md.
  agentRules: false,
  // create-next-app turns Cache Components and Partial Prefetching on by
  // default. This app starts with both turned off.
  cacheComponents: false,
  partialPrefetching: false,
  experimental: {
    // Likewise stops `next dev` from writing its upgrade-reminder block into
    // AGENTS.md (it defaults to "security").
    agentUpgrade: false,
  },
};

export default nextConfig;
