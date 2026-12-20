import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { MAINTENANCE } from "@/lib/maintenance";
import { MaintenanceBanner } from "./_components/Maintenance";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteNav } from "./_components/SiteNav";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  weight: "variable",
  display: "swap",
});

const description =
  "Scrapeamos todas las tiendas del planeta buscando tu disfraz de Halloween. Más o menos. Y después la IA te disfraza.";

export const metadata: Metadata = {
  title: {
    default: "Disfrazate",
    template: "%s | Disfrazate",
  },
  description,
  openGraph: {
    title: "Disfrazate",
    description,
    siteName: "Disfrazate",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${archivo.variable} h-full antialiased`}>
      <body className="site min-h-full">
        <div className="site-top">
          {MAINTENANCE ? <MaintenanceBanner /> : null}
          <SiteNav />
        </div>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
