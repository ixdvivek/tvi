import Script from "next/script";

// Umami Cloud analytics: visitors, countries/regions, visit duration.
// Cookieless. Loads only when NEXT_PUBLIC_UMAMI_WEBSITE_ID is set in Vercel,
// so local builds and preview links without it send nothing.
export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (!id) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={id}
      data-domains="thevivekinterface.com,www.thevivekinterface.com"
      strategy="afterInteractive"
    />
  );
}
