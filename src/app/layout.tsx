import type { Metadata } from "next";
import { Abhaya_Libre, Anek_Latin } from "next/font/google";
import { ChatWidgetSlot } from "@/components/layout/ChatWidgetSlot";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import "./globals.css";

const MAIN_CONTENT_ID = "main-content";

const anekLatin = Anek_Latin({
  variable: "--font-anek-latin",
  subsets: ["latin"],
});

const abhayaLibre = Abhaya_Libre({
  variable: "--font-abhaya-libre",
  subsets: ["latin"],
  weight: "700",
});

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.description,
    locale: site.locale,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        anekLatin.variable,
        abhayaLibre.variable,
        "antialiased motion-safe:scroll-smooth",
      )}
    >
      <body className="flex min-h-dvh flex-col bg-background text-text">
        <SkipLink
          targetId={MAIN_CONTENT_ID}
          label={site.labels.skipToContent}
        />
        <Header />
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className="grow outline-none">
          {children}
        </main>
        <Footer />
        <ChatWidgetSlot>{/* Add the chat widget here. */}</ChatWidgetSlot>
      </body>
    </html>
  );
}
