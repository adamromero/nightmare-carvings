import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   serverExternalPackages: ["@prisma/client", "pg"],
   images: {
      remotePatterns: [
         {
            protocol: "https",
            hostname: "st2.depositphotos.com",
         },
      ],
   },
};

export default nextConfig;
