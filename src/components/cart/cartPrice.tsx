"use client";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import Button from "@components/customButton";
import { Cross, SafePayment } from "@Icons/index";
import { ICouponData } from "@interfaces/index";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import useCartStore from "@store/bookStore";
import useOrderStore from "@store/order";
import useTokenStore from "@store/token";

export default function CartPrice({
  setActiveTab,
  couponData,
  isCheckout,
}: any) {
  const [inputValue, setInputValue] = useState("");
  const [applyCoupon, setApplyCoupon] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState<number | null>(null);
  const [selectedCoupon, setSelectedCoupon] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const { token } = useTokenStore();

  const router = useRouter();

  const { books } = useCartStore((state: any) => state);

  const { addAmountDetail } = useOrderStore((state: any) => state);

  useEffect(() => {
    const getCoupon = localStorage.getItem("COUPEN");
    if (getCoupon) {
      const coupon = JSON.parse(getCoupon);
      setSelectedCoupon(coupon.code);
      setCouponDiscount(coupon.discount);
    }
  }, []);

  const handleCoupon = async () => {
    try {
      const [res] = await privateApi<ICouponData>(
        "frontend/coupon/coupon-checking",
        body({ total: totalMRP, code: selectedCoupon }),
        { method: "POST" }
      );
      setCouponDiscount(res.data.discount);
      setApplyCoupon(false);
      localStorage.setItem("COUPEN", JSON.stringify(res.data));
      toast.success("Coupon Applied to Cart");
    } catch (error) {
      console.log(error);
      setCouponDiscount(null);
      setApplyCoupon(false);
      localStorage.setItem("COUPEN", "s");
      toast.error("No Coupon Applied!");
    }
  };

  const handleCheckCoupon = () => {
    const foundCoupon = couponData.data.find(
      (coupon: any) => coupon.code === inputValue
    );
    if (foundCoupon) {
      setSelectedCoupon(foundCoupon.code);
      toast.success("Coupon Selected");
    } else {
      toast.error("No Such Coupon Code Exists!");
    }
  };

  const totalMRP = books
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
    totalMRP -
    discount -
    (couponDiscount !== null ? couponDiscount : 0) +
    tax +
    shipping_charges
  ).toFixed(2);

  useEffect(() => {
    console.log("isLoading state changed:", isLoading);
  }, [isLoading]);

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    try {
      setTimeout(async () => {
        const items = {
          subtotal: totalMRP,
          discount: discount,
          tax: tax,
          shipping_charge: shipping_charges,
          total: total,
        };
        addAmountDetail(items);
        setIsLoading(false);
        router.push("/cart/checkout");
      }, 1000);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const handleAddress = () => {
    // console.log("add");
    if (address.id !== null) {
    }
  };

  const couponPanelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        couponPanelRef.current &&
        !couponPanelRef.current.contains(event.target as Node)
      ) {
        setApplyCoupon(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const { address } = useOrderStore((state: any) => state);

  return (
    <div className="  relative ">
      <div>
        {!isCheckout && (
          <div className=" text-[#1D3178] text-xl font-semibold text-center">
            <p>Cart Totals</p>
          </div>
        )}
        <div
          className={`px-8 bg-[#F4F4FC] mt-8 pt-8 rounded-md ${
            isCheckout ? "w-full" : "w-full"
          } `}
        >
          <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">
              Total MRP
            </span>
            <span className="font-semibold text-[#15245E] text-md">
              &#8377;{totalMRP}
            </span>
          </p>

          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">
              Discount on MRP
            </span>
            <span className="font-semibold text-[#15245E] text-md">
              &#8377;{discount}
            </span>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="flex justify-between ">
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
          )}

          <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">Tax</span>{" "}
            <span className=" font-semibold text-[#15245E] text-md">{tax}</span>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="flex justify-between ">
            <span className="text-[#1D3178] text-lg font-medium">
              Shipping Charges
            </span>
            <span className=" font-semibold text-[#15245E] text-md">
              {shipping_charges === 0 ? "Free" : shipping_charges}
            </span>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="flex justify-between  ">
            <span className="text-[#1D3178] text-lg font-medium">
              Total Amount
            </span>
            <span className="font-semibold text-[#15245E] text-md">
              &#8377;{total}
            </span>
          </p>
          <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
          <p className="mt-6 flex items-center justify-center ">
            <SafePayment />{" "}
            <span className="ml-1 text-[#8A91AB] text-sm">
              Shipping & taxes calculated at checkout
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
            name="Proceed To Checkout"
            type="filled"
            className="mt-5 py-3 mb-8 w-full rounded-lg text-lg font-bold flex items-center justify-center"
            onClick={isCheckout ? handleAddress : handlePlaceOrder}
            isLoading={isLoading}
          />
          {/* </Link> */}
        </div>
      </div>

      {applyCoupon && (
        <div
          ref={couponPanelRef}
          className="absolute !h-full left-0 right-0 top-16 mx-auto w-10/12 transition-transform "
        >
          <div
            style={{ height: "80%" }}
            className=" rounded-xl border border-indigo-800 bg-white  pb-10"
          >
            <div className="px-4 py-2 flex  items-center justify-between ">
              <h1 className=" flex items-center text-lg ">Apply Coupon</h1>
              <div
                className="cursor-pointer"
                onClick={() => setApplyCoupon(false)}
              >
                <Cross height={10} width={10} />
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
                onClick={handleCheckCoupon}
                className="absolute  end-0   rounded-br-lg rounded-tr-lg border  bg-blue-500 px-4 py-2 text-white"
              >
                Check
              </button>
            </div>
            {couponData?.data?.map((data: any, index: number) => (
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
              onClick={handleCoupon}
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
