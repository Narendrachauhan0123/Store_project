"use client"

import React, { useEffect, useState } from "react"
import WishlistFill from "./icons/wishlistFill"
import WishlistEmpty from "./icons/wishlistEmpty"
import AppAlert from "./appAlert"
import useWishlistStore from "store/wishlistStore"
import api from "api/dynamic"

interface IAddWishlist {
  product_id: number
  apiData: any
  reload: () => void
}

const WishlistFunctionality = ({ product_id, apiData, reload }: IAddWishlist) => {
  const [token, setToken] = useState("")
  useEffect(() => {
    const item = localStorage.getItem("token")
    if (item !== null) {
      setToken(item)
    }
  }, [])

  const [addAlert, setAppAlert] = useState({ add: false, remove: false })

  const {
    wishlistBooks,
    addToWishlist,
    removeFromWishlist,
    wishlistPending,
    setWishlistPendingItem,
    removeWishlistFromPending,
  } = useWishlistStore()

  const handleWishlistAction = async (id: number) => {
    if (token) {
      try {
        const existingWishlistItem = apiData.find((wishlist: any) => wishlist.id === id)
        if (existingWishlistItem) {
          await api.post("frontend/wishlist/toggle", { product_id: id, toggle: false })
          setAppAlert({ add: false, remove: true })
        } else {
          await api.post("frontend/wishlist/toggle", { product_id: id, toggle: true })
          setAppAlert({ add: true, remove: false })
        }
        reload()
        console.log(apiData)
      } catch (error: any) {
        console.error("Error adding item to cart:", error.message)
      }
    } else {
      const isBookInWishlist = wishlistBooks.some((wishlistBook) => wishlistBook.id === id)
      if (isBookInWishlist) {
        removeFromWishlist(id)
        removeWishlistFromPending(id)
        setAppAlert({ add: false, remove: true })
      } else {
        addToWishlist(Array(id))
        setWishlistPendingItem(id)
        setAppAlert({ add: true, remove: false })
      }
    }

  }

  const handleCloseAlert = () => {
    setAppAlert({ add: false, remove: false })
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

      <AppAlert show={addAlert.add} onClose={handleCloseAlert} message="Item Added to Wishlist" />
      <AppAlert show={addAlert.remove} onClose={handleCloseAlert} message="Item Removed From Wishlist" />
    </>
  )
}

export default WishlistFunctionality
