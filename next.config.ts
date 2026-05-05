import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // cmu-pronouncing-dictionary is a large CJS package — keep it server-side only
  serverExternalPackages: ['cmu-pronouncing-dictionary'],
};

export default nextConfig;
