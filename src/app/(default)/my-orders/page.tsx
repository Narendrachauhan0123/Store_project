import { privateApi } from "@api/privateApi";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import OrderedItems from "@components/orders/orderedItems";
import OrderFilters from "@components/orders/orderFilters";
import { IGetOrder } from "@interfaces/index";

async function getOrders() {
  try {
    return privateApi<IGetOrder>("frontend/order", { cache: "no-store" });
  } catch (error) {
    console.log(error);
  }
}

export default async function Page() {
  const orders = await getOrders();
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

            {orders && <OrderedItems orderData={orders[0]?.data} />}
          </div>
        </div>
      </GlobalSection>
    </div>
  );
}
