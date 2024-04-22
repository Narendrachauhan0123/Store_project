"use client";

import api from "api/dynamic";
import { privateApi } from "api/privateApi";
import { body } from "api/request";
import Button from "components/customButton";
import Cross from "components/icons/cross";
import SafePayment from "components/icons/safePayment";
import { ICoupenData } from "interfaces";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import useCartStore from "store/bookStore";
import useOrderStore from "store/order";
import useTokenStore from "store/token";

export default function CartPrice({ setActiveTab, coupenData }: any) {
  const [inputValue, setInputValue] = useState("");
  const [applyCoupen, setApplyCoupen] = useState(false);
  const [coupenDiscount, setCoupenDiscount] = useState<number | null>(null);
  const [selectedCoupon, setSelectedCoupon] = useState<string>("");

  const { token } = useTokenStore();

  const router = useRouter();

  const { books } = useCartStore((state: any) => state);

  const { addAmountDetail } = useOrderStore((state: any) => state);

  useEffect(() => {
    const getCoupon = localStorage.getItem("COUPEN");
    if (getCoupon) {
      const coupen = JSON.parse(getCoupon);
      setSelectedCoupon(coupen.code);
      setCoupenDiscount(coupen.discount);
    }
  }, []);

  const handleCoupen = async () => {
    try {
      console.log(selectedCoupon);
      const [res] = await privateApi<ICoupenData>(
        "frontend/coupon/coupon-checking",
        body({ total: bookstotal, code: selectedCoupon }), {method:'POST'}
      );
      console.log(res.data);
      setCoupenDiscount(res.data.discount);
      setApplyCoupen(false);
      localStorage.setItem("COUPEN", JSON.stringify(res.data));
      toast.success("Coupon Applied to Cart");
    } catch (error) {
      console.log(error);
      setCoupenDiscount(null);
      setApplyCoupen(false);
      localStorage.setItem("COUPEN", "s");
      toast.error("No Coupon Applied!");
    }
  };

  const handleCheckCoupen = () => {
    const foundCoupon = coupenData.data.find(
      (coupon: any) => coupon.code === inputValue
    );
    console.log(foundCoupon?.code);
    if (foundCoupon) {
      setSelectedCoupon(foundCoupon.code);
      toast.success("Coupon Selected");
    } else {
      toast.error("No Such Coupon Code Exists!");
    }
  };

  const bookstotal = books
    .reduce(
      (sum: any, item: any) =>
        sum + (item.quantity || 1) * Number(item.mrp_price),
      0
    )
    .toFixed(2);

  const discount = books
    .reduce((sum: number, item: any) => {
      return (
        sum +
        (item.quantity || 1) *
          (Number(item.mrp_price) -
            Number(item.selling_price?.replace(/[^\d.-]/g, "")))
      );
    }, 0)
    .toFixed(2);
  const tax = 0;
  const shipping_charges = 0;

  const total = (
    bookstotal -
    discount -
    (coupenDiscount !== null ? coupenDiscount : 0) +
    tax +
    shipping_charges
  ).toFixed(2);

  const handlePlaceOrder = () => {
    if (token) {
      const items = {
        subtotal: bookstotal,
        discount: discount,
        tax: tax,
        shipping_charge: shipping_charges,
        total: total,
      };
      addAmountDetail(items);
      setActiveTab(2);
    } else {
      router.push("/login");
    }
  };

  const couponPanelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        couponPanelRef.current &&
        !couponPanelRef.current.contains(event.target as Node)
      ) {
        setApplyCoupen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  // console.log(coupenData);

  return (
    <div className="xl:-5/12 relative h-full w-full mx-auto sm:w-11/12 lg:w-5/12">
      <div>
        <div className="mt-7 flex justify-center font-semibold text-gray-600">
          <p>Cart Summary</p>
        </div>
        <div className="mb-12 ml-2 mr-2 mt-2.5 rounded-lg bg-gray-50 px-9 pb-12 pt-3 lg:mr-2 xl:mr-10">
          <div className="mt-4 divide-y rounded-lg bg-white p-4 ">
            <div>
              <p className="flex justify-between pb-4 text-gray-600">
                Total Price{" "}
                <span className="font-bold text-black">
                  &#8377;{bookstotal}
                </span>
              </p>
              <p className="flex justify-between pb-4 text-gray-600">
                Discount Code{" "}
                <button
                  onClick={() => setApplyCoupen(true)}
                  className=" text-blue-500"
                >
                  {selectedCoupon ? selectedCoupon : "Apply"}
                </button>
              </p>
              {coupenDiscount && (
                <p className="flex justify-between pb-4 text-gray-600">
                  Coupon Discount{" "}
                  <span className=" text-black">
                    &#8377;{Number(coupenDiscount).toFixed(2)}
                  </span>
                </p>
              )}

              <p className="flex justify-between pb-4 text-gray-600">
                Discount to amount{" "}
                <span className=" text-black">&#8377;{discount}</span>
              </p>
              <p className="flex justify-between pb-4 text-gray-600">
                Tax <span className=" text-black">{tax}</span>
              </p>
              <p className="flex justify-between pb-4 text-gray-600">
                Shipping Charges{" "}
                <span className=" text-black">
                  {shipping_charges === 0 ? "Free" : shipping_charges}
                </span>
              </p>
            </div>
            <p className="flex justify-between pb-3 pt-6 font-bold">
              Total Amount<span>&#8377;{total}</span>
            </p>
          </div>
          <p className="mt-4 flex items-center justify-center text-gray-700">
            <SafePayment /> Safe and secure payments
          </p>
          <Button
            name="Place Order"
            type="filled"
            className="mt-5 w-full rounded-lg text-lg font-semibold"
            onClick={handlePlaceOrder}
          />
        </div>
      </div>

      {applyCoupen && (
        <div
          ref={couponPanelRef}
          className="absolute !h-full left-0 right-0 top-16 mx-auto w-full transition-transform sm:w-7/12 md:w-1/2 lg:w-10/12"
        >
          <div
            style={{ height: "80%" }}
            className=" rounded-xl border border-indigo-800 bg-white  pb-10"
          >
            <div className="px-4 py-2 flex  items-center justify-between ">
              <h1 className=" flex items-center text-lg ">Apply Coupon</h1>
              <div className="cursor-pointer">
                <Cross
                  height={10}
                  width={10}
                  onClick={() => setApplyCoupen(false)}
                />
              </div>
            </div>
            <hr className=" border-t border-gray-300" />

            <div className=" mt-4 mx-4 relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter Coupon Code"
                className=" w-full rounded-lg border p-2"
              />
              <button
                onClick={handleCheckCoupen}
                className="absolute  end-0   rounded-br-lg rounded-tr-lg border  bg-blue-500 px-4 py-2 text-white"
              >
                Check
              </button>
            </div>
            {coupenData?.data?.map((data: any, index: number) => (
              <div
                key={index}
                className="mx-4 relative mt-4 rounded-xl bg-blue-50 px-4 py-3"
              >
                <label className="flex ">
                  <div>
                    <input
                      type="checkbox"
                      checked={selectedCoupon === data.code}
                      onChange={() =>
                        setSelectedCoupon((prevState) =>
                          prevState === data.code ? null : data.code
                        )
                      }
                      className="mr-2 "
                    />
                  </div>
                  <div>
                    <p className="border border-dashed w-fit py-1 px-4 text-indigo-800 border-indigo-800 font-semibold">
                      {data.code}
                    </p>
                    <p>
                      <span className="font-bold ">Expiry Date : </span>
                      {data.end_date}
                    </p>
                  </div>
                </label>
              </div>
            ))}
            <button
              onClick={handleCoupen}
              className="affect-button py-2 px-8 font-semibold mt-4 rounded flex mx-auto justify-center text-center  bg-indigo-900  text-white "
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
