import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Noto_Sans_SC, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { GAMES } from "@/data/games";
import { getDictionary } from "@/data/i18n";
import { isValidLocale, LOCALES, SITE_CONFIG } from "@/data/site";
import { PlayCursor } from "@/components/interactive/PlayCursor";
import { SoundEngineProvider } from "@/components/interactive/SoundEngineProvider";
import { VaultModalProvider } from "@/components/interactive/VaultModalProvider";
import { ArcadeFooter } from "@/components/layout/ArcadeFooter";
import { Navbar } from "@/components/layout/Navbar";
import { AdventCalendarOverlay } from "@/components/vault/AdventCalendarOverlay";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const notoSansSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-sc",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <html
      lang={locale === "zh" ? "zh-CN" : "en"}
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansSc.variable} dark`}
    >
      <body className="flex min-h-dvh flex-col bg-void font-sans text-ink selection:bg-amber-coin selection:text-void">
        <SoundEngineProvider>
          <VaultModalProvider>
            <Navbar locale={locale} dict={dict} />
            <main className="flex flex-1 flex-col">{children}</main>
            <ArcadeFooter locale={locale} dict={dict} />
            <AdventCalendarOverlay locale={locale} dict={dict} games={GAMES} />
            <PlayCursor label={dict.cursor.play} />
          </VaultModalProvider>
        </SoundEngineProvider>
      </body>
    </html>
  );
}
