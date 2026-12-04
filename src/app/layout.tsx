

import "./globals.css";

import { Toaster } from 'sonner';

import type { Metadata } from "next";

import localFont from "next/font/local";
import Providers from "@/components/providers/Providers";



const courgette = localFont({
  src: "./fonts/Courgette-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-courgette",
  display: "swap",
});


const montserrat = localFont({
  src: "./fonts/Montserrat-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-montserrat",
  display: "swap",
});


export const metadata: Metadata = {
  // metadataBase: process.env.NEXT_PUBLIC_SITE_URL
  //   ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  //   : undefined,
  title: {
    default: "WedPlan | Wedding Planning Platform",
    template: "%s | WedPlan",
  },
  description:
    "Discover wedding services, connect with vendors, and plan your perfect wedding with WedPlan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${courgette.variable} ${montserrat.variable} h-full antialiased` }

      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">

        <Providers>
          
            {children}
          
             <Toaster
              position="top-right"
              richColors
              closeButton
              duration={3000}
              theme="system"
            />

        </Providers>

        
        
        </body>
    </html>
  );
}
