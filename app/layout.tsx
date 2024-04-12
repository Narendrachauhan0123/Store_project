import { Metadata } from "next"
import AppLayout from "./appLayout"
import "styles/tailwind.css"
import "styles/.nProgress.css";
import { cookies } from "next/headers"
import api from "api/dynamic"
import { IProfile } from "interfaces"
import { revalidateTag } from "next/cache"
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { getTokenFromCookies } from "utils/helper";

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
}

 function getProfile() {
  return   api.get<IProfile>("profile")
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const token = await getTokenFromCookies()
  
  let profileData = null
  // console.log({value})


  if (token) {
    await api.authorize()
    profileData = await  getProfile()
  }

  // console.log({ profileData })



  return (
    <html lang="en">
      <body>
        <AppLayout user={profileData} tokenValue={token}>{children}</AppLayout>
        <ToastContainer />
      </body>
    </html>
  )
}
