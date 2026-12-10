import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // O VanaCoro passou a chamar-se VanaVoice: os links e QR antigos continuam a funcionar.
  // (O id do jogo na base de dados continua a ser 'vana-coro'.)
  async redirects() {
    return [
      { source: '/jogos/vana-coro', destination: '/jogos/vana-voice', permanent: true },
      { source: '/jogos/vana-coro/:path*', destination: '/jogos/vana-voice/:path*', permanent: true },
      { source: '/admin/vana-coro', destination: '/admin/vana-voice', permanent: true },
      { source: '/admin/vana-coro/:path*', destination: '/admin/vana-voice/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
