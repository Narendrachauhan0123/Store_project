import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import WishlistPage from "@components/wishlist/wishlistPage";

export default async function Page() {

  return (
    <div className="mx-3 lg:mx-auto">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="My Wishlist" />
      </div>

      <GlobalSection>
        <WishlistPage />
      </GlobalSection>
    </div>
  );
}
