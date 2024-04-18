import { Metadata } from "next";
import AppLayout from "./appLayout";
import "styles/tailwind.css";
import "styles/.nProgress.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { getAuth } from "auth";
import { AuthProvider } from "auth/provider";

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
};

//  function getProfile() {
//   return api.get<IProfile>("profile")
// }

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const token = await getTokenFromCookies()
  // let profileData = null
  // if (token) {
  //   await api.authorize()
  //   profileData = await  getProfile()
  // }

  const auth = await getAuth();
  console.log({ auth });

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
