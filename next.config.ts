import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    reactStrictMode: true,
    compiler: {
        styledComponents: true,
    },
    // Redirect short paths to external social/profile pages
    redirects: async () => {
        return [
            {
                source: '/twitter',
                destination: 'https://x.com/fx_pandit7',
                permanent: false,
            },
            {
                source: '/telegram',
                destination: 'https://t.me/panditfx7',
                permanent: false,
            },
            {
                source: '/youtube',
                destination: 'https://www.youtube.com/@panditfx77',
                permanent: false,
            },
            {
                source: '/XM',
                destination: 'https://affs.click/j5NfM',
                permanent: false,
            },
            {
                source: '/instagram',
                destination: 'https://www.instagram.com/fx_pandit7',
                permanent: false,
            },
            {
                source: '/the5ers',
                destination: 'https://www.the5ers.com/?afmc=1bft',
                permanent: false,
            },
            {
                source: '/quotex',
                destination: 'https://broker-qx.pro/sign-up/?lid=526474',
                permanent: false,
            },
            {
                source: '/thefundingpips',
                destination: 'https://app.fundingpips.com/register?ref=05C7A03E',
                permanent: false,
            },

        ];
    },
};

export default nextConfig;
