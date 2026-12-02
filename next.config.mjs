/** @type {import('next').NextConfig} */
const nextConfig = {
  // Servidor autónomo para Azure App Service (node server.js)
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
