import Script from "next/script";

// Umami Cloud analytics: visitors, countries/regions, visit duration.
// Cookieless. The website ID is public (it appears in page source anyway);
// NEXT_PUBLIC_UMAMI_WEBSITE_ID can override it. data-domains keeps preview
// links and local builds from counting.
export default function Analytics() {
  const id =
    process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "a8fc30be-8962-44a0-8a6c-fc07f3943ee8";
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={id}
      data-domains="thevivekinterface.com,www.thevivekinterface.com"
      strategy="afterInteractive"
    />
  );
}
