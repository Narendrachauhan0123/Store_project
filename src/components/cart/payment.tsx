"use client";

import React, { useEffect, useState } from "react";
import useOrderStore from "@store/order";
import useCartStore from "@store/cartStore";
import Empty from "@components/Empty";
import { useRouter } from "next/navigation";
import { IPlaceOrder } from "@interfaces/index";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import Button from "@components/customButton";

const Payment = ({ setActiveTab, paymentOption }: any) => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLoading, setIsLoading] = useState(false)

  const handleOptionChange = (e: any) => {
    setSelectedOption(e.target.value);
    const selectedPayment = paymentOption?.data.find(
      (paymentList: any) => paymentList.id === parseInt(e.target.value),
    );
    if (selectedPayment) {
      addPaymentMethod({ id: selectedPayment.id, slug: selectedPayment.slug });
    }
  };

  const { productAmounts, address, paymentMethod, addPaymentMethod } =
    useOrderStore((state: any) => state);
  const { products } = useCartStore((state: any) => state);

  const router = useRouter();

  const handlePayment = async () => {
    setIsLoading(true)
    try {
      const data = {
        subtotal: productAmounts.subtotal,
        discount: productAmounts.discount,
        tax: productAmounts.tax,
        shipping_charge: productAmounts.shipping_charge,
        total: productAmounts.total,
        order_type: 5,
        shipping_id: address.id,
        outlet_id: address.id,
        coupon_id: 0,
        source: 5,
        payment_method: paymentMethod.id,
        products: JSON.stringify(books),
      };
      const [response] = await privateApi<IPlaceOrder>(
        "frontend/order",
        body(data),
        { method: "POST" },
      );
      setIsLoading(false)
      return
      router.push(
        `https://store.khanglobalstudies.com/payment/${paymentMethod.slug}/pay/${response.data.id}`,
      );
    } catch (error) {
      console.log(error);
      setIsLoading(false)
    }
  };

  return (
    <div className="mx-auto mt-12  pb-40">
      <div className="mb-12 pb-20 px-2 md:px-0 md:pl-7 pt-10">
        <h2 className="text-xl font-semibold text-indigo-900 ">
          Choose your Payment Option
        </h2>
        <Empty
          isEmpty={!paymentOption?.data?.length}
          EmptyComponent={
            <h1 className="text-2xl">No Payment Method Available Right Now</h1>
          }
        >
          <div className="mt-6 w-full md:w-4/5   pb-60">
            <div className=" ">
              <div>
                {paymentOption?.data.map((paymentList: any, index: any) => (
                  <div
                    key={index}
                    className={`mb-4 flex w-full rounded-xl p-4 `}
                    style={{ border: "1px solid #CECECE" }}
                  >
                    <label
                      key={index}
                      className={`flex justify-between items-center cursor-pointer  ${
                        selectedOption === paymentList.id ? "bg-indigo-100" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        id={index}
                        name="payment-id"
                        value={paymentList.id}
                        onChange={handleOptionChange}
                        defaultValue={selectedOption!}
                      />
                      <div className="ml-3">
                        <h3 className="text-primary">{paymentList.name}</h3>
                        <p className="text-90">
                          UPI(NIL), Credit Card(NIL), Debit Card(NIL)
                        </p>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <Button
              className={`${
                paymentMethod === null ? "opacity-25" : "opacity-100"
              } font-semibold affect-button  mt-8 w-9/12 rounded-md bg-indigo-800 px-3 py-2  text-lg  text-white sm:w-1/2 md:w-1/3 lg:w-4/12 xl:w-2/12 flex items-center justify-center`}
              onClick={handlePayment}
              disabled={paymentMethod === null}
              name={paymentMethod.id === 1 ? "Confirm Order" : "Pay Now"}
              type="filled"
              isLoading={isLoading}
            />
              
          </div>
        </Empty>
      </div>
    </div>
  );
};

export default Payment;
