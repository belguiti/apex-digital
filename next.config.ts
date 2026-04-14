import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow React Three Fiber / Drei packages to be transpiled properly
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],

  // Experimental: enables CSS optimizations
  experimental: {
    optimizeCss: true,
  },

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
