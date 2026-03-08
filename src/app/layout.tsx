import React from 'react';
import './globals.css';
import StyledComponentsRegistry from '../lib/registry';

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
            </body>
        </html>
    );
}
