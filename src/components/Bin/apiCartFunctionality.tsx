"use client";

import React, { ReactElement, useEffect, useState } from "react";
import useCartStore from "@store/cartStore";
import { useRouter } from "next/navigation";
import Button from "@components/customButton";
import AppAlert from "@components/appAlert";

interface ICartItem {
  id: number;
  quantity?: number;
  data: any;
  buttonName: string;
  icon?: ReactElement;
  className?: string;
  buyNow?: boolean;
  buttonType: string;
  isOnClick?: boolean;
  notClickable?: boolean;
}

const CartFunctionalityBin = ({
  id,
  quantity,
  buttonName,
  icon,
  data,
  className,
  buyNow = false,
  buttonType,
  isOnClick,
  notClickable,
}: ICartItem) => {
  const router = useRouter();

  const [showAlert, setShowAlert] = useState(false);

  // const [token, setToken] = useState("")
  // useEffect(() => {
  //   const item = localStorage.getItem("token")
  //   if (item !== null) {
  //     setToken(item)
  //   }
  // }, [])

  const { addToCart, setPendingItem } = useCartStore((state: any) => state);
  // const { addQuantityToCart } = useApiCartStore((state: any) => state)

  // const handleAddToCart = async () => {
  //   if (token) {
  //     try {
  //       addQuantityToCart(data)
  //       const res = await api.post(`cart/${id}`, {
  //         quantity: quantity,
  //       })
  //       console.log(res)

  //       if (res.status === 200 || 201) {
  //         setShowAlert(true)

  //         if (buyNow) {
  //           router.push("/cart")
  //         }
  //       } else {
  //         console.error("Error adding item to cart:", res.statusText)
  //       }
  //     } catch (error: any) {
  //       console.error("Error adding item to cart:", error.message)
  //     }
  //   } else {
  //     const cartItems = Array.from({ length: quantity }).map(() => data)
  //     addToCart(cartItems)
  //     setPendingItem(id)
  //     setShowAlert(true)
  //     if (buyNow) {
  //       router.push("/cart")
  //     }
  //   }
  // }

  const handleAddToCart = async () => {
    // const cartItems = Array.from({ length: quantity }).map(() => data)
    // addToCart(cartItems)
    addToCart(data);
    // setPendingItem(id)
    setShowAlert(true);
    if (buyNow) {
      router.push("/cart");
    }
    localStorage.setItem("ACTIVE_TAB", "1");
  };
  const handleCloseAlert = () => {
    setShowAlert(false);
  };

  return (
    <>
      <Button
        notClickable={notClickable}
        type={buttonType}
        name={buttonName}
        icon={icon}
        onClick={() => (isOnClick ? handleAddToCart : null)}
        className={className}
      />

      <AppAlert
        show={showAlert}
        onClose={handleCloseAlert}
        message="Item added to cart"
      />
    </>
  );
};

export default CartFunctionalityBin;
