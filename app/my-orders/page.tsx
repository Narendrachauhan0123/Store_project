import api from "api/dynamic";
import Breadcrumbs from "components/breadcrumb";
import OrderedItems from "components/orders/orderedItems";
import OrderFilters from "components/orders/orderFilters";
import { ISubmitReview } from "components/productDetails/submitReview";
import { IGetOrder } from "interfaces";

async function getOrders(){
  try {
    await api.authorize()
    return api.get<IGetOrder>("frontend/order", {cache:"no-store"})
  } catch (error) {
    console.log(error)
  }
 
}

export default async function Page() {

  const orders = await getOrders()
  console.log(orders)


  const submitReview = async (form: ISubmitReview) => {
    "use server";

    const star = form.star;
    const review = form.review;
    const id = form.id

    try {
      const payload = {
        star: star,
        review: review,
        product_id:id ,
      };
      console.log(payload)
      await api.authorize()
      const res = await api.post(`frontend/product-review`, payload);
      // console.log(res)
      return res
      // console.log(res)
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="mx-3 lg:mx-auto mb-96 ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="My Orders" />
      </div>

      <div className="mb-7  px-8 pb-12 pt-4 ">
        <div className="relative  ">
          <div className="md:flex justify-between">
            <h1 className="flex items-center  text-3xl  font-bold text-gray-800 ">
              My Orders
            </h1>
            <div className="mt-4 md:mt-0"><OrderFilters /></div>
          </div>

          <OrderedItems orderData={orders?.data!} onSubmit={submitReview} />
        </div>
      </div>
    </div>
  );
}
