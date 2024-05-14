"use client";

import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { setAuth, setAuth as setServerAuth } from "@auth/server";
import Button from "@components/customButton";
import { ILogin, ILoginOtp } from "@interfaces/index";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

const OtpLogin = () => {
  const router = useRouter();

  const [optGenerate, setOtpGenerate] = useState(false);

  const [mobileNumber, setMobileNumber] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [otpInputs, setOtpInputs] = useState(["", "", "", ""]);
  const [otpError, setOtpError] = useState(false);

  const handleInputChange = (event: any) => {
    const value = event.target.value;
    if (/^\d{10}$/.test(value)) {
      setMobileNumber(value);
      setErrorMessage("");
    } else {
      setMobileNumber(value);
      setErrorMessage("Mobile number must be exactly 10 digits");
    }
  };

  const generateOTP = async () => {
    // console.log(mobileNumber);
    try {
      const [res] = await privateApi<ILoginOtp>(
        "auth/signup/otp-phone",
        body({ phone: mobileNumber }),
        { method: "POST" }
      );
      console.log(res);

      if (res.status == true) {
        toast.success(res.message);
        setOtpGenerate(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  

  const handleOtpInputChange = (index: any, value: any) => {
    const newOtpInputs = [...otpInputs];
    newOtpInputs[index] = value;
    setOtpInputs(newOtpInputs);
    const isValidOtp = newOtpInputs.every((otp) => /^\d{1}$/.test(otp));
    setOtpError(!isValidOtp);
  };

  const login = async () => {
    try {
      const otpNumber = otpInputs.join("");
    
      const [res] = await privateApi<ILogin>(
        "auth/signup/verify-phone",
        body({ phone: mobileNumber, token: otpNumber }),
        { method: "POST" }
      );
      console.log(res)
      if (res.token) {
        await setServerAuth({ user: res.user, token: res.token });
        setAuth({ user: res.user, token: res.token });
        toast.success(res.message);
        router.push('/')
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className=" flex items-center justify-center">
      <div className="mt-4 flex w-full lg:w-11/12 xl:w-9/12  items-center justify-center rounded-2xl shadow-xl">
        <div className="hidden md:block md:w-1/2">
          <Image
            src="/images/login.png"
            alt="login image"
            className="w-full h-[55rem]"
            width={0}
            height={0}
          />
        </div>

        <div className=" flex w-1/2 items-center justify-center">
          <div className=" w-10/12">
            <div>
              <h1 className="mb-4 text-2xl font-bold">
                Get Started with Khan Global Studies!
              </h1>
              <p className="text-gray-500">
                Continue with your mobile number to login/register
              </p>
            </div>
            <div className="mt-12">
              <label className="mb-2 block text-sm font-semibold text-gray-700 ">
                Enter Mobile No.
              </label>
              <input
                placeholder="Please enter your mobile number"
                type="text"
                style={{ width: "100%" }}
                className="mb-4 rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                value={mobileNumber}
                onChange={handleInputChange}
              />
              {errorMessage && (
                <p className="text-sm text-red-500">{errorMessage}</p>
              )}
            </div>
            {optGenerate ? (
              <div className="mt-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700 ">
                    Enter OTP
                  </label>
                  {otpInputs.map((otp, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength={1}
                      value={otp}
                      onChange={(e) =>
                        handleOtpInputChange(index, e.target.value)
                      }
                      className="focus:outline-blue mr-4 h-16 w-16 rounded-md border border-gray-300 text-center text-4xl"
                    />
                  ))}
                </div>
              </div>
            ) : (
              ""
            )}
            <div className="my-10">
              {optGenerate ? (
                <Button
                  name="Login"
                  type="filled"
                  onClick={login}
                  className="rounded-xl py-4 w-full font-semibold"
                />
              ) : (
                <Button
                  name="Generate OTP"
                  type="filled"
                  onClick={generateOTP}
                  className="rounded-xl py-4 w-full font-semibold"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpLogin;
