import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import WishlistPage from "@components/wishlist/wishlistPage";
import { IWishlist, RemoveWishlist } from "@interfaces/index";

async function getWishlistData() {
  return privateApi<IWishlist>('frontend/product/wishlist-products',{cache:'no-store'})
}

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
          wishlistData={wishlistData.data}
          removeWishlist={removeWishlist}
        />
      </GlobalSection>
    </div>
  );
}
