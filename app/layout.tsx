import { Metadata } from "next"
import AppLayout from "./appLayout"
import "styles/tailwind.css"
import { cookies } from "next/headers"

export const metadata: Metadata = {
  title: "KGS STORE",
  description: "KGS STORE",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {

  const value = cookies().get("session")?.value
  return (
    <html lang="en">
      <body>
        <AppLayout tokenValue={value}>{children}</AppLayout>
      </body>
    </html>
  )
}
