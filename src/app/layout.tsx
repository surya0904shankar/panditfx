import React from 'react';
// @ts-ignore: allow importing global CSS without type declarations
import './globals.css';
import StyledComponentsRegistry from '../lib/registry';
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"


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

                </StyledComponentsRegistry>
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
