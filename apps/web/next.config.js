/** @type {import('next').NextConfig} */
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The monorepo installs two React majors: React 19 at the repo root
// (apps/docs, packages/ui) and React 18.2.0 nested under apps/web.
// Mixed copies crash prerendering (styled-jsx useContext is null), so
// force the web build to resolve one copy: the nested React 18.2.0.
const webReact = path.join(__dirname, 'node_modules', 'react');
const webReactDom = path.join(__dirname, 'node_modules', 'react-dom');

const nextConfig = {
  webpack: (config) => {
    if (fs.existsSync(webReact) && fs.existsSync(webReactDom)) {
      config.resolve.alias = {
        ...config.resolve.alias,
        react: webReact,
        'react-dom': webReactDom,
      };
    }
    return config;
  },
};

export default nextConfig;
