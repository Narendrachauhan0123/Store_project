import Breadcrumbs from "@components/breadcrumb";
import Cart from "@components/cart/cart";
import GlobalSection from "@components/globalSection";

export default function Page() {
  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle=" My Cart" />
      </div>

      <GlobalSection className="px-3">
        <Cart couponData={[]} />
      </GlobalSection>

      {/* <GlobalSection className="px-3 lg:px-0 mt-20 my-60">
        <PopularSection
          popularProducts={popularProducts}
          wishlistData={wishlistData}
        />
      </GlobalSection> */}
    </div>
  );
}
