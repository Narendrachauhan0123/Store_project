"use client";

import { useContext, useState } from "react";
import Button from "@components/customButton";
import CustomField from "@components/customField";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { VALIDATOR } from "@utils/constant";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { ILogin } from "@interfaces/index";
import { setAuth as setServerAuth } from "@auth/server";
import { AuthContext } from "@auth/provider";
import { useSearchParams } from "next/navigation";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import Image from "next/image";

export interface ILoginForm {
  email: string;
  password: string;
}

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();

  const [auth, setAuth] = useContext(AuthContext);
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
      const [res] = await privateApi<ILogin>("auth/login", body(formData), {
        method: "POST",
      });
      await setServerAuth({ user: res.user, token: res.token });
      setAuth({ user: res.user, token: res.token });
      toast.success("Logged In successfully!");
      const redirectTo = params.get("redirect") || "";
      router.replace("/" + redirectTo);
      // router.forward()
      router.refresh();
      setIsLoading(false);
    } catch (error) {
      toast.error("Please enter a valid email address or password !!");
      setIsLoading(false);
    }
  };

  return (
    <div className=" flex items-center justify-center">
      <div className="mt-4 flex w-full lg:w-11/12 xl:w-9/12  items-center justify-center rounded-2xl shadow-xl">
        <div className="hidden md:block md:w-1/2" style={{ height: "100%" }}>
          <Image
            src="/images/login.png"
            alt="login image"
            className="w-11/12"
            width={0}
            height={0}
          />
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
                    className="w-full rounded-md font-semibold flex items-center py-2.5  justify-center"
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
