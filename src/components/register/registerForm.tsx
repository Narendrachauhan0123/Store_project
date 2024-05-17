"use client";

import Button from "@components/customButton";
import CustomField from "@components/customField";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { VALIDATOR } from "@utils/constant";
import { toast } from "react-toastify";
import { IRegister } from "@interfaces/index";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";

export interface IRegisterForm {
  name: string;
  email: string;
  phone: string;
  password: string;
  country_code: string;
}

const RegisterForm = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<IRegisterForm>();

  const handleOnSubmit: SubmitHandler<IRegisterForm> = async (
    formData: IRegisterForm,
  ) => {
    setIsLoading(true);
    try {
      const payload = { ...formData, country_code: "+91" };
      const [res] = await privateApi<IRegister>(
        "auth/signup/register",
        body(payload),
        { method: "POST" },
      );
      if (res?.status == true) {
        toast.success("Registered successfully!");
        router.push("/login");
        setIsLoading(false);
      }
    } catch (error: any) {
      // if(res?.message == "The email has already been taken."){
      //   toast.error("This email is already registered")
      //   setIsLoading(false)
      // }
      // if(res?.message == "The phone has already been taken."){
      //   toast.error("This phone number is already registered")
      //   setIsLoading(false)
      // }
      // if(res?.message == "The email has already been taken. (and 1 more error)"){
      //   toast.error("The email id and phone number are already registered")
      //   setIsLoading(false)
      // }
      console.log(error);
      toast.error("something went wrong");
      setIsLoading(false);
    }
  };

  return (
    <div className=" flex items-center justify-center">
      <div className="mt-4 flex md:h-11/12 lg:h-3/4 w-full lg:w-11/12 xl:w-9/12 items-center justify-center rounded-2xl shadow-xl">
        <div className="hidden md:block md:w-1/2">
          {/* <img src="/images/signup.svg" alt="login image" /> */}
        </div>

        <div className="h-fit! flex  w-11/12  md:w-1/2 items-center justify-center ">
          <div className="flex items-center w-full  justify-center p-4">
            <div className="  w-full  ">
              <div className=" ">
                <div>
                  <h1 className="md:pt-4 lg:pt-0 mb-4 md:lg-1 lg:mb-4 text-lg md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-bold">
                    Get Started with Khan Global Studies!
                  </h1>
                  <p className="text-gray-500">
                    Continue with your mobile number to login/register
                  </p>
                </div>
                <form onSubmit={handleSubmit(handleOnSubmit)}>
                  <div className=" mt-8 md:mt-4 lg:mt-10 ">
                    <div className="mb-2 md:flex" style={{ width: "100%" }}>
                      <div className="md:w-1/2">
                        <CustomField
                          title="NAME"
                          register={register}
                          field="name"
                          validator={VALIDATOR.name}
                          errors={errors}
                          message={errors.name?.message}
                          placeholder="Name"
                          type="text"
                          basicInput
                          isLogin
                          isTwoFields
                        />
                      </div>

                      <div className="md:w-1/2">
                        <CustomField
                          title="EMAIL"
                          register={register}
                          field="email"
                          validator={VALIDATOR.email}
                          errors={errors}
                          message={errors.email?.message}
                          placeholder="Your Email"
                          type="email"
                          basicInput
                          isLogin
                        />
                      </div>
                    </div>

                    <div className="mb-4" style={{ width: "100%" }}>
                      <div className="w-full">
                        <CustomField
                          title="PHONE NUMBER"
                          register={register}
                          field="phone"
                          validator={VALIDATOR.phone}
                          errors={errors}
                          message={errors.phone?.message}
                          placeholder="Phone Number"
                          type="number"
                          isPhone
                          basicInput
                          isLogin
                        />
                      </div>
                    </div>
                    <div style={{ width: "100%" }}>
                      <CustomField
                        title="PASSWORD"
                        register={register}
                        field="password"
                        validator={VALIDATOR.password}
                        errors={errors}
                        message={errors.password?.message}
                        placeholder="Password"
                        type="password"
                        basicInput
                        isLogin
                        isLoginPassword
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <Button
                      type="filled"
                      name="Sign Up"
                      className="w-full rounded-md flex items-center font-semibold justify-center"
                      isLoading={isLoading}
                    />
                  </div>
                </form>

                <div className="mx-auto mt-3">
                  <p className="text-center">
                    Have a current account?{" "}
                    <Link href="/login" className="font-bold text-indigo-900">
                      Login
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
