"use client";

import react, { useContext, useState } from "react";
import Button from "components/customButton";
import CustomField from "components/customField";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { VALIDATOR } from "utils/constant";
import { toast } from "react-toastify";
<<<<<<< HEAD
import { useRouter } from "next/navigation";
import api from "api/dynamic";
import { ILogin } from "interfaces";
import { setAuth as setServerAuth } from "auth/server";
import { AuthContext } from "auth/provider";
import { useSearchParams } from 'next/navigation'
=======
import { useRouter } from "next/navigation"
import api from "api/dynamic"
import { ILogin } from "interfaces"
import { getTokenFromCookies, setTokenToCookies } from "utils/helper"
import Image from "next/image"
import { setAuth } from "auth/server";
>>>>>>> 55f4720 (fixed some jira issues)


export interface ILoginForm {
  email: string;
  password: string;
}

export default function LoginForm({ onSubmit }: any) {
  const router = useRouter();
  const params = useSearchParams()

  const [auth,setAuth] = useContext(AuthContext)
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginForm>();

  const handleOnSubmit: SubmitHandler<ILoginForm> = async (
    formData: ILoginForm
  ) => {
    setIsLoading(true);
    try {
      const res = await api.post<ILogin>("auth/login", formData);
      setServerAuth({ user: res.user, token: res.token });
      setAuth({ user: res.user, token: res.token })
      toast.success("Logged In successfully!");
      const redirectTo = params.get('redirect')||""
      console.log({redirectTo})
      router.replace("/"+ redirectTo);
      // router.forward()
      router.refresh();
      setIsLoading(false);
    } catch (error) {
      console.log(error)
      toast.error("Please enter a valid email address or password !!");
      setIsLoading(false);
    }
  };

  return (
    <div className=" flex items-center justify-center">
      <div className="mt-4 flex w-full lg:w-11/12 xl:w-9/12  items-center justify-center rounded-2xl shadow-xl">
        <div className="hidden md:block md:w-1/2">
          {/* <Image src="/images/login.png" alt="login image" /> */}
          <img src="/images/login.png" alt="login image" />
        </div>

        <div className="flex  w-11/12 md:w-1/2 items-center justify-center">
          <div className=" flex w-full items-center justify-center p-4">
            <div className="w-full">
              <div>
                <h1 className="mb-4 text-2xl font-bold">Welcome Back!</h1>
                <p className="text-gray-500">
                  Continue with your mobile number to login/register!
                </p>
              </div>
              <form onSubmit={handleSubmit(handleOnSubmit)}>
                <div className="mt-12 text-[#696F79]">
                  <div className="mb-4">
                    <CustomField
                      title="Enter Email ID"
                      register={register}
                      field="email"
                      validator={VALIDATOR.email}
                      errors={errors}
                      message={errors.email?.message}
                      placeholder="Please Enter your email ID"
                      type="email"
                      basicInput
                      isLogin
                    />
                  </div>

                  <CustomField
                    title="Enter Password"
                    register={register}
                    field="password"
                    validator={VALIDATOR.password}
                    errors={errors}
                    message={errors.password?.message}
                    placeholder="Enter Password"
                    type="text"
                    basicInput
                    isLogin
                    isLoginPassword
                  />
                </div>

                <div className="mt-5">
                  <Button
                    name="Login"
                    buttonType="submit"
                    type="filled"
                    className="w-full rounded-md font-semibold flex items-center  justify-center"
                    isLoading={isLoading}
                  />
                </div>
              </form>
              <div className="mx-auto mt-3">
                <p className="text-center">
                  Not a user?{" "}
                  <Link href="/register " className="font-bold text-indigo-900">
                    Sign Up
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
