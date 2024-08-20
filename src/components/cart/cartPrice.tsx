"use client";

import { SafePayment } from "@Icons/index";
import { useRouter } from "next/navigation";
import {useEffect, useState } from "react";
import useCartStore from "@store/cartStore";
import { getCartSummary } from "@utils/generate-cart-item";
import { Button } from "antd";
import { ISummary } from "@interfaces/Cart";

export default function CartPrice() {
  const [isLoading, setIsLoading] = useState(false);
  const [cartSummary, setCartSummary] = useState({} as ISummary);
  const { products } = useCartStore((state: any) => state);
  const router = useRouter();
  // const summary = getCartSummary(products)

  useEffect(() => {
    const summary = getCartSummary(products);
    setCartSummary(summary);
  }, [products]);

  const goToCheckout = async () => {
    setIsLoading(true);
    try {
      router.push("/checkout");
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative ">
        <div className={`px-8 bg-[#F4F4FC] mt-2 mb-8 pt-8 pb-5 rounded-md w-full`}>
          <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">
              Total MRP
            </span>
            <span className="font-semibold text-[#15245E] text-md">
              &#8377;{cartSummary.totalMRP}
            </span>
          </p>

          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">
              Discount on MRP
            </span>
            <span className="font-semibold text-[#5CD270] text-md">
            - &#8377;{(cartSummary.totalMRP - cartSummary.total + cartSummary.totalTax).toFixed(2)}
            </span>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          {/* <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">
              Discount Code
            </span>
            <button
              onClick={() => setApplyCoupon(true)}
              className=" font-semibold text-[#15245E] text-md"
            >
              {selectedCoupon ? selectedCoupon : "Apply"}
            </button>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          {couponDiscount && (
            <div>
              <p className="flex justify-between ">
                <span className="text-[#1D3178] text-lg font-medium">
                  Coupon Discount
                </span>
                <span className=" font-semibold text-[#15245E] text-md">
                  &#8377;{Number(couponDiscount).toFixed(2)}
                </span>
              </p>
              <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
            </div>
          )}  */}

          <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">Tax</span>{" "}
            <span className=" font-semibold text-[#15245E] text-md">&#8377;{Number(cartSummary.totalTax).toFixed(2)}</span>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">
              Shipping Charges
            </span>
            <span className=" font-semibold text-[#5CD270] text-md">
              {cartSummary.shipping === 0 ? "Free" : cartSummary.shipping}
            </span>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="flex justify-between  ">
            <span className="text-[#1D3178] text-lg font-medium">
              Total Amount
            </span>
            <span className="font-semibold text-[#15245E] text-md">
              &#8377;{cartSummary.total}
            </span>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="mt-6 flex items-center justify-center ">
            <SafePayment />{" "}
            <span className="ml-1 text-[#8A91AB] text-sm">
            Total price includes all taxes and shipping.
            </span>
          </p>
          {/* <Link
            href={
              isCheckout
                ? address.id !== null
                  ? "/cart/payment"
                  : ""
                : "/cart/checkout"
            }
          > */}
          <Button
            type="primary"
            className="mt-5 py-3 mb-8 w-full rounded-lg text-lg font-bold flex items-center justify-center"
            onClick={goToCheckout}
            loading={isLoading}
            size="large"
          >
            Proceed To Checkout
          </Button>
        </div>
    </div>
  );
}
