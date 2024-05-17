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
import { privateApi } from "@api/privateApi";
import { IHeader } from "@interfaces/index";

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
};

async function getCategory(){
  try {
    const [res] = await privateApi<IHeader[]>(
      "frontend/product-category/tree",
      {
        next: { revalidate: 1800 },
      }
    );

    return res
  } catch (error) {
    console.log(error)
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = await getAuth();
  const headerCategories = await getCategory()
  // console.log(headerCategories)

  return (
    <html lang="en">
      <body>
        <AuthProvider value={auth}>
          <AppLayout user={auth?.user} tokenValue={auth?.token} category={headerCategories!}>
            {children}
          </AppLayout>
          <ToastContainer />
        </AuthProvider>
      </body>
    </html>
  );
}
