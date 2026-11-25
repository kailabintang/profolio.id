/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // skrip halaman dijalankan sekali saja
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION: process.env.MIDTRANS_IS_PRODUCTION || "false",
  },
};

module.exports = nextConfig;
