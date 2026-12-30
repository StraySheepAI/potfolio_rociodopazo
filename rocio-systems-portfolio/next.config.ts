import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Metadata is local and cheap; include it in the initial HTML for every reader.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      {source:"/cv/CV-Rocio-C-Dopazo.pdf",destination:"/cv/es/CV_Rocio_Dopazo.pdf",permanent:true},
      {source:"/cv/CV-Rocio-Dopazo-Publico-ES.pdf",destination:"/cv/es/CV_Rocio_Dopazo.pdf",permanent:true},
      {source:"/cv/CV-Rocio-Dopazo-Public-EN.pdf",destination:"/cv/en/CV_Rocio_Dopazo.pdf",permanent:true},
    ];
  },
  async headers() {
    return [
      ...["/cv/es/CV_Rocio_Dopazo.pdf","/cv/en/CV_Rocio_Dopazo.pdf"].map(source=>({source,headers:[{key:"Content-Disposition",value:`attachment; filename="CV_Rocio_Dopazo.pdf"`}]})),
      ...["/cv/:file+", "/mpa-flow-preview.html", "/tarjeta-profesional.html", "/rocio-dopazo-profesional.vcf"].map(source=>({source,headers:[{key:"X-Robots-Tag",value:"noindex"}]})),
    ];
  },
};

export default nextConfig;
