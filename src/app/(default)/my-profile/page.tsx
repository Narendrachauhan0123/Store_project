import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import ProfileForm from "@components/profile/profileForm";

export default async function Page() {
  
  return (
    <div className=" mx-3 lg:mx-auto ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Profile" />
      </div>

      <GlobalSection>
        <ProfileForm />
      </GlobalSection>
    </div>
  );
}
