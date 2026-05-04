import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Win Back Customers Who Viewed But Didn't Buy",
  description: "Tracks product page views without purchases, sends personalized email sequences with dynamic pricing. For Shopify store owners."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1570c552-2c16-4090-a185-740dde929fa9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
