import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { useWishlistDataQuery } from "@api/wishlist/getWishlist";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import WishlistPage from "@components/wishlist/wishlistPage";

export default async function Page() {
  // const token = await getTokenFromCookies();

  const removeWishlist = async (id: number) => {
    "use server";
    try {
      if (!id) return;
      const response = await privateApi(
        "/wishlist/toggle",
        body({ product_id: id, toggle: false }),
        { method: "POST" }
      );
    } catch (error: any) {
      console.error("Delete request failed:", error);
    }
  };
  return (
    <div className="mx-3 lg:mx-auto">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="My Wishlist" />
      </div>

      <GlobalSection>
        <WishlistPage removeWishlist={removeWishlist} />
      </GlobalSection>
    </div>
  );
}
