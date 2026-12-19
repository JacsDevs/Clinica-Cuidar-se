import type { NextConfig } from "next";

// O site não carrega nada de terceiros: fontes, imagens e medição de audiência
// (Vercel Web Analytics) vêm do próprio domínio. "unsafe-inline" é exigido pelos
// scripts que o Next.js embute nas páginas estáticas.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Em desenvolvimento o Next.js precisa de eval e websocket: a CSP só vale no build.
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Content-Security-Policy", value: csp }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 1500 atende as fotos de largura total no celular sem baixar a de 1920.
    deviceSizes: [640, 750, 828, 1080, 1200, 1500, 1920, 2048],
  },
  turbopack: { root: __dirname },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
