import api from "api/dynamic";
import Breadcrumbs from "components/breadcrumb";
import OrderedItems from "components/orders/orderedItems";
import OrderFilters from "components/orders/orderFilters";

export default async function Page() {
  // const submitReview = async (form: FormData) => {
  //   "use server";

  //   const star = form.get("star");
  //   const review = form.get("review");

  //   try {
  //     const payload = {
  //       star: star,
  //       review: review,
  //       product_id: productDetail.data.id,
  //     };
  //     // console.log(payload)
  //     const res = await api.post(`frontend/product-review`, payload);
  //     // console.log(res)
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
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

          <OrderedItems />
        </div>
      </div>
    </div>
  );
}
