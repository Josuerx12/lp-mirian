import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/files/PROPOSTAS_MIRIAN_PORTO.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="PROPOSTAS_MIRIAN_PORTO.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
