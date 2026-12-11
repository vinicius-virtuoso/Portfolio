/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "sa-east-1.graphassets.com", pathname: "/**" }],
  },
  async redirects() {
    return [
      { source: "/hero", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/skills", destination: "/", permanent: true },
      { source: "/cv/Curriculo%20Vinicius%20Virtuoso%20Front.pdf", destination: "/cv/curriculo-vinicius-virtuoso.pdf", permanent: true },
    ];
  },
};

module.exports = nextConfig;
