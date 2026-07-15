import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  serverExternalPackages: ['nodemailer'],
  allowedDevOrigins: [
    'preview-chat-5582520f-7ccd-4be9-be11-0ed5a6a8019c.space-z.ai',
    '*.space-z.ai',
  ],
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
};

export default nextConfig;