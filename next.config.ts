import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Turbopack is deliberately not enabled. `next dev` and `next build` on
  // Next 15 use webpack by default, which is the more predictable of the two
  // bundlers today. Do not add `--turbopack` to the npm scripts.

  // The Talk with Six page was first published as The Next Batch, at
  // /next-batch. Links to the old address, shared or bookmarked, land
  // on the page under its new name.
  async redirects() {
    return [
      {
        source: "/next-batch",
        destination: "/talk-with-six",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
