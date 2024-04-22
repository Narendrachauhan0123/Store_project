"use client"

import React, { useEffect, useState } from "react"
import WishlistFill from "./icons/wishlistFill"
import WishlistEmpty from "./icons/wishlistEmpty"
import AppAlert from "./appAlert"
import useWishlistStore from "store/wishlistStore"
import api from "api/dynamic"
import { toast } from "react-toastify"
import useTokenStore from "store/token"
import { privateApi } from "api/privateApi"
import { body } from "api/request"

interface IAddWishlist {
  product_id: number
  apiData: any
  book:any
  reload: () => void
}

const WishlistFunctionality = ({ product_id, apiData, reload, book }: IAddWishlist) => {

  const {token} = useTokenStore.getState()

  const {
    wishlistBooks,
    addToWishlist,
    removeFromWishlist,
    wishlistPending,
    setWishlistPendingItem,
    removeWishlistFromPending,
  } = useWishlistStore()

  const handleWishlistAction = async (id: number) => {
    console.log(id)
    if (token) {
      try {
        const existingWishlistItem = apiData.find((wishlist: any) => wishlist.id === id)
        console.log(existingWishlistItem)
        if (existingWishlistItem) {
          await privateApi("frontend/wishlist/toggle", body({ product_id: id, toggle: false }), {method:'POST'})
          toast.success("Book removed from wishlist")
        } else {
          await privateApi("frontend/wishlist/toggle", body({ product_id: id, toggle: true }), {method:'POST'})
          toast.success("Book added to wishlist")
        }
        reload()
        console.log(apiData)
      } catch (error: any) {
        console.error("Error adding item to cart:", error.message)
        toast.error("something went wrong")
      }
    } else {
      const isBookInWishlist = wishlistBooks.some((wishlistBook) => wishlistBook.id === id)
      if (isBookInWishlist) {
        removeFromWishlist(id)
        removeWishlistFromPending(id)
        toast.success("Book removed from wishlist")
      } else {
        console.log(id)
        addToWishlist(book)
        setWishlistPendingItem(id)
        toast.success("Book added to wishlist")
      }
    }
console.log(wishlistBooks)

  }


  return (
    <>
      <div className="cursor-pointer" onClick={() => handleWishlistAction(product_id)}>
        {token ? (
          apiData?.some((wishlist: any) => wishlist.id === product_id) ? (
            <WishlistFill />
          ) : (
            <WishlistEmpty />
          )
        ) : wishlistBooks.some((wishlist) => wishlist.id === product_id) ? (
          <WishlistFill />
        ) : (
          <WishlistEmpty />
        )}
      </div>

    </>
  )
}

export default WishlistFunctionality
