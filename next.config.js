/** @type {import('next').NextConfig} */
// GITHUB_PAGES=true builds a static export for GitHub Pages (served at the
// root of bansalhimanshu0296.github.io). Vercel builds without it, unchanged.
const isPages = process.env.GITHUB_PAGES === 'true'

const nextConfig = isPages
  ? { output: 'export', images: { unoptimized: true }, trailingSlash: true }
  : {}

module.exports = nextConfig
