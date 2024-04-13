import api from "api/dynamic"
import Breadcrumbs from "components/breadcrumb"
import ProfileForm, { IProfileData } from "components/profile/profileForm"
import { IProfile } from "interfaces"
import { revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import { getTokenFromCookies } from "utils/helper"

async function getProfile() {
  try {
    await api.authorize()
    return await api.get<IProfile>("profile", { next: { tags: ['my-profile'] } })
  } catch (error) {
    redirect("/login")
  }
}

export default async function Page() {
  const profileData = await getProfile()
  // console.log(profileData.data)

  const profileSubmit = async (profileForm: IProfileData) => {
    "use server"
    const name = profileForm.name
    const email = profileForm.email
    const phone = profileForm.phone
    const username = profileForm.username
    const country_code = profileForm.country_code
    try {
      const payload = { name, email, phone, username, country_code }
      console.log(payload)
      await api.authorize()
      const res = await api.post("profile", payload)
      console.log(res)
      revalidateTag('my-profile')
      return res

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className=" mx-3 lg:mx-auto ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Profile" />
      </div>

      <ProfileForm data={profileData.data} onSubmit={profileSubmit} />
    </div>
  )
}
