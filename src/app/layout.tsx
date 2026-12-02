import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppShell } from '@/components/app-shell';
import React, { Suspense } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL('https://drivecost-nine.vercel.app'),
  title: 'DriveCost – Know What Your Vehicle Really Costs',
  description:
    'Track fuel mileage (km/l), EV charging, servicing, insurance & PUC reminders, and real ₹/km running costs for Indian cars, bikes, and scooters.',
  keywords: [
    'vehicle expense tracker India',
    'car mileage calculator app',
    'bike fuel tracker',
    'petrol expense tracker',
    'PUC insurance reminder app',
    'cost per km calculator India',
    'DriveCost'
  ],
  openGraph: {
    type: 'website',
    url: 'https://drivecost-nine.vercel.app',
    title: 'DriveCost – Vehicle Expense & Mileage Tracker',
    description:
      'Know exactly what your car, bike, or scooter costs per month and per km. Verified full-tank mileage, PUC/Insurance reminders & real-time cloud sync.',
    siteName: 'DriveCost',
    images: [
      {
        url: '/og-preview.png',
        width: 1280,
        height: 800,
        alt: 'DriveCost Vehicle Expense Tracker Dashboard'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DriveCost – Know What Your Vehicle Really Costs',
    description:
      'Track fuel mileage (km/l), servicing, insurance & PUC reminders, and true ₹/km costs across phone & desktop.',
    images: ['/og-preview.png']
  },
  verification: {
    google: 'nYXzkMOuO26BafZz-P1rsvjEHkIm0NwgawfJ-XuxUkM'
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/icon.svg',
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'DriveCost'
  },
  formatDetection: {
    telephone: false
  }
};

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased selection:bg-blue-600 selection:text-white">
        <Suspense fallback={<div className="min-h-screen bg-slate-900" />}>
          <AppShell>{children}</AppShell>
        </Suspense>
      </body>
    </html>
  );
}
