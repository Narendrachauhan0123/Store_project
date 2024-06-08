import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import OrderedItems from "@components/orders/orderedItems";

export default function Page() {
  return (
    <div className="mx-3 lg:mx-auto mb-96 ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="My Orders" />
      </div>

      <GlobalSection>
        <div className="pt-4">
          <div className="relative  ">
            <OrderedItems />
          </div>
        </div>
      </GlobalSection>
    </div>
  );
}
