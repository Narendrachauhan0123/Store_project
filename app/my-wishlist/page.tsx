import api from "api/dynamic";
import WishlistPage from "components/wishlist/wishlistPage";
import { IWishlist, RemoveWishlist } from "interfaces";
import { revalidateTag } from "next/cache";

async function getWishlistData() {
  await api.authorize()
  return await api.get<IWishlist>("frontend/product/wishlist-products",{cache:'no-store'});
}

export default async function Page() {
  const wishlistData = await getWishlistData();

  const removeWishlist = async (id: number) => {
    "use server";
    try {
      if (!id) return;
      const response = await api.post<RemoveWishlist>(
        "frontend/wishlist/toggle",
        { product_id: id, toggle: false }
      );
      revalidateTag('wishlist')
    } catch (error: any) {
      console.error("Delete request failed:", error);
    }
  };
  return (
    <div className="mx-3 lg:mx-auto">
      <WishlistPage
        wishlistData={wishlistData}
        removeWishlist={removeWishlist}
      />
    </div>
  );
}
