import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

const siteUrl = 'https://shrishyam-medical.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Shri Shyam Medical Store | Uttar Pradesh',
    template: '%s | Shri Shyam Medical Store',
  },

  description:
    'Shri Shyam Medical Store in Uttar Pradesh, UP. Explore medicines, healthcare essentials and personal care products. Contact us for medicine enquiries and convenient WhatsApp ordering.',

  keywords: [
    'Shri Shyam Medical Store',
    'Medical Store in Uttar Pradesh',
    'Pharmacy in Uttar Pradesh',
    'Medicine Shop Uttar Pradesh',
    'Medicines Uttar Pradesh',
    'Healthcare Products',
    'Medical Store Uttar Pradesh',
    'WhatsApp Medicine Enquiry',
  ],

  authors: [
    {
      name: 'Shri Shyam Medical Store',
    },
  ],

  applicationName: 'Shri Shyam Medical Store',

  openGraph: {
    title: 'Shri Shyam Medical Store | Trusted Pharmacy in Uttar Pradesh',
    description:
      'Your neighbourhood destination for medicines, healthcare essentials and everyday wellness products.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Shri Shyam Medical Store',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Shri Shyam Medical Store',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Shri Shyam Medical Store | Uttar Pradesh',
    description:
      'Medicines and healthcare essentials. Contact Shri Shyam Medical Store through WhatsApp.',
    images: ['/og-image.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/apple-icon.png',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Pharmacy',

  name: 'Shri Shyam Medical Store',

  description:
    'Shri Shyam Medical Store is a local pharmacy in Uttar Pradesh, UP, providing medicines and healthcare essentials.',

  telephone: '+919120868373',

  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Uttar Pradesh',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },

  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '22:00',
  },

  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+919120868373',
    contactType: 'customer service',
    availableLanguage: ['Hindi', 'English'],
  },

  areaServed: {
    '@type': 'City',
    name: 'Uttar Pradesh',
  },

  sameAs: ['https://wa.me/919120868373'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={`${inter.variable} ${jakarta.variable}`}>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  );
}
