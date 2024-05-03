import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import ProfileForm, { IProfileData } from "@components/profile/profileForm";
import { IProfile } from "@interfaces/index";
import { revalidateTag } from "next/cache";

async function getProfile() {
  return privateApi<IProfile>("profile", { next: { tags: ["my-profile"] } });
}

export default async function Page() {
  const [profileData] = await getProfile();

  const profileSubmit = async (profileForm: IProfileData) => {
    "use server";
    const name = profileForm.name;
    const email = profileForm.email;
    const phone = profileForm.phone;
    const username = profileForm.username;
    const country_code = profileForm.country_code;
    try {
      const payload = { name, email, phone, username, country_code };
      const res = await privateApi("profile", body(payload), {
        method: "POST",
      });
      revalidateTag("my-profile");
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className=" mx-3 lg:mx-auto ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Profile" />
      </div>

      <GlobalSection>
        <ProfileForm data={profileData.data} onSubmit={profileSubmit} />
      </GlobalSection>
    </div>
  );
}
