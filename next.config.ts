import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // reactStrictMode: false,
  async redirects() {
    return [
      {
        source: '/',
        destination: '/landing-custom',
        permanent: false,
      },
      {
        source: '/((?!landing-custom|_next|images|fonts|favicon).*)',
        destination: '/landing-custom',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
