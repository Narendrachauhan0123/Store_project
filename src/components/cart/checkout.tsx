"use client";

import React, { useContext, useEffect, useState } from "react";
import CheckoutAddress from "@components/address/checkoutAddress";
import CheckoutItems from "./checkoutItems";
import CheckoutSummaryPayment from "./checkoutSummaryPayment";
import { AuthContext } from "@auth/provider";
import useRazorpay, { RazorpayOptions } from "react-razorpay";
import http from "@api/http";
import { IOrder } from "@interfaces/Order";
import { Button, message } from "antd";
import useCartStore from "@store/cartStore";
import { getOrderProductMetaArray } from "@utils/generate-cart-item";
import { redirectToLogin } from "@utils/helper";
import { redirect } from "next/navigation";

const Checkout = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const [shippingAddressId, setShippingAddressId] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [order, setOrder] = useState({} as IOrder);
  const { products } = useCartStore();
  const [Razorpay] = useRazorpay();


  useEffect(() => {
    console.log(isAuthenticated)
    if(!isAuthenticated){
      message.error("Logged In to place new order.")
      return redirect("https://app.khanglobalstudies.com/?redirect=https://store.khanglobalstudies.com/&r_slug=checkout&isAuth=1");
    }
  }, [isAuthenticated]);

  const createOrderAndAcceptPayment = async () => {
    if (!isAuthenticated) {
      window.location.assign(redirectToLogin("checkout"));
    }
    if (shippingAddressId < 1) return message.error("Please Add or Select Shipping Address");
    setIsSubmitting(true);
    try {
      const { data } = await http.post(`orders`, {
        shipping_id: shippingAddressId,
        billing_id: shippingAddressId,
        products: getOrderProductMetaArray(products),
      });
      setOrder(data.order);
      handlePayment(data.order);
      setIsSubmitting(false);
    } catch (error) {
      setIsSubmitting(false); CheckoutAddress
    }
  };

  const updateRazorPayment = async (order: IOrder, res: any) => {
    try {
      localStorage.removeItem("ProductCartStore");
      setIsSubmitting(true);
      await http.post(`orders/${order.id}/payment`, res);
      setIsSubmitting(false);
      window.location.href = `/track-order?ouuid=${order.id}`;
      return;
    } catch (error) {
      setIsSubmitting(false);
    }
  };

  const handlePayment = async (order: IOrder) => {
    if (!order.gatway_id) {
      return;
    }
    const RzOrderId = order.gatway_id;
    const userName = order?.user?.name;
    const userPhone = order?.user?.phone;
    const userEmail = order?.user?.email || "void@khanglobalstudies.com";
    const amount = +order.total * 100;
    if (amount < 1) {
      return;
    }
    setOrder(order);
    const options: RazorpayOptions = {
      key: "rzp_live_mqedeCiU8xMBCp",
      amount: amount?.toString(),
      currency: "INR",
      name: "KGS - Khan Global Studies",
      description: "Khan Global Studies",
      image: "https://khanglobalstudies.com/icons/kgs.png",
      order_id: RzOrderId,
      handler: function (response) {
        updateRazorPayment(order, response);
      },
      prefill: {
        name: userName,
        email: userEmail,
        contact: userPhone,
      },
      notes: {
        address: "Khan Global Studies Pvt. Ltd. 5th Floor, A13A, Sector 62, Noida, Uttar Pradesh 201309",
      },
      theme: {
        color: "#3399cc",
      },
    };
    const rzp1 = new Razorpay(options);
    rzp1.on("payment.failed", function (response: any) {
      console.log(response, "response");
    });
    rzp1.open();
  };

  return (
    <div className="lg:flex lg:flex-row gap-8">
      <div className="w-full sm:w-11/12 sm:mx-auto lg:w-3/5 px-10 py-8 bg-[#F8F8FD] lg:mb-96">
        <CheckoutAddress shippingAddressId={shippingAddressId} setShippingAddressId={setShippingAddressId} />
      </div>

      <div className="w-full sm:w-11/12 sm:mx-auto lg:w-2/5 lg:my-0">
        <CheckoutItems />
        <CheckoutSummaryPayment>
          <Button
            type="primary"
            className="mt-5 py-3 mb-8 w-full rounded-lg text-sm font-bold flex items-center justify-center"
            onClick={createOrderAndAcceptPayment}
            loading={isSubmitting}
            size="large"
          >
            Proceed To Checkout
          </Button>
        </CheckoutSummaryPayment>
      </div>
    </div>
  );
};

export default Checkout;
