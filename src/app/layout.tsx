import AppLayout from "@app/appLayout";
import { AuthProvider } from "@auth/provider";
import Providers from "./provider/provider";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { Suspense } from "react";
import Script from "next/script";
import "@styles/globals.css";
import "@styles/.nProgress.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { getToken } from "@auth/header";

export async function generateMetadata() {
  return {
    title: `Buy Best Books to Prepare for Entrance or Government Exams`,
    description: `Discover the best books to prepare for Entrance and Government Exams. Boost your success with top-rated study guides and practice materials. Buy Now!`,
    keywords: `buy online competition books, buy government exam books, online kgs store, kgs store online, purchase books for competitive exams`,
    alternates: {
      canonical: `/`,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Shop Now",
        item: "https://store.khanglobalstudies.com/shop",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "UPSC Books",
        item: "https://store.khanglobalstudies.com/products?categories=upsc-books",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Defence Books",
        item: "https://store.khanglobalstudies.com/products?categories=defence-books",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Bihar Books",
        item: "https://store.khanglobalstudies.com/products?categories=bihar-exams-books",
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "UP Books",
        item: "https://store.khanglobalstudies.com/products?categories=up-exams-books",
      },
    ],
  };

    return (
    <html lang="en">
      <body>
        <Providers>
          <AuthProvider token={getToken()!}>
            <AntdRegistry>
              <ConfigProvider
                theme={{
                  token: {
                    colorPrimary: "#031287",
                    borderRadius: 6,
                    fontFamily: "Lato, sans-serif",
                  },
                }}
              >
                <Suspense>
                  <AppLayout>{children}</AppLayout>
                </Suspense>
              </ConfigProvider>
            </AntdRegistry>
          </AuthProvider>
        </Providers>

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-ZBX164JYFS"
        ></Script>
        <Script id='google-analytics' strategy='afterInteractive'>
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZBX164JYFS');`}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
