import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Establecimiento Azufrero Salta</title>
        <meta name="title" content="Establecimiento Azufrero Salta" />
        <meta name="description" content="" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cancionero.digital/" />
        <meta property="og:title" content="Establecimiento Azufrero Salta" />
        <meta property="og:description" content="" />
        <meta property="og:image" content="https://presionar.com/img/frame.jpg" />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://cancionero.digital/" />
        <meta property="twitter:title" content="Establecimiento Azufrero Salta" />
        <meta property="twitter:description" content="" />
        <meta property="twitter:image" content="https://presionar.com/img/frame.jpg" />
        <link rel="shortcut icon" href="/favicon.png" />
        {/* <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.G_ANALYTICS}`}
        />
        <Script strategy="lazyOnload">
          {`
                      window.dataLayer = window.dataLayer || [];
                      function gtag(){dataLayer.push(arguments);}
                      gtag('js', new Date());
                      gtag('config', '${process.env.G_ANALYTICS}', {
                      page_path: window.location.pathname,
                      });
                  `}
        </Script> */}

        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.8.1/font/bootstrap-icons.css" />
      </head>      
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
