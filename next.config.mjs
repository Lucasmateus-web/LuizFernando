/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Photos are optimised on demand: AVIF/WebP at the width each screen asks for.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [96, 160, 256, 384],
    // 85 is for the hero photos, where fine detail is visible at full width.
    qualities: [75, 85],
    minimumCacheTTL: 2592000,
  },
}

export default nextConfig
