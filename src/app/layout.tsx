import "@styles/globals.css";
import "@styles/.nProgress.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-toastify/dist/ReactToastify.css";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { Metadata } from "next";
import AppLayout from "@app/appLayout";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "@auth/provider";
import Providers from "./provider/provider";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AuthProvider>
            <AntdRegistry>
              <ConfigProvider
                theme={{
                  token: {
                    colorPrimary: "#031287",
                    borderRadius: 6,
                    fontFamily: "Lato, sans-serif",
                  },
                  components: {
                    Steps: {
                      colorPrimary: "bg-green-800",
                    },
                  },
                }}
              >
                <Suspense>
                  <AppLayout>{children}</AppLayout>
                </Suspense>
              </ConfigProvider>
              <ToastContainer />
            </AntdRegistry>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
