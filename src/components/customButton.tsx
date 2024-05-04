import React, { ReactElement } from "react";
import NewLoader from "@components/new-loader";

interface IButton {
  name: string;
  icon?: ReactElement;
  type: string | undefined;
  className?: string;
  onClick?: any;
  buttonType?: any;
  notClickable?: boolean;
  isLoading?: boolean;
}

const Button = ({
  name,
  type,
  icon,
  buttonType,
  className,
  onClick,
  notClickable,
  isLoading,
}: IButton) => {
  return (
    <>
      {type === "filled" && (
        <button
          onClick={onClick}
          type={buttonType}
          className={`${
            notClickable ? "" : "affect-button hover:bg-indigo-900 "
          } cart-button  bg-[#2E3192]   text-white ${className} `}
        >
          {name}{" "}
          {isLoading && (
            <div className="ml-2">
              <NewLoader />
            </div>
          )}
        </button>
      )}
      {type === "empty" && (
        <button
          onClick={onClick}
          // className={`affect-button cart-inline cart-button border border-indigo-800  font-bold text-indigo-800 ${className}`}
          className={` border border-indigo-800  font-bold text-indigo-800 ${className}`}

        >
          {icon}
          {name}
        </button>
      )}
      {type === "cart" && (
        <button
          onClick={onClick}
          className={` affect-button mx-auto  border p-2 rounded-xl   custom-cart-button-border mt-4  md:mt-0  lg:mx-auto  lg:mt-4  xl:mt-0 ${className} `}
        >
          {name}
        </button>
      )}
      {type === "fail-success" && (
        <button
          onClick={onClick}
          className={`affect-button mt-5 rounded-lg px-10 py-1 text-xl text-white ${className} `}
        >
          {name}
        </button>
      )}
    </>
  );
};

export default Button;
