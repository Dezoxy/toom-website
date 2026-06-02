/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export -> Cloudflare Pages serves the `out/` directory directly.
  output: "export",
  images: {
    // Required for `output: 'export'` (no Image Optimization server).
    unoptimized: true,
  },
}

export default nextConfig
