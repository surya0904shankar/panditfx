import React from 'react';
import './globals.css';
import StyledComponentsRegistry from '../lib/registry';
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import AffiliatePopup from '../components/AffiliatePopup';

export const metadata = {
    title: 'Trading Journal',
    description: 'Track and analyze your daily trades.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="antialiased min-h-screen">
                <StyledComponentsRegistry>
                    {children}
                    <AffiliatePopup />
                </StyledComponentsRegistry>
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
