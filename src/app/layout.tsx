import React from 'react';
// @ts-ignore: allow importing global CSS without type declarations
import './globals.css';
import StyledComponentsRegistry from '../lib/registry';
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"


export const metadata = {
  title: "PanditFX",
  description: "Professional Trading Journal & Backtesting Platform",
  openGraph: {
    title: "PanditFX",
    description: "Professional Trading Journal & Backtesting Platform",
    url: "https://panditfx.vercel.app",
    siteName: "PanditFX",
    images: [
      {
        url: "https://panditfx.vercel.app/insta.png",
        width: 1200,
        height: 630,
        alt: "PanditFX",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PanditFX",
    description: "Professional Trading Journal & Backtesting Platform",
    images: ["https://panditfx.vercel.app/insta.png"],
  },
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
