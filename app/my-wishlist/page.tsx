import api from "api/dynamic";
import { privateApi } from "api/privateApi";
import Breadcrumbs from "components/breadcrumb";
import WishlistPage from "components/wishlist/wishlistPage";
import { IWishlist, RemoveWishlist } from "interfaces";
import { revalidateTag } from "next/cache";

async function getWishlistData() {
  return privateApi('/frontend/product/wishlist-products',{cache:'no-store'})
  // if (!token) {
  //   return null;
  // }
  // await api.authorize();
  // return api.get<IWishlist>("frontend/product/wishlist-products", {
  //   cache: "no-store",
  // });
}

export default async function Page() {
  // const token = await getTokenFromCookies();
  const [wishlistData] = await getWishlistData();
  console.log({wishlistData})
  const removeWishlist = async (id: number) => {
    "use server";
    try {
      if (!id) return;
      await api.authorize();
      const response = await api.post<RemoveWishlist>(
        "frontend/wishlist/toggle",
        { product_id: id, toggle: false }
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

      <div>
        <WishlistPage
          wishlistData={wishlistData}
          removeWishlist={removeWishlist}
        />
      </div>
    </div>
  );
}
