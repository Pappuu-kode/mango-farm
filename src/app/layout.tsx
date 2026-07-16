import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default:
      "MangoFarm — Premium Organic Mangoes from Chittagong, Bangladesh",
    template: "%s | MangoFarm",
  },
  description:
    "Experience the finest 100% organic mangoes from our family farm in Chittagong. Hand-picked, naturally ripened, chemical-free. Delivered fresh across Bangladesh. Order Rupali, Himsagar, Langra, and more.",
  keywords: [
    "organic mangoes Bangladesh",
    "Chittagong mango farm",
    "premium mangoes online",
    "buy mangoes online Bangladesh",
    "Rupali mango",
    "Himsagar mango",
    "Langra mango",
    "Amrapali mango",
    "organic fruit delivery",
    "farm fresh mangoes",
    "chemical free mangoes",
    "naturally ripened mangoes",
    "mango gift box",
    "bulk mango order",
    "Wholesale mangoes Bangladesh",
  ],
  authors: [{ name: "MangoFarm" }],
  creator: "MangoFarm",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mangofarm.bd",
    siteName: "MangoFarm",
    title: "MangoFarm — Premium Organic Mangoes from Chittagong, Bangladesh",
    description:
      "Experience the finest 100% organic mangoes from our family farm in Chittagong. Hand-picked, naturally ripened, chemical-free.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MangoFarm — Premium Organic Mangoes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MangoFarm — Premium Organic Mangoes from Chittagong, Bangladesh",
    description:
      "Experience the finest 100% organic mangoes from our family farm in Chittagong. Hand-picked, naturally ripened, chemical-free.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "MangoFarm",
    description:
      "Premium organic mangoes from our family farm in Chittagong, Bangladesh.",
    url: "https://mangofarm.bd",
    telephone: "+8801700000000",
    email: "hello@mangofarm.bd",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chittagong",
      addressRegion: "Chittagong",
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.3569,
      longitude: 91.7832,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "16:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "14:00",
      },
    ],
    priceRange: "৳200-380/kg",
    image: "/og-image.jpg",
    sameAs: [
      "https://facebook.com/mangofarm",
      "https://instagram.com/mangofarm",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "150",
      bestRating: "5",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Organic Mangoes",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Rupali Mango",
            description: "Premium organic Rupali mangoes, 1KG",
          },
          price: "350",
          priceCurrency: "BDT",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Family Pack",
            description: "5KG mixed premium organic mangoes",
          },
          price: "1500",
          priceCurrency: "BDT",
        },
      ],
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are your mangoes truly 100% organic?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely. Our mangoes are grown on our family-owned farm in Chittagong using traditional organic farming methods. We use zero synthetic pesticides, herbicides, or fertilizers.",
        },
      },
      {
        "@type": "Question",
        name: "How do you ensure the mangoes arrive fresh?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We harvest mangoes fresh every morning and pack them within hours. Each mango is carefully hand-picked, cushioned in eco-friendly packaging, and shipped via temperature-controlled logistics.",
        },
      },
      {
        "@type": "Question",
        name: "Do you deliver across Bangladesh?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! We deliver nationwide across Bangladesh. Orders within Chittagong arrive same-day or next-day. Dhaka and major cities receive deliveries within 24-48 hours.",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd),
          }}
        />
      </head>
      <body className="min-h-screen font-sans bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
