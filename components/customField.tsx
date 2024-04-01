import React, { ReactElement, ReactNode } from "react"
import { FieldError, UseFormRegisterReturn } from "react-hook-form"
import Lock from "./icons/lock"

interface IField {
  title: string
  register: UseFormRegisterReturn
  errors: FieldError | undefined
  message: string | undefined
  placeholder?: string
  type?: string
  defaultValue?: string
  readonly?: boolean
  lockIcon?: boolean
  isPhone?: boolean
  children?: ReactElement
  dropdownInput?: any
  basicInput?: any
  hideLabel?: boolean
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
}: IField) => {

  return (
    <>
      <label className={`${hideLabel ? "hidden" : " block text-sm font-semibold text-gray-500"}`}>
        {title}
        <span className="text-red-500">*</span>
      </label>
      <div
        className={`relative flex items-center  gap-4 py-2 ${
          isPhone ? "divide-x divide-gray-900 rounded-md border  border-gray-300" : ""
        } `}
      >
        {isPhone && (
          <div className="pl-2">
            {" "}
            <span className="top-2">+91 </span>
          </div>
        )}
        {basicInput ? (
          <input
            placeholder={placeholder}
            type={type}
            style={{ width: "98%", outline: "none" }}
            defaultValue={defaultValue}
            readOnly={readonly}
            className={`  ${isPhone ? "" : "rounded-md   border border-gray-300 px-4 py-2 "}   `}
            {...register}
          />
        ) : (
          ""
        )}
        {errors && <p className="text-sm text-red-500">{message}</p>}
        {lockIcon && (
          <div className="right-10 absolute">
            <Lock className=" text-gray-400" />
          </div>
        )}

        {dropdownInput ? children : ""}
      </div>
    </>
  )
}

export default CustomField
