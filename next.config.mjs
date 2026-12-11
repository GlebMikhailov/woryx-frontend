/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/i,
      // No `issuer` condition: webpack 5 silently skipped the rule with one
      // (`/\.[jt]sx?$/`), leaving .svg without any loader.
      use: [
        {
          loader: "@svgr/webpack",
          options: {
            // Path data stays byte-identical to src/shared/ui/icons.
            svgo: false,
            dimensions: false,
            replaceAttrValues: { white: "currentColor" },
          },
        },
      ],
    });
    return config;
  },
};

export default nextConfig;
