import type { NextConfig } from "next";

// GitHub Pages serves plain files under /pharmashield-gcc. Every other build (local, Vercel)
// keeps the server features below.
const forGitHubPages = process.env.GITHUB_PAGES === "true";

const serverConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // The workspace is the product. The app shell sends visitors without a session to /login.
    return [{ source: "/", destination: "/dashboard", permanent: false }];
  },
};

// A static export has no redirects, so the Pages workflow writes an index.html that does it.
const pagesConfig: NextConfig = {
  output: "export",
  basePath: "/pharmashield-gcc",
  trailingSlash: true,
};

const nextConfig: NextConfig = {
  ...(forGitHubPages ? pagesConfig : serverConfig),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
