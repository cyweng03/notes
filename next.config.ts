import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // enables static export for GitHub Pages

  basePath: "/notes", // replace with your repo name
  assetPrefix: "/notes/",
};

export default nextConfig;
