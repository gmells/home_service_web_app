/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    // Hygraph assets and Google profile pictures (Descope social login).
    remotePatterns: [
      { protocol: "https", hostname: "eu-west-2.graphassets.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
