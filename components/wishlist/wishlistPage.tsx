"use client"

import AppAlert from "components/appAlert"
import Breadcrumbs from "components/breadcrumb"
import CustomCard from "components/CustomCard"
import Empty from "components/Empty"
import Loader from "components/loader"
import Link from "next/link"
import { useRouter } from "next/navigation"
import React, { useEffect, useState } from "react"
import useTokenStore from "store/token"
import useWishlistStore from "store/wishlistStore"

const WishlistPage = ({ wishlistData, removeWishlist }: any) => {
  const router = useRouter()

  const [isLoading, setisLoading] = useState(true)
  const { token } = useTokenStore()
  const [removeItem, setRemoveItem] = useState(false)

  const { wishlistBooks, removeFromWishlist } = useWishlistStore((state: any) => state)

  const handleRemoveFromWishlist = (id: number) => {
    if (token) {
      removeWishlist(id)
      router.refresh()
    } else {
      removeFromWishlist(id)
      setRemoveItem(true)
    }
  }

  useEffect(() => {
    setisLoading(false)
  }, [wishlistData])

  return (
    <>
      {
        isLoading ?
          <Loader />
          :
          <div className="mx-3 sm:mx-auto">
            <div className="mb-10 mt-8">
              <Breadcrumbs currentPageTitle="Wishlist" />
            </div>
            <Empty
              isEmpty={!(token ? wishlistData?.data?.length : wishlistBooks.length)}
              EmptyComponent={
                <div>
                  <div>
                    <img src="images/empty-wishlist.png" className="w-96 h-96 " alt="empty wishlist " />
                  </div>
                  <div className="ml-10">
                    <h1 className="text-2xl font-bold">No Favorites</h1>
                    <div className="mt-2 text-gray-500">
                      <p>You have nothing on your list yet</p>
                      <p>Its never too lateto change it :)</p>
                    </div>
                  </div>
                </div>
              }
            >
              <div className="mb-7  px-8 pb-12 pt-10 ">
                <h2 className="mb-9 text-3xl font-semibold">My Wishlist</h2>
                <div className="mb-16 mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                  {token
                    ? wishlistData?.data?.map((list: any) => {
                      return (
                        <Link key={list.id} href={`${list.slug}/product-detail?id=${list.id}`}>
                          <CustomCard
                            type="book"
                            wishlist={true}
                            category={true}
                            book={{
                              ...list,
                              name: list.name,
                            }}
                            wishlistData={[list]}
                            subTitle=""
                            wishlistClick={() => handleRemoveFromWishlist(list.id)}
                            backgroundColor="bg-white"
                            borderStyles={{ className: "border hover:shadow-xl md:rounded-2xl rounded-3xl" }}
                            buttonStyles={{ className: "mx-auto  mt-4 w-11/12 md:mt-0 md:w-full " }}
                          />
                        </Link>
                      )
                    })
                    : wishlistBooks.map((list: any) => (
                      <CustomCard
                        type="book"
                        key={list.id}
                        // isOpen={isOpen}
                        category={true}
                        book={list}
                        wishlistClick={() => handleRemoveFromWishlist(list.id)}
                        backgroundColor="bg-white"
                        borderStyles={{ className: "border hover:shadow-xl md:rounded-2xl rounded-3xl" }}
                      />
                    ))}
                </div>
              </div>
            </Empty>
            <AppAlert onClose={() => setRemoveItem(false)} show={removeItem} message="Item is removed from Wishlist" />
          </div>
      }
    </>
  )
}

export default WishlistPage
