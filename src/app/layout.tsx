import "@styles/globals.css";
import "@styles/.nProgress.css";
import { Metadata } from "next";
import AppLayout from "./appLayout";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { getAuth } from "@auth/index";
import { AuthProvider } from "@auth/provider";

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
        <AuthProvider value={auth}>
          <AppLayout user={auth?.user} tokenValue={auth?.token}>
            {children}
          </AppLayout>
          <ToastContainer />
        </AuthProvider>
      </body>
    </html>
  );
}
