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
import { getAuth } from "@auth/index";
import { AuthProvider } from "@auth/provider";
import Providers from "./provider/provider";

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
};


export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = await getAuth();

  return (
    <html lang="en">
      <body>
      <Providers>
        <AuthProvider value={auth}>
          <AppLayout user={auth?.user} tokenValue={auth?.token}>
            {children}
          </AppLayout>
          <ToastContainer />
        </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
