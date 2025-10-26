import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/react';

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const firaCode = Fira_Code({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fira-code",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://polartask.cc'),
  title: "PolarTask - Your team's task hub right in Gmail",
  description: "Manage tasks and projects right from your inbox — no tab switching, no chaos",
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  openGraph: {
    title: "PolarTask - Your team's task hub right in Gmail",
    description: 'Manage tasks and projects right from your inbox — no tab switching, no chaos',
    url: 'https://polartask.cc',
    siteName: 'PolarTask',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Turn Gmail into your team\'s task hub - PolarTask',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "PolarTask - Your team's task hub right in Gmail",
    description: 'Manage tasks and projects right from your inbox — no tab switching, no chaos',
    images: ['/images/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
