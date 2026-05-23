import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahbubulalamjahangir.com"),
  title: "Mahbubul Alam Jahangir | UX/UI Designer & Digital Product Builder",
  description:
    "UX/UI Designer, Web Designer, and Project Manager based in Sylhet, Bangladesh. I help startups and businesses turn ideas into clean, user-friendly digital products.",
  keywords: [
    "UX UI Designer Bangladesh",
    "Web Designer Sylhet",
    "Website Designer Bangladesh",
    "Freelance UX Designer",
    "Product Designer Bangladesh",
    "Project Manager Digital Products",
  ],
  authors: [{ name: "Mahbubul Alam Jahangir" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mahbubulalamjahangir.com",
    siteName: "Mahbubul Alam Jahangir Portfolio",
    title: "Mahbubul Alam Jahangir | UX/UI Designer & Digital Product Builder",
    description:
      "I help startups and businesses turn ideas into clean, user-friendly digital products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahbubul Alam Jahangir | UX/UI Designer",
    description:
      "UX/UI Designer, Web Designer, and Project Manager based in Sylhet, Bangladesh.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="min-h-screen bg-white font-sans text-zinc-900 antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
