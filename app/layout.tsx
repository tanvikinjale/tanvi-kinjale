import type { Metadata } from "next";
import { Archivo, DM_Sans } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import { profile } from "@/lib/content";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const name = `${profile.first} ${profile.last}`;

export const metadata: Metadata = {
  title: `${name} — ${profile.role}`,
  description: profile.tagline,
  openGraph: {
    title: `${name} — ${profile.role}`,
    description: profile.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="cursor-host min-h-full overflow-x-hidden">
        <Cursor />
        {children}
      </body>
    </html>
  );
}
