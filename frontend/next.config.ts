//import type { NextConfig } from "next";

//const nextConfig: NextConfig = {
//    experimental:{
//        serverActions: {
//            bodySizeLimit: '5mb',
//        },
//    },
//}

//export default nextConfig;
module.exports = {
  async headers() {
    return [
      {
        source: "/login",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
      {
        source: "/register",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};