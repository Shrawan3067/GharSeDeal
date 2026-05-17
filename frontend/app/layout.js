import "../styles/globals.css";
import { Poppins, Inter } from "next/font/google";

export const metadata = {
  metadataBase: new URL("https://gharsedeal.com"),
  title: {
    default: "GharSeDeal – India's #1 Service & Local Marketplace",
    template: "%s | GharSeDeal",
  },
  description:
    "Find services, jobs, real estate, and buy/sell items near you in India. Trusted by thousands across Delhi, Mumbai, and beyond.",
  keywords: [
    "India marketplace",
    "services India",
    "buy sell India",
    "jobs India",
    "real estate India",
    "gharsedeal India",
    "GharSeDeal",
  ],
  openGraph: {
    title: "GharSeDeal – India's #1 Service & Local Marketplace",
    description:
      "Find services, jobs, real estate, and buy/sell items near you in India.",
    url: "https://gharsedeal.com",
    siteName: "GharSeDeal",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/gharsedeal_logo.png",
        width: 1200,
        height: 630,
        alt: "GharSeDeal — India Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GharSeDeal – India's #1 Service & Local Marketplace",
    description:
      "Find services, jobs, real estate, and buy/sell items near you in India.",
    images: ["/images/gharsedeal_logo.png"],
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#004896",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

import { AuthProvider } from "../context/AuthContext";
import { ListingProvider } from "../context/ListingContext";
import { SavedListingsProvider } from "../context/SavedListingsContext";
import { ToastProvider } from "../components/ui/Toast";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import AdSidebar from "../components/AdSidebar";
import LayoutShell from "../components/LayoutShell";
import JsonLd, {
  organizationSchema,
  websiteSchema,
} from "../components/seo/JsonLd";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
      </head>
      <body className={`bg-background ${poppins.variable} ${inter.variable}`}>
        <AuthProvider>
          <ListingProvider>
            <SavedListingsProvider>
              <ToastProvider>
                <Navbar />
                <main>
                  {/* Main content with ads */}
                  <div className="max-w-7xl xl:max-w-[1400px] 2xl:max-w-[1690px] mx-auto px-2 pt-2 sm:pt-2 md:pt-3 flex gap-2 sm:gap-2 md:gap-3 relative">
                    {/* Left Ad Sidebar - Only show on very wide screens */}
                    <div
                      className="hidden 2xl:block sticky h-fit opacity-1"
                      style={{ top: "var(--navbar-h-full)" }}
                    >
                      <AdSidebar position="left" />
                    </div>

                    {/* Main content area — LayoutShell keeps the Sidebar persistent */}
                    <div className="flex-1 min-w-0">
                      <LayoutShell>{children}</LayoutShell>
                    </div>

                    {/* Right Ad Sidebar - Only show on very wide screens */}
                    <div
                      className="hidden 2xl:block sticky h-fit opacity-1"
                      style={{ top: "var(--navbar-h-full)" }}
                    >
                      <AdSidebar position="right" />
                    </div>
                  </div>
                </main>
                <BottomNav />
              </ToastProvider>
            </SavedListingsProvider>
          </ListingProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
