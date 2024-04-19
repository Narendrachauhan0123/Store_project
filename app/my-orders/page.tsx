import api from "api/dynamic";
import { privateApi } from "api/privateApi";
import Breadcrumbs from "components/breadcrumb";
import OrderedItems from "components/orders/orderedItems";
import OrderFilters from "components/orders/orderFilters";
import { ISubmitReview } from "components/productDetails/submitReview";
import { IGetOrder } from "interfaces";

async function getOrders(){
  try {
    return privateApi<IGetOrder>("/frontend/order", {cache:'no-store'})
  } catch (error) {
    console.log(error)
  }
 
}

export default async function Page() {

  const orders = await getOrders()
  // console.log(orders[0]?.data, 'orders')
  

  return (
    <div className="mx-3 lg:mx-auto mb-96 ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="My Orders" />
      </div>

      <div className="mb-7 pb-12 pt-4 ">
        <div className="relative  ">
          <div className="md:flex justify-between">
            <h1 className="flex items-center  text-3xl  font-bold text-gray-800 ">
              My Orders
            </h1>
            <div className="mt-4 md:mt-0"><OrderFilters /></div>
          </div>

          <OrderedItems orderData={orders[0]?.data}  />
        </div>
      </div>
    </div>
  );
}
