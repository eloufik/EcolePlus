import withPWA from 'next-pwa';

const isDev = process.env.NODE_ENV !== 'production';

const config = {
  reactStrictMode: true,
  experimental: { appDir: true },
  images: { domains: [] },
  env: {
    NEXT_PUBLIC_APP_NAME: "École+ Québec",
    NEXT_PUBLIC_PRIMARY_0: "#C1121F",
    NEXT_PUBLIC_PRIMARY_1: "#111111",
    NEXT_PUBLIC_PRIMARY_2: "#FFFFFF",
    NEXT_PUBLIC_ACCENT_0: "#FFD166",
    NEXT_PUBLIC_ACCENT_1: "#06D6A0",
    NEXT_PUBLIC_LOGO_URL: "/logo.svg",
    NEXT_PUBLIC_TRANSVERSAUX: "univers_social,science_techno,citoyennete",
  },
};

export default withPWA({
  dest: 'public',
  disable: isDev,
  register: true,
  skipWaiting: true,
  buildExclusions: [/middleware-manifest\.json$/],
})(config);