import { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Enxero Platform",
  description: "Comprehensive property management and workspace platform for modern businesses",
  keywords: ["property management", "workspace", "business platform", "enxero"],
  authors: [{ name: "Enxero Systems" }],
  creator: "Enxero Systems",
  publisher: "Enxero Systems",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://enxero.com",
    title: "Enxero Platform",
    description: "Comprehensive property management and workspace platform for modern businesses",
    siteName: "Enxero Platform",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enxero Platform",
    description: "Comprehensive property management and workspace platform for modern businesses",
    creator: "@enxero",
  },
  icons: {
    icon: "/images/icon-light.png",
    apple: "/images/icon-light.png",
    shortcut: "/images/icon-light.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Enxero Systems",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Enxero Systems",
    "format-detection": "telephone=no",
    "mobile-web-app-capable": "yes",
    "theme-color": "#000000",
    "msapplication-TileColor": "#000000",
    "msapplication-config": "/browserconfig.xml",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#000000",
}; 