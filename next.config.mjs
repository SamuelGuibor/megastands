/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  webpack: (config, { dev }) => {
    if (dev) {
      // Silencia o aviso benigno "PackFileCacheStrategy ... Unable to snapshot
      // resolve dependencies" que o webpack emite no Windows durante o dev.
      config.infrastructureLogging = { level: "error" };
    }
    return config;
  },
};

export default nextConfig;
