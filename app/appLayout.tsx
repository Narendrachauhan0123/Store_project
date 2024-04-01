"use client"

import React, { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

import useCartStore from "store/bookStore"
import useWishlistStore from "store/wishlistStore"
import useApiCartStore from "store/cartStore"
import useOrderStore from "store/order"
import api from "api/dynamic"
import useTokenStore from "store/token"
import Footer from "components/common/Footer"
import Header from "components/common/Header"

export default function AppLayout({ children, tokenValue }: any) {
  useEffect(() => {
    const { token, addToken } = useTokenStore.getState()
    if (!token) {
      addToken(tokenValue)
    }
  }, [tokenValue])

  useEffect(() => {
    useCartStore.persist.rehydrate()
    useWishlistStore.persist.rehydrate()
    useApiCartStore.persist.rehydrate()
    useOrderStore.persist.rehydrate()
    useTokenStore.persist.rehydrate()
    const { wishlistPending, removeWishlistFromPending } = useWishlistStore.getState()
    const { token } = useTokenStore.getState()
   

    // const fetchCartData = async () => {
    //   if (token && pending.length) {
    //     pending.forEach(async (id: any) => {
    //       try {
    //         console.log("calinng api", id)
    //         const res = await api.post(`${id}/cart`, { quantity: getCartById(id).quantity })

    //         if (res.status === 201) {
    //           removeFromPending(id)
    //           removeFromCart(id)
    //           // console.log("removed id ")
    //         } else {
    //           console.error("Error making POST request:", res.status)
    //         }
    //       } catch (error) {
    //         console.error("Error making POST request:", error)
    //       }
    //     })
    //   }
    // }

    const fetchWishlistData = async () => {
      if (token && wishlistPending.length) {
        wishlistPending.forEach(async (id: any) => {
          try {
            const res = await api.post(`frontend/wishlist/toggle`, { id: id, toggle: true })
            removeWishlistFromPending(id)
          } catch (error) {
            console.error("Error making POST request:", error)
          }
        })
      }
    }

    fetchWishlistData()
  }, [])

  const pathname = usePathname()
  const isLogin = pathname === "/login"
  const isRegister = pathname === "/register"
  return (
    <div className="fontFamily">
      <div className="w-full">{!isLogin && !isRegister && <Header />}</div>
      <React.StrictMode>
        <div className="mx-auto mt-3 w-full md:mt-3 lg:mt-8 lg:w-10/12 xl:mt-8  ">{children}</div>
      </React.StrictMode>
      {!isLogin && !isRegister && <Footer />}
    </div>
  )
}
