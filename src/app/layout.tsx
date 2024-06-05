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
import { headers } from "next/headers";
import { IUser } from "@interfaces/Order";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
interface IResponseProp {
  user?: IUser;
  isAuthenticated: boolean;
}

function getAuth(): IResponseProp {
  const userStr = headers().get("x-user");
  let isAuthenticated = false;
  let user = {} as IUser;
  if (userStr) {
    user = JSON.parse(userStr);
    isAuthenticated = true;
  }
  return { user, isAuthenticated };
}

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authData = getAuth();
  return (
    <html lang="en">
      <body>
        <Providers>
          <AuthProvider value={authData}>
            <AntdRegistry>
              <ConfigProvider
                theme={{
                  token: {
                    colorPrimary: "#031287",
                    borderRadius: 6,
                    fontFamily: "Lato, sans-serif"
                  }
                }}
              >
                <AppLayout user={authData.user}>{children}</AppLayout>
              </ConfigProvider>
              <ToastContainer />
            </AntdRegistry>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
