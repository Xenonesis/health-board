import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  turbopack: {
    root: "/home/xeno/Desktop/workspace-790380f2-b2f4-41e5-a2d8-11c5c7b29d44",
  },
};

export default withNextIntl(nextConfig);
