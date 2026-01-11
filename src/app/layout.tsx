import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Doto, Poppins } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ReducedMotionProvider } from "@/lib/motion/ReducedMotionContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import { LoaderProvider } from "@/context/LoaderContext";
import { CustomCursor } from "@/components/motion/Cursor";
import { RollbarProvider } from "@/components/analytics/RollbarProvider";

// Space Grotesk - Primary font for body and headings
const spaceGrotesk = Space_Grotesk({
  variable: "--font-primary",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

// Doto - Accent font for orange/accent colored text
const doto = Doto({
  variable: "--font-accent",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// Poppins - Code/Mono font (overrides accent rules in code contexts)
const poppins = Poppins({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // Prevent pinch-zoom for app-like feel
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://admin.shreesh-sree.dev"),
  title: {
    default: "Admin | Shreesh",
    template: "%s | Admin | Shreesh",
  },
  description: "Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to Google Fonts for faster font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* DNS prefetch for faster API connections */}
        <link rel="dns-prefetch" href="{process.env.NEXT_PUBLIC_SUPABASE_URL}" />
        <link rel="preconnect" href="{process.env.NEXT_PUBLIC_SUPABASE_URL}" crossOrigin="anonymous" />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${doto.variable} ${poppins.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <ReducedMotionProvider>
            <LoaderProvider>
              <RollbarProvider />
              <CustomCursor />
              <Suspense fallback={null}>
                <main id="main-content">
                  {children}
                </main>
              </Suspense>
            </LoaderProvider>
          </ReducedMotionProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}


