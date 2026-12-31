import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { origin, title, indexable } from "@/config/site";
import { resume } from "@/data/resume";
import "@/styles/global.css";
const heading = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--heading",
});
const description = resume.personal.summary;
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: indexable, follow: indexable },
  openGraph: {
    type: "website",
    title,
    description,
    url: "/",
    images: ["/knot.webp"],
  },
  twitter: { card: "summary", title, description, images: ["/knot.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={[
        heading.variable,
        GeistSans.variable,
        GeistMono.variable,
      ].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
