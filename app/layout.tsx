import type { Metadata } from "next";
import { Cairo, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar/Navbar";
import AppSidebar from "@/components/ui/Sidebar/AppSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { LanguageProvider } from "@/lib/i18n/context";
import { getServerI18n } from "@/lib/i18n/server";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getServerI18n();
  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, dir } = await getServerI18n();

  return (
    <html lang={locale} dir={dir} className="h-full">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${cairo.variable} h-full overflow-x-hidden bg-background font-sans antialiased`}
      >
        <LanguageProvider initialLocale={locale}>
          <SidebarProvider defaultOpen={false}>
            <Navbar />
            <AppSidebar />
            <main className="relative h-full w-full">{children}</main>
          </SidebarProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
