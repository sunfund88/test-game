import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      // Google OAuth images
      {
        protocol: 'https',
        hostname: '**.googleusercontent.com',
        pathname: '/**',
      },
      // GitHub OAuth images
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        pathname: '/**',
      },
      // Line OAuth images
      {
        protocol: 'https',
        hostname: '**.line-scdn.net',
        pathname: '/**',
      },
      // Facebook OAuth images
      {
        protocol: 'https',
        hostname: 'graph.facebook.com',
        pathname: '/**',
      },
      // Twitter/X OAuth images
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com',
        pathname: '/**',
      },
      // LinkedIn OAuth images
      {
        protocol: 'https',
        hostname: 'media.licdn.com',
        pathname: '/**',
      },
      // Discord OAuth images
      {
        protocol: 'https',
        hostname: 'cdn.discordapp.com',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on"
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload"
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN"
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff"
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin"
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https: https://*.googleusercontent.com https://avatars.githubusercontent.com https://graph.facebook.com https://pbs.twimg.com https://media.licdn.com https://cdn.discordapp.com; font-src 'self' data:; connect-src 'self' https://*.supabase.co https://accounts.google.com https://www.facebook.com https://access.line.me;"
          }
        ]
      }
    ]
  }
}

export default nextConfig
