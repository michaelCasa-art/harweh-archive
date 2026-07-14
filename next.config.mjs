/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three'],
  // Fonts are linked client-side in layout.tsx; skip build-time inlining
  // so the project builds in any environment (incl. offline CI).
  optimizeFonts: false,
};
export default nextConfig;
