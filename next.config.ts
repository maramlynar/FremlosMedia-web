import type { NextConfig } from "next";

// The old domain still points at this project. Send it permanently to the
// new one so Google indexes a single site instead of two copies.
const OLD_HOSTS = ["fremlosmedia.cz", "www.fremlosmedia.cz"];

const nextConfig: NextConfig = {
  images: {
    // YouTube thumbnails go through our server; see CategoryVideoCard.
    remotePatterns: [{ protocol: "https", hostname: "img.youtube.com", pathname: "/vi/**" }],
  },
  async redirects() {
    return [
      ...OLD_HOSTS.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://www.kukinmedia.cz/:path*",
        permanent: true,
      })),
      // The studio page was split into /podcast and /pronajem-studia. Old
      // links and ads keep working and land on the podcast offer.
      { source: "/studio", destination: "/podcast", permanent: true },
      { source: "/showreel/:category", destination: "/portfolio#:category", permanent: true },
    ];
  },
};

export default nextConfig;
