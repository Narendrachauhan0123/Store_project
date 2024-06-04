"use client";

import React, { ReactElement } from "react";
import { useRouter } from "next/navigation";
import Button from "@components/customButton";
import useCartStore from "@store/cartStore";
import { toast } from "react-toastify";
import { IProduct } from "@interfaces/Product";
import { generateCartItem } from "@utils/generate-cart-item";

interface IProps {
  id: number;
  quantity: number;
  data: IProduct;
  buttonName: string;
  icon?: ReactElement;
  className?: string;
  buyNow?: boolean;
  buttonType: string;
  isOnClick?: boolean;
  notClickable?: boolean;
}

const CartFunctionality = ({
  quantity,
  buttonName,
  icon,
  data,
  className,
  buyNow = false,
  buttonType,
  isOnClick,
  notClickable,
}: IProps) => {
  const router = useRouter();

  const { addToCart } = useCartStore((state: any) => state);

  const handleAddToCart = async () => {
    const item = generateCartItem(data, quantity);
    console.log(item);
    // addToCart(item, quantity);
    // if (buyNow) {
    //   router.push("/cart");
    //   toast.success("Book added to cart");
    // }else{
    //   toast.success("Book added to cart");
    // }
    // localStorage.setItem("ACTIVE_TAB", "1");
  };

  return (
    <Button
      notClickable={notClickable}
      type={buttonType}
      name={buttonName}
      icon={icon}
      onClick={isOnClick ? handleAddToCart : undefined}
      className={className}
    />
  );
};

export default CartFunctionality;
