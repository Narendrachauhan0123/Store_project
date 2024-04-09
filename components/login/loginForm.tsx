"use client"

import Button from "components/customButton"
import CustomField from "components/customField"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { VALIDATOR } from "utils/constant"

export interface ILoginForm {
  email: string
  password: string
}

export default function LoginForm({ onSubmit }: any) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<ILoginForm>()

  return (
    <div className=" flex items-center justify-center">
      <div className="mt-4 flex w-full lg:w-11/12 xl:w-9/12  items-center justify-center rounded-2xl shadow-xl">
        <div className="hidden md:block md:w-1/2">
          <img src="/images/login.png" alt="login image" />
        </div>

        <div className="flex  w-11/12 md:w-1/2 items-center justify-center">
          <div className=" flex w-full items-center justify-center p-4">
            <div className="w-full">
              <div>
                <h1 className="mb-4 text-2xl font-bold">Welcome Back!</h1>
                <p className="text-gray-500">Continue with your mobile number to login/register!</p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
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
                  <Button name="Login" buttonType="submit" type="filled" className="w-full rounded-md" />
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
  )
}
