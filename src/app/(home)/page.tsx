import AppCards from "@components/home/appCards";
import FooterSection from "@components/home/footerSection";
import HomePageOtherList from "./other-home-list";
import HomeSliders from "./home-sliders";

export default async function Page() {
  return (
    <div className="mt-3">
      <HomeSliders />
      <HomePageOtherList />
      {/* <AppCards /> */}
      <div className="mt-20 md:mt-28 px-3 lg:px-0">
        <FooterSection />
      </div>
    </div>
  );
}
