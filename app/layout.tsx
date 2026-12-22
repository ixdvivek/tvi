import type { Metadata, Viewport } from "next";
import "./globals.css";
import Analytics from "./analytics";

export const metadata: Metadata = {
  title: "The Vivek Interface",
  description:
    "Vivek V designs interfaces that feel simple, even when they're not. Designer and front-end builder in Riyadh.",
  metadataBase: new URL("https://thevivekinterface.com"),
  openGraph: {
    title: "The Vivek Interface",
    description: "I design interfaces that feel simple, even when they're not.",
    url: "https://thevivekinterface.com",
    siteName: "The Vivek Interface",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F44B44",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400&family=Google+Sans+Code:wght@400;600&display=swap"
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
