/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.externals.push({
      "utf-8-validate": "commonjs utf-8-validate",
      bufferutil: "commonjs bufferutil"
    });

    return config;
  },
  images: {
    unoptimized: true,  // Bypasses domain check completely
  },
  swcMinify: false,
  experimental: {
    serverActions: true,
  },
};

module.exports = nextConfig;
