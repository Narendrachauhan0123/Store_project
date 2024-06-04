import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import OrderedItems from "@components/orders/orderedItems";
import OrderFilters from "@components/orders/orderFilters";


export default function Page() {
  return (
    <div className="mx-3 lg:mx-auto mb-96 ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="My Orders" />
      </div>

      <GlobalSection>
        <div className="mb-7 pb-12 pt-4 ">
          <div className="relative  ">
            <div className="md:flex justify-between">
              <h1 className="flex items-center  text-3xl  font-bold text-gray-800 ">
                My Orders
              </h1>
              <div className="mt-4 md:mt-0">
                <OrderFilters />
              </div>
            </div>
            <OrderedItems />
          </div>
        </div>
      </GlobalSection>
    </div>
  );
}
