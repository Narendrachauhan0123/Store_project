"use client"

import React, { ReactElement, useState } from "react"
import AppAlert from "./appAlert"
import { useRouter } from "next/navigation"
import Button from "./customButton"
import useCartStore from "store/bookStore"

interface ICartItem {
  id: number
  quantity?: number
  data: any
  buttonName: string
  icon?: ReactElement
  className?: string
  buyNow?: boolean
  buttonType: string
  isOnClick?: boolean
  notClickable?: boolean
}

const CartFunctionality = ({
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
  const router = useRouter()


  const [showAlert, setShowAlert] = useState(false)

  const { addToCart } = useCartStore((state: any) => state)

  const handleAddToCart = async () => {
    addToCart(data)
    setShowAlert(true)
    if (buyNow) {
      router.push("/cart")
    }
    localStorage.setItem("ACTIVE_TAB", "1")
  }
  const handleCloseAlert = () => {
    setShowAlert(false)
  }

  return (
    <>
      <Button
        notClickable={notClickable}
        type={buttonType}
        name={buttonName}
        icon={icon}
        onClick={isOnClick ? handleAddToCart : undefined}
        className={className}
      />

      <AppAlert show={showAlert} onClose={handleCloseAlert} message="Item added to cart" />
    </>
  )
}

export default CartFunctionality
