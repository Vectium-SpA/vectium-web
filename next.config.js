/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(self), payment=(self)',
  },
];

// Direcciones del sitio anterior (hasta 2026-12). Temporales: pasan a `permanent: true` cuando el
// sitio nuevo lleve un tiempo estable. La consulta (?asunto=…) se conserva sola.
const ANTERIORES = [
  ['/proyectos', '/clientes'],
  ['/contacto', '/cotizar'],
  ['/contacto/gracias', '/cotizar'],
  ['/sobre-nosotros', '/#nosotros'],
  ['/en/projects', '/en/clients'],
  ['/en/contact', '/en/quote'],
  ['/en/contact/thanks', '/en/quote'],
  ['/en/about', '/en#nosotros'],
];

const nextConfig = {
  async redirects() {
    return ANTERIORES.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
