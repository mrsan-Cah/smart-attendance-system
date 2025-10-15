/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,           // Enable React strict mode
  swcMinify: true,                  // Use SWC compiler for faster builds
  compiler: {
    styledComponents: true,         // Optional if using styled-components
  },
  typescript: {
    ignoreBuildErrors: false,       // Do not ignore TS errors
  },
  images: {
    domains: ["res.cloudinary.com", "avatars.dicebear.com"], // Allow external image sources
  },
  env: {
    MONGODB_URI: process.env.MONGODB_URI, // MongoDB connection string
    JWT_SECRET: process.env.JWT_SECRET,   // JWT secret if using token auth
  },
};

module.exports = nextConfig;
