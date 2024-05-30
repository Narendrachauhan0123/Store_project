import { privateApi } from "@api/privateApi";
import Breadcrumbs from "@components/breadcrumb";
import { ICoupon,  IWishlist } from "@interfaces/index";
import Cart from "@components/cart/cart";
import GlobalSection from "@components/globalSection";
import PopularSection from "@components/home/popularSection";
import { getPopularProducts, getWishlistData } from "@app/page";

async function getCoupon() {
  try {
    return privateApi<ICoupon>("frontend/coupon", {
      next: { revalidate: 1800 },
    });
  } catch (error: any) {
    console.log({ error });
    return [];
  }
}

export default async function Page() {
  const [popularProducts] = await getPopularProducts();
  const [couponData] = await getCoupon();
  const [wishlistData] = await getWishlistData();

  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle=" My Cart" />
      </div>

      <GlobalSection className="px-3">
        <Cart couponData={couponData} popularProducts={popularProducts} />
      </GlobalSection>

      <GlobalSection className="px-3 lg:px-0 mt-20 my-60">
        <PopularSection
          popularProducts={popularProducts}
          wishlistData={wishlistData}
        />
      </GlobalSection>
    </div>
  );
}
