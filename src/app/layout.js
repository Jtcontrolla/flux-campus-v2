import "./globals.css";
import localFont from "next/font/local";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import AmbientBackground from "@/components/ui/AmbientBackground";
import CursorFollower from "@/components/motion/CursorFollower";
import GsapBoot from "@/components/motion/GsapBoot";
import { themeScript } from "@/components/theme/themeScript";
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/site";

// Self-hosted variable fonts (SIL OFL, Latin subset). Avoids fetching
// Google Fonts at build time, which intermittently failed the build.
const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--ff-inter",
  weight: "100 900",
  display: "swap"
});
const interTight = localFont({
  src: "./fonts/inter-tight.woff2",
  variable: "--ff-display",
  weight: "100 900",
  display: "swap"
});
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--ff-mono",
  weight: "100 800",
  display: "swap",
  preload: false
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Flux Campus — Learn Tech Skills with Real Projects",
    template: "%s | Flux Campus"
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Flux Campus",
    "online tech academy",
    "live cohort",
    "UI/UX design course",
    "frontend development course",
    "AI course",
    "cybersecurity course",
    "data analysis course",
    "Nigeria tech training"
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Flux Campus — Learn Tech Skills with Real Projects",
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Flux Campus — Learn Tech Skills with Real Projects",
    description: SITE_DESCRIPTION
  },
  robots: { index: true, follow: true }
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" }
  ]
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/fc-mark-white-on-purple.png`,
  description: SITE_DESCRIPTION,
  email: CONTACT_EMAIL,
  parentOrganization: { "@type": "Organization", name: "Flux Creative Technologies" },
  sameAs: SOCIAL_LINKS.filter((l) => l.id !== "whatsapp").map((l) => l.href)
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <AmbientBackground />
        <GsapBoot />
        <CursorFollower />
        <Navbar />
        <div id="main" className="relative">
          {children}
        </div>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
