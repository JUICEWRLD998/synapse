import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import PendoInitializer from "@/components/PendoInitializer";
import "./globals.css";
import "@progress/kendo-theme-default/dist/default-main-dark.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Synapse — AI Conference Intelligence Platform",
  description:
    "Discover hidden connections between conference talks with AI-powered semantic analysis. Build personalized schedules, explore knowledge graphs, and generate intelligent briefings.",
  keywords: ["conference", "AI", "knowledge graph", "GitNation", "hackathon", "KendoReact"],
  openGraph: {
    title: "Synapse — AI Conference Intelligence",
    description:
      "The hidden connections between conference talks, found. Powered by Gemini AI & Neon PostgreSQL.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <Script id="pendo-install" strategy="beforeInteractive" dangerouslySetInnerHTML={{
          __html: `(function(apiKey){
    (function(p,e,n,d,o){var v,w,x,y,z;o=p[d]=p[d]||{};o._q=o._q||[];
    v=['initialize','identify','updateOptions','pageLoad','track','trackAgent'];for(w=0,x=v.length;w<x;++w)(function(m){
    o[m]=o[m]||function(){o._q[m===v[0]?'unshift':'push']([m].concat([].slice.call(arguments,0)));};})(v[w]);
    y=e.createElement(n);y.async=!0;y.src='https://cdn.pendo.io/agent/static/'+apiKey+'/pendo.js';
    z=e.getElementsByTagName(n)[0];z.parentNode.insertBefore(y,z);})(window,document,'script','pendo');
})('f8e70327-a3d2-478a-bb83-6c70fee4efc6');`
        }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#0a0a14] text-white" suppressHydrationWarning>
        <PendoInitializer />
        {/* Subtle background dot pattern */}
        <div className="fixed inset-0 bg-dot-pattern pointer-events-none opacity-50 z-0" />
        {/* Content layer */}
        <div className="relative z-10 flex flex-col min-h-full">
          {children}
        </div>
      </body>
    </html>
  );
}
