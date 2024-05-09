"use client";

import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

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
    setOtpGenerate(true);

    try {
      const res = await privateApi(
        "auth/signup/otp-phone",
        body({ phone: Number(mobileNumber) }),
        { method: "POST" }
      );
      //   console.log(res)
      //   if (res.status == 200 || 201) {
      //     setOtpGenerate(true)
      //   }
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
      const otpNumber = Number(otpInputs.join(""));
      const res = await privateApi(
        "auth/signup/verify-phone",
        body({ phone: Number(mobileNumber), otp: otpNumber }),
        { method: "POST" }
      );
      //   if (res.status == 200 || 201) {
      //     setOtpGenerate(false);
      //     router.push("/");
      //   }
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
                <button
                  className="w-full rounded-xl bg-indigo-900 py-4 font-semibold text-white cursor-pointer"
                  onClick={login}
                  disabled={otpError}
                >
                  Sign Up
                </button>
              ) : (
                <button
                  className="w-full rounded-xl bg-indigo-900 py-4 font-semibold text-white cursor-pointer"
                  onClick={generateOTP}
                >
                  Generate OTP
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpLogin;
