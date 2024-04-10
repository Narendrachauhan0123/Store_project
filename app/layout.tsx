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

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
}

 function getProfile() {
  return   api.get<IProfile>("profile", {next:{tags:['my-profile']}})
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const value = cookies().get("session")?.value
  
  let profileData = null
  // console.log({value})


  if (value) {
    // api.authorize()
    profileData = await  getProfile()
    revalidateTag('my-profile')
  }

  // console.log({ profileData })



  return (
    <html lang="en">
      <body>
        <AppLayout user={profileData} tokenValue={value}>{children}</AppLayout>
        <ToastContainer />
      </body>
    </html>
  )
}
