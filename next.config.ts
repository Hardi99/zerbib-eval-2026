import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fixe la racine du projet : évite que Next remonte vers un lockfile parent
  // (un yarn.lock présent dans le dossier utilisateur).
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
