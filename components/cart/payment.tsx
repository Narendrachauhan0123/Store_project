"use client";

import React, { useState } from "react";
import useOrderStore from "store/order";
import useCartStore from "store/bookStore";
import Shimmer from "components/shimmer";
import Empty from "components/Empty";
import { useRouter } from "next/navigation";
import api from "api/dynamic";
import { IPlaceOrder } from "interfaces";

import { RadioGroup } from "react-radio-group";

const PaymentPage = ({ setActiveTab, paymentOption }: any) => {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionChange = (e: any) => {
    setSelectedOption(e.target.value);
    const selectedPayment = paymentOption?.data.find(
      (paymentList: any) => paymentList.id === parseInt(e.target.value)
    );
    if (selectedPayment) {
      addPaymentMethod({ id: selectedPayment.id, slug: selectedPayment.slug });
    }
  };

  const { productAmounts, address, paymentMethod, addPaymentMethod } =
    useOrderStore((state: any) => state);
  const { books } = useCartStore((state: any) => state);

  const router = useRouter();

  const handlePayment = async () => {
    try {
      const data = {
        subtotal: productAmounts.subtotal,
        discount: productAmounts.discount,
        tax: productAmounts.tax,
        shipping_charge: productAmounts.shipping_charge,
        total: productAmounts.total,
        order_type: 5,
        shipping_id: address.id,
        billing_id: address.id,
        outlet_id: address.id,
        coupon_id: 0,
        source: 5,
        payment_method: paymentMethod.id,
        products: JSON.stringify(books),
      };
      console.log(data);
      const response = await api.post<IPlaceOrder>("frontend/order", data);

      router.push(
        `https://store.khanglobalstudies.com/payment/${paymentMethod.slug}/pay/${response.data.id}`
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="mx-auto mt-12  pb-40">
      <div className="mb-12 rounded-lg border border-gray-300 pb-20 pl-7 pt-10">
        <h2 className="text-xl font-semibold text-indigo-900 ">
          Choose your Payment Option
        </h2>
        <Shimmer isLoading={false} type="payment">
          <Empty
            isEmpty={!paymentOption?.data?.length}
            EmptyComponent={
              <h1 className="text-2xl">
                No Payment Method Available Right Now
              </h1>
            }
          >
            <div className="mt-6  w-4/5   pb-60">
              <div className="ml-7">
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
                          selectedOption === paymentList.id
                            ? "bg-indigo-100"
                            : ""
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

              <button
                className={`${
                  paymentMethod === null ? "opacity-25" : "opacity-100"
                } affect-button ml-7 mt-8 w-9/12 rounded-md bg-indigo-800 px-3 py-2  text-lg  text-white sm:w-1/2 md:w-1/3 lg:w-4/12 xl:w-2/12`}
                onClick={handlePayment}
                disabled={paymentMethod === null}
              >
                {paymentMethod.id === 1 ? "Confirm Order" : "Pay Now"}
              </button>
            </div>
          </Empty>
        </Shimmer>
      </div>
    </div>
  );
};

export default PaymentPage;
