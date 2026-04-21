import type { Metadata } from "next";
import { Quantico } from "next/font/google";
import type React from "react";
import "./globals.css";

// Google fonts
const quantico = Quantico({
    weight: ["400", "700"],
    variable: "--font-quantico",
    subsets: ["latin"],
});

// Metadata
export const metadata: Metadata = {
    title: "mp-6 | CS601",
    description: "OAuth app",
};

// RootLayout
export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <html lang="en" className={`${quantico.variable}`}>
            <body>
            <main>
                {children}
            </main>
            </body>
            </html>
        </>
    );
}