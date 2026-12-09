import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // AVIF pesa ~30% menos que WebP: las fotos cargan más rápido en celular.
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
