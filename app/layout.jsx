import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: 'Emperor Smart Solution | Enterprise Digital Engineering & Technology',
  description: 'Emperor Smart Solution - High-end digital engineering, solutions, and enterprise technology company.',
  icons: {
    icon: '/logo/e-logoicon.webp',
    shortcut: '/logo/e-logoicon.webp',
    apple: '/logo/e-logoicon.webp',
  },
  verification: {
    google: 'I5paY_Wjcmkc7cjiik64zAW3kZ6-iNCqq7Sx-oajS9E',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* SEO Master Tool */}
        <script async src="https://seomastertool.emperorsmartsolutions.com/p/emp.js?k=emp_pk_455faa2fa234144805a2" />

        {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-T6B93FDT" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen bg-[#090A0D] text-[#FFFFFF] selection:bg-[#C8CDD4] selection:text-[#090A0D]">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T6B93FDT"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JY34078M5C"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-JY34078M5C');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}

