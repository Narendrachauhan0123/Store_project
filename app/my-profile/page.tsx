import api from "api/dynamic"
import Breadcrumbs from "components/breadcrumb"
import ProfileForm from "components/profile/profileForm"
import { IProfile } from "interfaces"
import { revalidateTag } from "next/cache"

async function getProfile() {
  return api.get<IProfile>("profile", {next:{tags:['my-profile']}})
}

export default async function Page() {
  const profileData = await getProfile()
  // console.log(profileData.data)

  const profileSubmit= async  (profileForm:FormData) => {
    "use server"
    const name = profileForm.get("name")
    const email = profileForm.get("email")
    const phone = profileForm.get("phone")
    const username = profileForm.get("username")
    const country_code = profileForm.get("country_code")
    try {
      const payload = { name , email, phone, username, country_code }
      const res = await api.post("profile", payload)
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
