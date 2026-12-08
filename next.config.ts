import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // The café and home repair demos were replaced; keep their old links working.
  redirects: async () =>
    [
      ["saltmarsh-coffee", "calder-vaughn-reid"],
      ["marlow-home-repairs", "bluestone-build"],
    ].flatMap(([from, to]) =>
      ["/demos", "/projects"].map((root) => ({ source: `${root}/${from}`, destination: `${root}/${to}`, permanent: true })),
    ),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
