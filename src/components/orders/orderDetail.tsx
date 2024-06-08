import { IOrder } from "@interfaces/Order";

const OrderDetail = ({order}:{order:IOrder}) => {
  return (
    <div className="border border-gray-200 rounded-xl py-4 px-3 divide-y-2 divide-dashed">
      <p className="font-semibold text-center text-xl pb-3">Order Details</p>
      <div className="pt-3">
        <div className="flex">
          <p className="font-medium w-40 ">Order ID : </p>
          <span className="font-semibold">#{order.id}</span>
        </div>

        <div className="flex my-1">
          <p className="font-medium w-40 ">Order Date : </p>
          <span>{order.created_at}</span>
        </div>

        <div className="flex">
          <p className="font-medium w-40 ">Order type : </p>
          <span>Delivery</span>
        </div>

        <div className="flex my-1">
          <p className="font-medium w-40 ">Order Status : </p>
          <span>{order.status}</span>
        </div>

        <div className="flex">
          <p className="font-medium w-40 ">Payment Status : </p>
          <span>{order.payment_status}</span>
        </div>

        <div className="flex mt-1">
          <p className="font-medium w-40 ">Payment Method : </p>
          <span>Online</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
