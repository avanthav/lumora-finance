import type { Metadata, Viewport } from "next";
import { Abhaya_Libre, Anek_Latin, Noto_Sans_Sinhala } from "next/font/google";
import { ChatProvider } from "@/components/chat/ChatProvider";
import { ChatWidget } from "@/components/chat/ChatWidget";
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

// Only downloaded when Sinhala text appears, which is in the chat.
const notoSansSinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sans-sinhala",
  subsets: ["sinhala"],
  preload: false,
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

export const viewport: Viewport = {
  // Shrinks the chat sheet when the on-screen keyboard opens.
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        anekLatin.variable,
        notoSansSinhala.variable,
        abhayaLibre.variable,
        "antialiased has-[dialog:modal]:overflow-hidden motion-safe:scroll-smooth",
      )}
    >
      <body className="flex min-h-dvh flex-col bg-background text-text">
        <SkipLink
          targetId={MAIN_CONTENT_ID}
          label={site.labels.skipToContent}
        />
        <ChatProvider>
          <Header />
          <main
            id={MAIN_CONTENT_ID}
            tabIndex={-1}
            className="grow outline-none"
          >
            {children}
          </main>
          <Footer />
          <ChatWidgetSlot>
            <ChatWidget />
          </ChatWidgetSlot>
        </ChatProvider>
      </body>
    </html>
  );
}
