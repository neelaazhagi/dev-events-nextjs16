import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";

const schibstedGrotesk = Schibsted_Grotesk({
    subsets: ["latin"],
    variable: "--font-schibsted",
});

const martianMono = Martian_Mono({
    subsets: ["latin"],
    variable: "--font-martian",
});

export const metadata: Metadata = {
    title: "DevEvent",
    description: "The Hub for every Dev Event you Mustn't Miss",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body
            className={`${schibstedGrotesk.variable} ${martianMono.variable} antialiased`}
        >
        <Navbar/>
        {/*import LightRays from './LightRays';*/}

        {/*<div style={{ width: '100%', height: '600px', position: 'relative' }}>*/}
        <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
        <LightRays
                raysOrigin="top-center-offset"
                raysColor="#00ffff"
                raysSpeed={0.5}
                lightSpread={0.9}
                rayLength={1.4}
                followMouse={true}
                mouseInfluence={0.02}
                noiseAmount={0.0}
                distortion={0.01}
                // className="custom-rays"
            />
        </div>
        <main>
            {children}
        </main>

        </body>
        </html>
    );
}
