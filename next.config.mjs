/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      new URL("https://i.pinimg.com/736x/**"),
      new URL("https://i.pinimg.com/1200x/**"),
    ],
  },
};

export default nextConfig;
