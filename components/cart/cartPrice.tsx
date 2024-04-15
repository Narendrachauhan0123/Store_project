"use client"

import api from "api/dynamic"
import Button from "components/customButton"
import Cross from "components/icons/cross"
import SafePayment from "components/icons/safePayment"
import {  ICoupenData } from "interfaces"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import useCartStore from "store/bookStore"
import useOrderStore from "store/order"
import useTokenStore from "store/token"

export default function CartPrice({ setActiveTab, coupenData }: any) {
  const [inputValue, setInputValue] = useState("")
  const [applyCoupen, setApplyCoupen] = useState(false)
  const [coupenDiscount, setCoupenDiscount] = useState<number | null>(null)

  const { token } = useTokenStore()

  const router = useRouter()

  const { books } = useCartStore((state: any) => state)

  const { addAmountDetail } = useOrderStore((state: any) => state)

  useEffect(() => {
    const coupon = localStorage.getItem("COUPEN")
    if (coupon !== null) {
      setInputValue(coupon)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("COUPEN", inputValue)
  }, [inputValue])

  const handleCoupen = async () => {
    try {
      const res = await api.post<ICoupenData>("frontend/coupon/coupon-checking", { total: bookstotal, code: inputValue })
      console.log(res.data)
        setCoupenDiscount(res.data.discount)
        setApplyCoupen(false)
    } catch (error) {
      console.log(error)
    }
  }

  const bookstotal = books
    .reduce((sum: any, item: any) => sum + (item.quantity || 1) * Number(item.mrp_price), 0)
    .toFixed(2)

  const discount = books
    .reduce((sum: number, item: any) => {
      return sum + (item.quantity || 1) * (Number(item.mrp_price) - Number(item.selling_price?.replace(/[^\d.-]/g, "")))
    }, 0)
    .toFixed(2)
  const tax = 0
  const shipping_charges = 0

  const total = (
    bookstotal -
    discount -
    (coupenDiscount !== null ? coupenDiscount : 0) +
    tax +
    shipping_charges
  ).toFixed(2)

  const handlePlaceOrder = () => {
    if (token) {
      const items = {
        subtotal: bookstotal,
        discount: discount,
        tax: tax,
        shipping_charge: shipping_charges,
        total: total,
      }
      addAmountDetail(items)
      setActiveTab(2)
    } else {
      router.push("/login")
    }
  }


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
                Total Price <span className="font-bold text-black">&#8377;{bookstotal}</span>
              </p>
              <p className="flex justify-between pb-4 text-gray-600">
                Discount Code{" "}
                <button onClick={() => setApplyCoupen(true)} className=" text-blue-500">
                  {inputValue ? inputValue : "Apply"}
                </button>
              </p>
              {coupenDiscount && (
                <p className="flex justify-between pb-4 text-gray-600">
                  Coupen Discount <span className=" text-black">&#8377;{Number(coupenDiscount).toFixed(2)}</span>
                </p>
              )}

              <p className="flex justify-between pb-4 text-gray-600">
                Discount to amount <span className=" text-black">&#8377;{discount}</span>
              </p>
              <p className="flex justify-between pb-4 text-gray-600">
                Tax <span className=" text-black">{tax}</span>
              </p>
              <p className="flex justify-between pb-4 text-gray-600">
                Shipping Charges{" "}
                <span className=" text-black">{shipping_charges === 0 ? "Free" : shipping_charges}</span>
              </p>
            </div>
            <p className="flex justify-between pb-3 pt-6 font-bold">
              Total <span>&#8377;{total}</span>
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
      <div className="absolute left-0 right-0 top-16 mx-auto w-full transition-transform sm:w-7/12 md:w-1/2 lg:w-10/12">
        {applyCoupen && (
          <div className="rounded-xl border border-indigo-800 bg-white px-4 py-2 pb-10">
            <div className="mb-4 flex  items-center justify-between ">
              <h1 className=" flex items-center text-xl ">Coupen Code</h1>
              <div className="cursor-pointer">
                <Cross height={10} width={10} onClick={() => setApplyCoupen(false)} />
              </div>
            </div>
            <hr className="my-4 border-t border-gray-300" />

            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter value"
                className=" w-full rounded-lg border p-2"
              />
              <button
                onClick={handleCoupen}
                className="absolute  end-0   rounded-br-lg rounded-tr-lg border  bg-blue-500 px-4 py-2 text-white"
              >
                Apply
              </button>
            </div>
            {coupenData?.data?.map((data: any,index:number) => (
              <div key={index} className="relative mt-4 rounded-xl bg-blue-50 px-4 py-3">
                <div className="mb-6">
                  <p>
                    <span className="font-bold ">Code : </span>
                    {data.code}
                  </p>
                  <p>
                    <span className="font-bold ">Start Date : </span>
                    {data.start_date}
                  </p>
                  <p>
                    <span className="font-bold ">End Date : </span>
                    {data.end_date}
                  </p>
                </div>
                <button
                  onClick={() => setInputValue(data.code)}
                  className="absolute bottom-0.5 end-0  rounded-br-xl rounded-tl-xl bg-indigo-900 px-3 py-1.5 text-white"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
