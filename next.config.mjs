/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/crm", destination: "/services", permanent: true },
      { source: "/enterprise", destination: "/product", permanent: true },
      { source: "/resources", destination: "/faq", permanent: true },
      { source: "/why", destination: "/process", permanent: true },
      { source: "/values", destination: "/process", permanent: true },
      { source: "/see-it-work", destination: "/demo", permanent: true },
      { source: "/proof", destination: "/case-studies", permanent: true },
      // Meta App Review / Tech Provider: apex paths must resolve
      { source: "/privacy", destination: "/legal/privacy", permanent: true },
      { source: "/terms", destination: "/legal/terms", permanent: true },
      {
        source: "/data-deletion",
        destination: "/legal/data-deletion",
        permanent: true,
      },
      {
        source: "/cookie-policy",
        destination: "/legal/cookies",
        permanent: true,
      },
      { source: "/cookies", destination: "/legal/cookies", permanent: true },
      { source: "/refunds", destination: "/legal/refund", permanent: true },
      {
        source: "/acceptable-use",
        destination: "/legal/acceptable-use",
        permanent: true,
      },
      { source: "/dpa", destination: "/legal/dpa", permanent: true },
      { source: "/security", destination: "/legal/security", permanent: true },
      { source: "/imprint", destination: "/legal/imprint", permanent: true },
    ];
  },
};

export default nextConfig;
