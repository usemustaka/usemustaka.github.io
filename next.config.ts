import type { NextConfig } from 'next';

// GitHub Pages only serves files, so the site is rendered at build time and exported to out/.
// ponytail: no basePath; the Pages site runs on its own domain (mustaka.id). Add basePath if it moves to /<repo>/.
const config: NextConfig = {
  output: 'export',
  // every page as <route>/index.html: Pages then never meets a folder and a .html file with the same name
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
