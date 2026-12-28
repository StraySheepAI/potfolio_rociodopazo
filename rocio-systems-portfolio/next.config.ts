import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Metadata is local and cheap; include it in the initial HTML for every reader.
  htmlLimitedBots: /.*/,
  async headers() {
    return [
      ...["/cv/:file+", "/mpa-flow-preview.html", "/tarjeta-profesional.html", "/rocio-dopazo-profesional.vcf"].map(source=>({source,headers:[{key:"X-Robots-Tag",value:"noindex"}]})),
    ];
  },
};

export default nextConfig;
