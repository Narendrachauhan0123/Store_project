import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { getWishlistData } from "@app/page";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import WishlistPage from "@components/wishlist/wishlistPage";
import { IWishlist, RemoveWishlist } from "@interfaces/index";



export default async function Page() {
  // const token = await getTokenFromCookies();
  const [wishlistData] = await getWishlistData();
  const removeWishlist = async (id: number) => {
    "use server";
    try {
      if (!id) return;
      const response = await privateApi<RemoveWishlist>(
        "frontend/wishlist/toggle",
        body({ product_id: id, toggle: false }),
        { method: "POST" },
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
        <WishlistPage
          wishlistData={wishlistData}
          removeWishlist={removeWishlist}
        />
      </GlobalSection>
    </div>
  );
}
