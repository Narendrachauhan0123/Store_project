import { privateApi } from "@api/privateApi";
import Breadcrumbs from "@components/breadcrumb";
import { ICoupen, IPopularProducts, IWishlist } from "@interfaces/index";
import Cart from "@components/cart/cart";
import GlobalSection from "@components/globalSection";
import PopularSection from "@components/home/popularSection";

async function getPopularProducts() {
  return privateApi<IPopularProducts>("frontend/product/popular-products", {
    next: { revalidate: 1800 },
  });
}

async function getCoupen() {
  try {
    return privateApi<ICoupen>("frontend/coupon", {
      next: { revalidate: 1800 },
    });
  } catch (error: any) {
    console.log({ error });
    return [];
  }
}

export async function getWishlistData() {
  return privateApi<IWishlist>("frontend/product/wishlist-products", {
    cache: "no-store",
  });
}

export default async function Page() {
  const [popularProducts] = await getPopularProducts();
  const [coupenData] = await getCoupen();
  const [wishlistData] = await getWishlistData();

  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle=" My Cart" />
      </div>

      <GlobalSection className="px-3">
        <Cart coupenData={coupenData} popularProducts={popularProducts.data} />
      </GlobalSection>

      <GlobalSection className="px-3 lg:px-0 mt-20 my-60">
        <PopularSection
          popularProducts={popularProducts.data}
          wishlistData={wishlistData.data}
        />
      </GlobalSection>
    </div>
  );
}
