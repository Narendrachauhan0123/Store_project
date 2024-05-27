"use client";

import React, { useEffect, useState } from "react";
import Button from "@components/customButton";
import { toast } from "react-toastify";
import CartBooks from "./cartBooks";
import CartPrice from "./cartPrice";
import { useAuth } from "@auth/useAuth";
import { SubmitHandler, useForm } from "react-hook-form";
import { VALIDATOR } from "@utils/constant";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { ILogin, ILoginOtp } from "@interfaces/index";
import { setAuth, setAuth as setServerAuth } from "@auth/server";
import { useRouter } from "next/navigation";
import CheckoutAddress from "@components/address/checkoutAddress";
import CustomModal from "@components/modal";
import PhoneTick from "@Icons/phoneTick";
import Cross from "@Icons/cross";

interface ILoginForm {
  phone: string;
  token: string;
}

const Checkout = ({
  setActiveTab,
  onEdit,
  onSubmit,
  addressData,
  couponData,
}: any) => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const [isOtp, setISOtp] = useState(false);

  const [mobile, setMobile] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isNumberLoading, setIsNumberLoading] = useState(false);
  const [isOtpLoading, setIsOtpLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<ILoginForm>();

  const auth = useAuth();
  // console.log(auth?.token)

  const handlePhoneLogin = async () => {
    setIsNumberLoading(true);
    try {
      const [res] = await privateApi<ILoginOtp>(
        "auth/signup/otp-phone",
        body({ phone: mobile }),
        {
          method: "POST",
        }
      );
      if (res.status == true) {
        toast.success(res.message);
        setISOtp(true);
        setIsNumberLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsNumberLoading(false);
    }
    // console.log(mobile);

    // console.log(res);
  };

  const handleLogin: SubmitHandler<ILoginForm> = async (
    formData: ILoginForm
  ) => {
    setIsOtpLoading(true)
    try {
      const [res] = await privateApi<ILogin>(
        "auth/signup/verify-phone",
        body(formData),
        {
          method: "POST",
        }
      );

      if (res.token) {
        await setServerAuth({ user: res.user, token: res.token });
        setAuth({ user: res.user, token: res.token });
        setShowModal(true);
        setIsOtpLoading(false)
      } else {
        toast.error("The Code is Invalid!");
        setIsOtpLoading(false)
      }
    } catch (error) {
      console.log(error);
      setIsOtpLoading(false)
    }
    // console.log(formData)

    // console.log(res);
  };

  useEffect(() => {
    if (showModal) {
      setTimeout(() => {
        setShowModal(false);
        window.location.reload();
      }, 5000);
    }
  }, [showModal]);

  // const handleSelectAddress = (id: any, address: any) => {
  //   if (isChecked === id) {
  //     setIsChecked(null);
  //     setSelectedAddress(null);
  //   } else {
  //     setIsChecked(id);
  //     setSelectedAddress(address);
  //   }
  // };

  return (
    <div className="lg:flex lg:flex-row gap-8">
      <div className="w-full sm:w-11/12 sm:mx-auto lg:w-3/5 px-10 py-8 bg-[#F8F8FD] lg:mb-96">
        {!auth?.token ? (
          <div>
            <h1 className="text-[#1D3178] text-2xl font-semibold">
              Contact Information
            </h1>

            <form onSubmit={handleSubmit(handleLogin)} className="mt-8">
              <div className="relative ">
                <input
                  type="tel"
                  placeholder="mobile number"
                  className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                  {...register("phone", VALIDATOR.phone)}
                  onChange={(e) => {
                    setMobile(e.target.value);
                  }}
                />
                {errors.phone && (
                  <p className="text-sm text-red-500">
                    {errors.phone?.message}
                  </p>
                )}

                <div
                  className={`absolute right-0 ${
                    errors.phone ? "bottom-7" : "bottom-2"
                  }`}
                >
                  <Button
                    type="filled"
                    buttonType="button"
                    name="Send OTP"
                    className="py-2 px-4 w-fit rounded-md font-medium flex items-center justify-center"
                    onClick={() => {
                      trigger("phone").then((isValid) => {
                        if (isValid) {
                          handlePhoneLogin();
                        }
                      });
                    }}
                    isLoading={isNumberLoading}
                  />
                </div>
              </div>

              <div className="relative mt-10">
                <input
                  type="tel"
                  placeholder="Enter OTP"
                  className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                  {...register("token", VALIDATOR.otp)}
                />

                {errors.token && (
                  <p className="text-sm text-red-500">
                    {errors.token?.message}
                  </p>
                )}

                {isOtp && (
                  <div className="absolute right-0 bottom-2">
                    <Button
                      type="filled"
                      buttonType="submit"
                      name="Verify OTP"
                      className="py-2 px-4 rounded-md font-medium flex items-center justify-center"
                      isLoading={isOtpLoading}
                    />
                  </div>
                )}
              </div>

              <label htmlFor="checkbox" className="mt-8 flex items-center">
                <input
                  type="checkbox"
                  id="checkbox"
                  checked
                  className="h-5 sm:w-5 w-10 rounded  text-white bg-[#19D16F] focus:ring-[#19D16F] "
                />
                <span className="ml-2 text-md font-medium text-[#8A91AB]">
                  Keep me up to date on news and exclusive offers
                </span>
              </label>
            </form>

            <CustomModal
              show={showModal}
              data={
                <div className=" w-full">
                  <div className="w-full">
                    <div
                      onClick={() => setShowModal(false)}
                      className="text-[#AAAAAA] cursor-pointer flex justify-end py-5 px-3"
                    >
                      <Cross height={15} width={15} />
                    </div>
                    <div className="py-10 flex justify-center w-4/12 mx-auto">
                      <div className="grid justify-items-center text-center">
                        <PhoneTick />
                        <h1 className="text-3xl text-[#575757] font-bold mt-6">
                          Phone Number Verified
                        </h1>
                        <p className="mt-3 text-lg text-[#444444]">
                          You will be redirected to the main page in few minutes
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              }
            />
          </div>
        ) : (
          <div className=""> 
            <h1 className="text-[#1D3178] text-2xl font-semibold">
              Saved Address
            </h1>

            {/* <AddressList
              addressData={addressData}
              onSubmit={onSubmit}
              onEdit={onEdit}
              isCheckout
              isCross
            /> */}
            <CheckoutAddress
              addressData={addressData}
              isCheckout
              onSubmit={onSubmit}
            />
          </div>
        )}
      </div>
      <div className="w-full sm:w-11/12 sm:mx-auto lg:w-2/5  my-10 lg:my-0">
        <div>
          <CartBooks isCheckout />
        </div>

        <div className="mt-8">
          <CartPrice
            couponData={couponData}
            setActiveTab={setActiveTab}
            isCheckout
          />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
