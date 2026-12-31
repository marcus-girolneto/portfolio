import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";
import "../globals.css";
import { notFound } from "next/navigation";
import { getLanguage } from "@/lib/dictionaries";
import {
  isLocale,
  locales,
  languageAlternates,
  ogLocales,
  translate,
} from "@/lib/i18n";
import { LanguageProvider } from "@/components/language-provider";
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});
const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Marcus Vinicius Girolneto Sousa — Senior Software Engineer",
    template: "%s — Marcus Girolneto",
  },
  description:
    "Marcus Vinicius Girolneto Sousa. Senior software engineer with 9+ years building software for clinics, restaurants, banks, blockchains and AI.",
  keywords: [
    "Marcus Girolneto",
    "Marcus Vinicius Girolneto Sousa",
    "Senior Software Engineer",
    "Lead Software Engineer",
    "Distributed Systems Engineer",
    "AI Infrastructure Engineer",
    "Backend Engineer",
    "Scala Engineer",
  ],
  authors: [{ name: site.fullName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Marcus Vinicius Girolneto Sousa — Senior Software Engineer",
    description:
      "Nine years building software for clinics, restaurants, banks, blockchains and AI.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcus Girolneto — Software Engineer",
    images: ["/opengraph-image"],
  },
};
export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
};
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const language = await getLanguage(locale);
  return {
    ...baseMetadata,
    title: {
      default: `${site.fullName} — ${translate(language, site.title)}`,
      template: `%s — ${site.name}`,
    },
    description: translate(language, String(baseMetadata.description)),
    alternates: { canonical: `/${locale}`, languages: languageAlternates() },
    openGraph: {
      ...baseMetadata.openGraph,
      locale: ogLocales[locale],
      title: `${site.fullName} — ${translate(language, site.title)}`,
      description: translate(language, String(baseMetadata.description)),
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => ogLocales[l]),
    },
  };
}
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const language = await getLanguage(locale);
  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <body>
        <LanguageProvider language={language}>
          <a href="#main" className="skip-link">
            {translate(language, "Skip to content")}
          </a>
          <Navigation />
          {children}
          <Footer language={language} />
        </LanguageProvider>
      </body>
    </html>
  );
}
