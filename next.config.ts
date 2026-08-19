import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const ROOT = import.meta.dirname;
const isVercel = Boolean(process.env.VERCEL || process.env.NEXT_PUBLIC_VERCEL_ENV);

const nextConfig: NextConfig = {
	// Only use standalone for local Docker/Node builds; on Vercel use native serverless output
	...(isVercel ? {} : { output: "standalone" }),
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
