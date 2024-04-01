import { Metadata } from "next"
import AppLayout from "./appLayout"
import "styles/tailwind.css"
import { cookies } from "next/headers"
import api from "api/dynamic"
import { IProfile } from "interfaces"

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
}

async function getProfile(){
  return api.get<IProfile>("profile", { cache: "no-store" })
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {

  const value = cookies().get("session")?.value
  const profileData = await getProfile()

  return (
    <html lang="en">
      <body>
        <AppLayout user={profileData} tokenValue={value}>{children}</AppLayout>
      </body>
    </html>
  )
}
