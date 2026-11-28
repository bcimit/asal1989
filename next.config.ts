import type { NextConfig } from "next";

const legacyRoutes = {
  "/index.html": "/",
  "/about-us.html": "/about",
  "/services.html": "/services",
  "/what-we-offer.html": "/services",
  "/contact-us.html": "/contact",
  "/thankyou.html": "/contact",
};

// Set by the GitHub Actions workflow only. Vercel (and local dev/build) get the
// normal server build with redirects, headers and optimized images; GitHub Pages
// can only serve static files, so that build switches to a static export under
// the repo's own path instead.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const basePath = isGithubPages && repoName ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isGithubPages
    ? {
        output: "export",
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
        images: { unoptimized: true },
        env: { NEXT_PUBLIC_BASE_PATH: basePath },
      }
    : {
        async redirects() {
          return Object.entries(legacyRoutes).map(([source, destination]) => ({
            source,
            destination,
            statusCode: 301,
          }));
        },
        async headers() {
          return [{
            source: "/:path*",
            headers: [
              { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
              { key: "X-Content-Type-Options", value: "nosniff" },
              { key: "X-Frame-Options", value: "DENY" },
              { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
              { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
              { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
            ],
          }];
        },
      }),
};

export default nextConfig;
