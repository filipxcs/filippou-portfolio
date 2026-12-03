import type { NextConfig } from 'next'

// Static export for Cloudflare Pages: `bun run build` writes the whole site to dist/.
const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'dist',
  images: { unoptimized: true },
  reactStrictMode: true,
  // Pin the workspace root to this folder (a stray lockfile in a parent folder confuses Turbopack).
  turbopack: { root: import.meta.dirname },
}

export default nextConfig
