/** @type {import('next').NextConfig} */

// When deploying to GitHub Pages under https://<user>.github.io/csk-legacy/
// the app is served from a sub-path. We enable static export + the correct
// basePath/assetPrefix so every asset resolves correctly.
const isProd = process.env.NODE_ENV === "production";
const repoBase = "/csk-legacy";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  // Pages serves from /csk-legacy in production; locally we keep the root.
  basePath: isProd ? repoBase : "",
  assetPrefix: isProd ? `${repoBase}/` : "",
  trailingSlash: true,
  images: {
    // GitHub Pages has no image-optimization server, so we must not optimize.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "commons.wikimedia.org" },
    ],
  },
};

export default nextConfig;
