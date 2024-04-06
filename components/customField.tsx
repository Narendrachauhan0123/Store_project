import React, { ReactElement, ReactNode, useState } from "react"
import { FieldError, UseFormRegisterReturn } from "react-hook-form"
import Lock from "./icons/lock"

interface IField {
  title: string
  register: UseFormRegisterReturn
  errors: FieldError | undefined
  message: string | undefined
  placeholder?: string
  type?: string
  defaultValue?: any
  readonly?: boolean
  lockIcon?: boolean
  isPhone?: boolean
  children?: ReactElement
  dropdownInput?: any
  basicInput?: any
  hideLabel?: boolean
  isLogin?: boolean
  isLoginPassword?: boolean
  isTwoFields?:boolean
}

const CustomField = ({
  register,
  errors,
  title,
  message,
  placeholder,
  type,
  defaultValue,
  readonly,
  lockIcon,
  isPhone,
  children,
  dropdownInput,
  basicInput,
  hideLabel,
  isLogin,
  isLoginPassword,
  isTwoFields

}: IField) => {

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
    const input = document.querySelector('input[type="password"]') as HTMLInputElement;
    if (input) {
      input.type = showPassword ? 'password' : 'text';
    }
  };
  return (

    <>
      <label className={`${hideLabel ? "hidden" : (isLogin ? "block text-sm text-[#696F79] font-medium" : "block text-xs font-bold text-[#6C7275]")}`}>
        {title}
        <span className="text-red-500">*</span>
      </label>
      <div
        className={`relative flex items-center gap-4 py-1.5 ${isPhone ? isLogin ? "rounded-md pl-4  text-sm border border-[#8692A6] px-4 py-3" : " rounded-md border mt-1.5  border-gray-300" : ""
          } `}
      >
        {isPhone && (
          <div className="pl-2">
            <span className="top-2 pr-2 border-r border-gray-400">+91</span>
          </div>
        )}
        {basicInput && (
          <div style={{ position: 'relative', width: '100%' }}>
            <input
              placeholder={placeholder}
              type={isLoginPassword ? (showPassword ? "text" : "password") : type}
              style={{ width: isTwoFields? "98%" : "100%", outline: "none" }}
              defaultValue={defaultValue}
              readOnly={readonly}
              className={`  ${isPhone ? "" : (isLogin ? "rounded-md pl-7  text-sm border border-[#8692A6] px-4 py-3" : "rounded-md border border-[#CBCBCB] text-[#6C7275] px-4 py-1.5 ")}   `}
              {...register}
            />

            {isLoginPassword && (
              <span className="text-sm" style={{ position: 'absolute', top: '50%', right: '5%', transform: 'translateY(-50%)', cursor: 'pointer' }} onClick={() => togglePasswordVisibility()}>
                {showPassword ? 'Hide' : 'Show'}
              </span>
            )}
          </div>
        )}


        {errors && <p className="text-sm text-red-500">{message}</p>}
        {lockIcon && (
          <div className="right-4 absolute">
            <Lock className="" />
          </div>
        )}

        {dropdownInput ? children : ""}
      </div>
    </>
  )
}

export default CustomField
