const isGithubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGithubPages ? '/myportfolio' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: isGithubPages ? 'export' : undefined,
  trailingSlash: isGithubPages,
  basePath,
  assetPrefix: isGithubPages ? '/myportfolio/' : undefined,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
