import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Saurav Singh (Saurav Gariya) — Full-Stack Software Engineer",
  description:
    "Portfolio of Saurav Singh (Saurav Gariya), Full-Stack Software Engineer & MCA Student at Graphic Era Hill University building reliable, scalable web applications, AI-powered systems, and distributed architectures.",
  keywords: [
    "Saurav Singh",
    "Saurav Gariya",
    "Full-Stack Engineer",
    "Software Engineer",
    "MERN Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "Python",
    "Machine Learning",
    "Graphic Era Hill University",
    "Dehradun",
  ],
  authors: [{ name: "Saurav Singh (Saurav Gariya)", url: "https://github.com/sauravgariya17" }],
  openGraph: {
    title: "Saurav Singh (Saurav Gariya) — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer building reliable, scalable web applications, AI-powered platforms, and distributed systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saurav Singh (Saurav Gariya) — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer building reliable, scalable web applications and distributed systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-emerald-500/30">
        {children}
      </body>
    </html>
  );
}
