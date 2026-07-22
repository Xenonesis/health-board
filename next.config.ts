import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const ROOT = import.meta.dirname

const nextConfig: NextConfig = {
	output: "standalone",
	reactStrictMode: true,
	typescript: {
		ignoreBuildErrors: true,
	},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "**",
			},
		],
	},
	serverExternalPackages: [
		"better-sqlite3",
		"@prisma/adapter-better-sqlite3",
		"@prisma/client",
	],
	turbopack: {
		root: ROOT,
	},
};

export default withNextIntl(nextConfig);
