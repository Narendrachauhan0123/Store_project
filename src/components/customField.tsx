import React, { ReactElement, ReactNode, useState } from "react";
import { FieldError, RegisterOptions } from "react-hook-form";
import Lock from "../../public/icons/lock";

interface IField {
  title: string;
  field: any;
  validator: any;
  register: any;
  errors?: Record<string, any>;
  message: string | undefined;
  placeholder?: string;
  type?: string;
  defaultValue?: any;
  readonly?: boolean;
  lockIcon?: boolean;
  isPhone?: boolean;
  children?: ReactElement;
  dropdownInput?: any[];
  basicInput?: any;
  hideLabel?: boolean;
  isLogin?: boolean;
  isLoginPassword?: boolean;
  isTwoFields?: boolean;
  selectOnChange?: any;
  dropdownPlaceholder?: string;
}

const CustomField = ({
  register,
  errors,
  title,
  field,
  validator,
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
  isTwoFields,
  selectOnChange,
  dropdownPlaceholder,
}: IField) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
    const input = document.querySelector(
      'input[type="password"]',
    ) as HTMLInputElement;
    if (input) {
      input.type = showPassword ? "password" : "text";
    }
  };

  return (
    <>
      <label
        className={`${
          hideLabel
            ? "hidden"
            : isLogin
              ? "block text-sm text-[#696F79] font-medium"
              : "block text-xs font-bold text-[#6C7275]"
        }`}
      >
        {title}
        <span className="text-red-500">*</span>
      </label>
      <div
        className={`relative flex items-center gap-4 py-1.5 ${
          isPhone
            ? isLogin
              ? "rounded-md pl-4  text-sm border border-[#8692A6] px-4 py-3"
              : " rounded-md border mt-1.5  border-gray-300"
            : ""
        } `}
      >
        {isPhone && (
          <div className="pl-2">
            <span className="top-2 pr-2 text-[#6C7275] border-r border-gray-400">
              +91
            </span>
          </div>
        )}
        {basicInput && (
          <div style={{ position: "relative", width: "100%" }}>
            <input
              placeholder={placeholder}
              type={
                isLoginPassword ? (showPassword ? "text" : "password") : type
              }
              style={{ width: isTwoFields ? "98%" : "100%", outline: "none" }}
              defaultValue={defaultValue}
              readOnly={readonly}
              className={`  ${
                isPhone
                  ? "text-[#6C7275]"
                  : isLogin
                    ? "rounded-md pl-7  text-sm border border-[#8692A6] px-4 py-3"
                    : "rounded-md border border-[#CBCBCB] text-[#6C7275] px-4 py-1.5 "
              }   `}
              {...register(field, validator)}
            />

            {isLoginPassword && (
              <span
                className="text-sm"
                style={{
                  position: "absolute",
                  top: "50%",
                  right: "5%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  display: /Edge/.test(navigator.userAgent) ? "none" : "inline",
                }}
                onClick={() => togglePasswordVisibility()}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            )}

            {!isPhone && errors && errors[field]?.message && (
              <p className="text-sm text-red-500">{errors[field]?.message}</p>
            )}
          </div>
        )}

        {lockIcon && (
          <div className="right-4 absolute">
            <Lock className="" />
          </div>
        )}

        {dropdownInput && (
          <>
            <select
              style={{
                width: "100%",
                maxHeight: "10%",
                overflowY: "auto",
              }}
              className="text-[#6C7275]  rounded-md border border-gray-300 bg-white px-4 py-2  focus:border-blue-500 focus:outline-none"
              {...register(field, validator)}
              defaultValue={defaultValue}
              onChange={selectOnChange}
            >
              <option value="">{dropdownPlaceholder}</option>
              {dropdownInput.map((state: any, index: number) => (
                <option key={index} value={state.id}>
                  {state.name}
                </option>
              ))}
            </select>
          </>
        )}
      </div>

      {dropdownInput && errors && errors[field]?.message && (
        <p className="text-sm text-red-500">{errors[field]?.message}</p>
      )}
      {isPhone && errors && errors[field]?.message && (
        <p className="text-sm text-red-500">{errors[field]?.message}</p>
      )}
    </>
  );
};

export default CustomField;
