/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "standalone",
  // sharp adalah modul native (pengompres gambar di route handler);
  // ini mencegah Next.js mencoba men-bundle biner native-nya.
  serverExternalPackages: ["sharp"],
};

export default nextConfig;