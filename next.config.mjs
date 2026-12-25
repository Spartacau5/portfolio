/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      { source: '/work', destination: '/', permanent: true },
      { source: '/projects', destination: '/', permanent: true },
      { source: '/projects/zoominfo', destination: '/work/zoominfo', permanent: true },
      { source: '/projects/jnj', destination: '/work/jnj', permanent: true },
      { source: '/projects/hypex', destination: '/work/hypex', permanent: true },
      { source: '/projects/afiye', destination: '/', permanent: true },
      { source: '/projects/zoominfo/:path*', destination: '/work/zoominfo/:path*', permanent: true },
      { source: '/contact', destination: 'https://www.linkedin.com/in/arpitahluwalia/', permanent: false },
      { source: '/offprint', destination: 'https://chromewebstore.google.com/detail/offprint/noolmimnjfhhnkibgledocngcgbkmojl', permanent: false },
      // Tashvi hidden for now (see SHOW_TASHVI in src/app/lib/flags.ts); restore with the flag.
      // { source: '/tashvi', destination: 'https://tashvi.ai/', permanent: false },
      { source: '/work/zoominfo-archive', destination: '/work/zoominfo', permanent: true },
      // Old case studies, taken off the public site. The code stays in src/app/work.
      { source: '/work/abx/:path*', destination: '/work/zoominfo', permanent: true },
      { source: '/work/fleet-management/:path*', destination: '/work/arrive', permanent: true },
      // Older Arrive subpages, hidden for now. `+` leaves /work/arrive itself alone.
      { source: '/work/arrive/:path+', destination: '/work/arrive', permanent: false },
      // Old recruiter decks: gone from the live site, still open in local dev.
      // /present/rove is shared by link and noindexed, so it stays.
      ...(process.env.NODE_ENV === 'development'
        ? []
        : [
            { source: '/present', destination: '/', permanent: false },
            { source: '/present/overview', destination: '/', permanent: false },
            { source: '/present/v1', destination: '/', permanent: false },
          ]),
    ];
  },
};

export default nextConfig;
