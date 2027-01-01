import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header/Header";
import Snow from "@/components/Snow/Snow";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://frontend-dun-one-45.vercel.app"),
  title: {
    default: "Vocab App: підготовка до співбесіди англійською",
    template: "%s | Vocab App",
  },
  description:
    "Технічні питання зі співбесід з відповідями українською та англійською і власний словник.",
  openGraph: {
    type: "website",
    siteName: "Vocab App",
    locale: "uk_UA",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Snow />
        <Header isAdmin={Boolean(process.env.ADMIN_KEY)} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
