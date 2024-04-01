// 'use client'

// import React, { useEffect, useState } from "react"
// import SafePayment from "../icons/safePayment"
// import DataSectionCarousel from "components/home/dataSectionCarousel"
// import CustomCard from "components/CustomCard"
// import useCartStore from "store/bookStore"
// import Empty from "components/Empty"
// import AppDialog from "components/appDialog"
// import AppAlert from "components/appAlert"
// import { ICoupen } from "interfaces"
// import useOrderStore from "store/order"
// import Button from "components/customButton"
// import Cross from "components/icons/cross"
// import { useRouter } from "next/navigation"

// const CartBin = ({ setActiveTab, popularProducts }: any) => {
//   const [token, setToken] = useState("")
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [showAlert, setShowAlert] = useState(false)
//   const [selectedId, setSelectedId] = useState<number | null>(null)
//   // const [viewCart, setViewCart] = useState<ICart[]>([])
//   // const [updateQuantity, setUpdateQuantity] = useState<number[]>([])

//   const router = useRouter()

//   const { books, removeFromCart, removeFromPending, incrementQuantity, decrementQuantity } = useCartStore(
//     (state: any) => state,
//   )
//   // console.log(books)

//   // const { cartBooks,addFromApi, apiIncrement,apiDecrement,removeFromApiCart  } = useApiCartStore((state: any) => state)

 
//   // console.log(popularProducts)
//   // const { data: cartData, isLoading: cartLoading, load: cartLoad } = useApi<any>("show-cart")

//   // const deleteBookFromCart = async (id: number | null) => {
//   //   try {
//   //     if (!id) return
//   //     const response = await api.delete(`cart/${id}`)
//   //     if (response.status === 200) {
//   //       const storedData = localStorage.getItem("API_CART")
//   //       if (storedData) {
//   //         const parsedStoredData: ICart[] = JSON.parse(storedData) as ICart[]
//   //         const updatedData = parsedStoredData.filter((item) => item.id !== id)
//   //         setCartToLocalStorage(updatedData)
//   //         setViewCart(updatedData)
//   //       }
//   //       removeFromApiCart(id)
//   //       cartLoad()
//   //       handleCloseDialog()
//   //       setShowAlert(true)
//   //     }
//   //   } catch (error: any) {
//   //     console.error("Delete request failed:", error)
//   //   }
//   // }

//   // useEffect(() => {
//   //   load()
//   //   cartLoad()
//   // }, [])

//   // useEffect(()=>{
//   //   if(cartData){
//   //     addFromApi(cartData)

//   //     const quantityChange = cartBooks.filter((item:any) => {
//   //       const everyCart = cartData.some(
//   //         (storedItem:any) => item.id == storedItem.id && storedItem.quantity !== item.quantity,
//   //       )
//   //       // console.log({everyCart})
//   //       return everyCart
//   //     })
//   //     // console.log(quantityChange)
//   //     if (quantityChange) {
//   //       quantityChange.map(async (item: any) => {
//   //         try {
//   //           const res = await api.post(`carts/${item.id}`, { quantity: item.quantity })
//   //           console.log(res)
//   //         } catch (error) {
//   //           console.error("Error making POST request:", error)
//   //         }
//   //       })
//   //     }
//   //   }
//   // },[cartData])

//   // const setCartToLocalStorage = (data: ICart[]) => {
//   //   localStorage.setItem("API_CART", JSON.stringify(data))
//   // }

//   // useEffect(() => {
//   //   const storedData = localStorage.getItem("API_CART")
//   //   // console.log(storedData)
//   //   if (cartData && storedData) {
//   //     const localData: ICart[] = JSON.parse(storedData) as ICart[]
//   //     const newData = cartData.filter((item) => !localData.some((storedItem) => storedItem.id === item.id))
//   //     const updatedData = [...localData, ...newData]
//   //     setCartToLocalStorage(updatedData)

//   //     console.log({ localData, cartData })
//   //     setViewCart(updatedData)
//   //     const quantityChange = localData.filter((item) => {
//   //       const everyCart = cartData.some(
//   //         (storedItem) => item.id == storedItem.id && storedItem.quantity !== item.quantity,
//   //       )
//   //       // console.log({everyCart})
//   //       return everyCart
//   //     })
//   //     console.log(quantityChange)
//   //     if (quantityChange) {
//   //       quantityChange.map(async (item: any) => {
//   //         try {
//   //           const res = await api.post(`carts/${item.id}`, { quantity: item.quantity })
//   //           console.log(res)
//   //         } catch (error) {
//   //           console.error("Error making POST request:", error)
//   //         }
//   //       })
//   //     }
//   //   } else if (cartData) {
//   //     setCartToLocalStorage(cartData)
//   //     setViewCart(cartData)
//   //   }
//   // }, [cartData])

//   // const incrementCartQuantity = (id: number) => {
//   //   const updatedCart = viewCart.map((book) => (book.id === id ? { ...book, quantity: book.quantity + 1 } : book))
//   //   setViewCart(updatedCart)
//   //   setCartToLocalStorage(updatedCart)
//   // }

//   // const decrementCartQuantity = (id: number) => {
//   //   const updatedCart = viewCart.map((book) =>
//   //     book.id === id && book.quantity > 1 ? { ...book, quantity: book.quantity - 1 } : book,
//   //   )
//   //   setViewCart(updatedCart)
//   //   setCartToLocalStorage(updatedCart)
//   // }

//   useEffect(() => {
//     const item = localStorage.getItem("token")
//     if (item !== null) {
//       setToken(item)
//     }
//   }, [])

//   const handleOpenDialog = (id: number) => {
//     setSelectedId(id)
//     setIsDialogOpen(true)
//   }

//   const handleCloseDialog = () => {
//     setIsDialogOpen(false)
//   }

//   const handleConfirm = (id: any) => {
//     removeFromCart(id)
//     handleCloseDialog()
//     setShowAlert(true)
//   }

//   const handleCloseAlert = () => {
//     setShowAlert(false)
//   }

//   const { productAmounts, addAmountDetail } = useOrderStore((state: any) => state)

//   // console.log(books)
//   // const bookstotal = books.reduce((sum: any, item: any) => sum + (item.quantity || 1) * Number((item.currency_price)?.replace(/[^\d.-]/g, '')), 0)
//   // const cartTotal = cartBooks?.reduce((sum: number, item:any) => {
//   //   if (!item) return sum
//   //   return sum + (item.quantity || 1) * Number(item.product?.price)
//   // }, 0)

  

//   const [inputValue, setInputValue] = useState("")
//   const [applyCoupen, setApplyCoupen] = useState(false)
//   const [coupenDiscount, setCoupenDiscount] = useState<number | null>(null)

//   useEffect(() => {
//     if (typeof localStorage !== "undefined") {
//       setInputValue(localStorage.getItem("COUPEN") || "");
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("COUPEN", inputValue);
//   }, [applyCoupen]);



//   // const { data: coupenData, isLoading: coupenLoading, load: coupenLoad } = useApi<ICoupen>("frontend/coupon")
//   // useEffect(() => {
//   //   coupenLoad()
//   // }, [])
//   // // console.log(coupenData)

//   // const handleCoupen = async () => {
//   //   try {
//   //     const res = await api.post("frontend/coupon/coupon-checking", { total: bookstotal, code: inputValue })
//   //     if (res.data) {
//   //       console.log(res.data.data.discount)
//   //       setCoupenDiscount(res.data.data.discount)
//   //       setApplyCoupen(false)
//   //     }
//   //   } catch (error) {
//   //     console.log(error)
//   //   }
//   // }

//   const bookstotal = books.reduce((sum: any, item: any) => sum + (item.quantity || 1) * Number(item.mrp_price), 0).toFixed(2)

//   const discount = books.reduce((sum: number, item: any) => {
//     return sum + (item.quantity || 1) * (Number(item.mrp_price) - Number(item.selling_price?.replace(/[^\d.-]/g, "")))
//   }, 0).toFixed(2)
//   const tax = 0
//   const shipping_charges = 0
  
//   const total = (bookstotal - discount - (coupenDiscount !== null ? coupenDiscount : 0)  + tax + shipping_charges).toFixed(2)

//   const handlePlaceOrder = () => {
//     if (token) {
//       const items = {
//         subtotal: bookstotal,
//         discount: discount,
//         tax: tax,
//         shipping_charge: shipping_charges,
//         total: total,
//       }
//       addAmountDetail(items)
//       setActiveTab(2)
//     } else {
//       router.push("/login")
//     }
//   }

//   return (
//     <div>
//       <Empty isEmpty={!books.length} EmptyComponent={<img src="images/empty-cart.png" />}>
//         <div className="block rounded-lg border border-indigo-100 bg-white  shadow-lg  md:mx-auto lg:flex">
//           <div className="w-11/12 sm:w-11/12 md:w-11/12  lg:w-7/12 xl:w-7/12">
//             <div className="mt-7 hidden px-4 pl-8 font-semibold text-gray-600 sm:flex lg:pl-4 xl:ml-8">
//               <p className="w-6/12 pl-5 ">Product</p>
//               <p className="grid w-2/12 justify-items-center ">Quantity</p>
//               <p className="grid w-2/12 justify-items-center ">Price</p>
//               <p className="grid w-2/12 justify-items-center ">Subtotal</p>
//               <p style={{ width: "5%" }}></p>
//             </div>
//             <div className="mt-10 sm:mt-0">
//               {/* {token ? (
//                 <>
//                   {cartBooks?.map((data: any) => {
//                     const subtotal = data.quantity * Number(data.product.price)
//                     return (
//                       <div key={data.id}>
//                         <CustomCard
//                           type="cart"
//                           onClick={() => handleOpenDialog(data.id)}
//                           // cart={{
//                           //   product: {
//                           //     name: data?.product?.name,
//                           //     price: data?.product?.price,
//                           //     label_price: data?.product?.price,
//                           //     id: data?.id,
//                           //   },
//                           // }}
//                           incrementOnclick={() => apiIncrement(data.id)}
//                           decrementOnclick={() => apiDecrement(data.id)}
//                           subtotal={subtotal}
//                           quantity={data.quantity}
//                           id={data?.product_id}
//                           styleClass="p-4 ml-8 mt-2.5"
//                           borderStyles={{ className: "border border-gray-200 rounded-lg" }}
//                         />
//                       </div>
//                     )
//                   })}
//                   <AppDialog
//                     isOpen={isDialogOpen}
//                     onCancel={handleCloseDialog}
//                     onConfirm={() => deleteBookFromCart(selectedId!)}
//                   />
//                   <AppAlert show={showAlert} onClose={handleCloseAlert} message="Item removed from  cart" />
//                 </>
//               ) : (
//                 books.map((data: any, index: number) => {
//                   const cartItem = books.find((item: any) => item.id === data.id)
//                   const quantity = cartItem ? cartItem.quantity : 0
//                   const subtotal = cartItem ? cartItem.quantity * Number(data.price) : 0

//                   return (
//                     <div key={data.id}>
//                       <CustomCard
//                         type="cart"
//                         onClick={() => handleOpenDialog(data.id)}
//                         // cart={{
//                         //   product: {
//                         //     name: data?.name,
//                         //     price: data?.price,
//                         //     label_price: data?.label_price,
//                         //     id: data?.id,
//                         //   },
//                         // }}
//                         subtotal={subtotal}
//                         quantity={quantity}
//                         id={data.id}
//                         incrementOnclick={() => incrementQuantity(data.id)}
//                         decrementOnclick={() => decrementQuantity(data.id)}
//                         styleClass="p-4 ml-8 mt-2.5"
//                         borderStyles={{ className: "border border-gray-200 rounded-lg" }}
//                       />
//                       <AppDialog
//                         isOpen={isDialogOpen}
//                         onCancel={handleCloseDialog}
//                         onConfirm={() => {
//                           handleConfirm(data.id)
//                           removeFromPending(data.id)
//                         }}
//                       />
//                       <AppAlert show={showAlert} onClose={handleCloseAlert} message="Item removed from cart" />
//                     </div>
//                   )
//                 })
//               )} */}
//               {books.map((data: any, index: number) => {
//                 const cartItem = books.find((item: any) => item.id === data.id)
//                 const quantity = cartItem ? cartItem.quantity : 0
//                 const subtotal = cartItem
//                   ? cartItem.quantity * Number(cartItem.selling_price?.replace(/[^\d.-]/g, ""))
//                   : 0

//                 return (
//                   <div key={data.id}>
//                     <CustomCard
//                       type="cart"
//                       onClick={() => handleOpenDialog(data.id)}
//                       cart={data}
//                       subtotal={subtotal}
//                       quantity={quantity}
//                       id={data.id}
//                       incrementOnclick={() => incrementQuantity(data.id)}
//                       decrementOnclick={() => decrementQuantity(data.id)}
//                       styleClass="p-4 ml-8 lg:ml-3 xl:ml-8 mt-2.5"
//                       borderStyles={{ className: "border border-gray-200 rounded-lg" }}
//                     />
//                     <AppDialog
//                       isOpen={isDialogOpen}
//                       onCancel={handleCloseDialog}
//                       onConfirm={() => {
//                         handleConfirm(selectedId)
//                         // removeFromPending(data.id)
//                       }}
//                     />
//                     <AppAlert show={showAlert} onClose={handleCloseAlert} message="Item removed from cart" />
//                   </div>
//                 )
//               })}
//             </div>
//           </div>

//           <div className="xl:-5/12 relative h-full sm:w-full md:w-full lg:w-5/12">
//             <div>
//               <div className="mt-7 flex justify-center font-semibold text-gray-600">
//                 <p>Cart Summary</p>
//               </div>
//               <div className="mb-12 ml-8 mr-10 mt-2.5 rounded-lg bg-gray-50 px-9 pb-12 pt-3 lg:mr-2 xl:mr-10">
//                 <div className="mt-4 divide-y rounded-lg bg-white p-4 ">
//                   <div>
//                     <p className="flex justify-between pb-4 text-gray-600">
//                       Subtotal <span className="font-bold text-black">&#8377;{bookstotal}</span>
//                     </p>
//                     <p className="flex justify-between pb-4 text-gray-600">
//                       Discount Code{" "}
//                       <button onClick={() => setApplyCoupen(true)} className=" text-blue-500">
//                         {inputValue ? inputValue : "Apply"}
//                       </button>
//                     </p>
//                     {coupenDiscount && (
//                       <p className="flex justify-between pb-4 text-gray-600">
//                         Coupen Discount <span className=" text-black">&#8377;{coupenDiscount}</span>
//                       </p>
//                     )}

//                     <p className="flex justify-between pb-4 text-gray-600">
//                       Discount to amount <span className=" text-black">&#8377;{discount}</span>
//                     </p>
//                     <p className="flex justify-between pb-4 text-gray-600">
//                       Tax <span className=" text-black">{tax}</span>
//                     </p>
//                     <p className="flex justify-between pb-4 text-gray-600">
//                       Shipping Charges{" "}
//                       <span className=" text-black">{shipping_charges === 0 ? "Free" : shipping_charges}</span>
//                     </p>
//                   </div>
//                   <p className="flex justify-between pb-3 pt-6 font-bold">
//                     Total <span>&#8377;{total}</span>
//                   </p>
//                 </div>
//                 <p className="mt-4 flex items-center justify-center text-gray-700">
//                   <SafePayment /> Safe and secure payments
//                 </p>
//                 <Button
//                   name="Place Order"
//                   type="filled"
//                   className="mt-5 w-full rounded-lg text-lg "
//                   onClick={handlePlaceOrder}
//                 />
//               </div>
//             </div>
//             <div className="absolute left-0 right-0 top-16 mx-auto w-full sm:w-7/12 md:w-1/2 lg:w-10/12 transition-transform">
//               {applyCoupen && (
//                 <div className="rounded-xl border border-indigo-800 bg-white px-4 py-2 pb-10">
//                   <div className="mb-4 flex  items-center justify-between ">
//                     <h1 className=" flex items-center text-xl ">Coupen Code</h1>
//                     <div className="cursor-pointer">
//                       <Cross height={10} width={10} onClick={() => setApplyCoupen(false)} />
//                     </div>
//                   </div>
//                   <hr className="my-4 border-t border-gray-300" />

//                   <div className="relative">
//                     <input
//                       type="text"
//                       value={inputValue}
//                       onChange={(e) => setInputValue(e.target.value)}
//                       placeholder="Enter value"
//                       className=" w-full rounded-lg border p-2"
//                     />
//                     {/* <button
//                       onClick={handleCoupen}
//                       className="absolute  end-0   rounded-br-lg rounded-tr-lg border  bg-blue-500 px-4 py-2 text-white"
//                     >
//                       Apply
//                     </button> */}
//                   </div>
//                   {/* {coupenData?.data?.map((data) => (
//                     <div className="relative mt-4 rounded-xl bg-blue-50 px-4 py-3">
//                       <div className="mb-6">
//                         <p>
//                           <span className="font-bold ">Code : </span>
//                           {data.code}
//                         </p>
//                         <p>
//                           <span className="font-bold ">Start Date : </span>
//                           {data.convert_start_date}
//                         </p>
//                         <p>
//                           <span className="font-bold ">End Date : </span>
//                           {data.convert_end_date}
//                         </p>
//                       </div>
//                       <button
//                         onClick={() => setInputValue(data.code)}
//                         className="absolute bottom-0.5 end-0  rounded-br-xl rounded-tl-xl bg-indigo-900 px-3 py-1.5 text-white"
//                       >
//                         Apply
//                       </button>
//                     </div>
//                   ))} */}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </Empty>

//       <div className="mt-7 flex w-full justify-center    border-indigo-100 bg-white pb-9 ">
//         <DataSectionCarousel
//           id={popularProducts.popularProducts.map((data:any) => data.id).toString()}
//           bookData={popularProducts.popularProducts}
//           heading="Popular Products"
//           slug="popular-products"
//           headingStyle="pl-10 text-2xl "
//         />
//       </div>
//     </div>
//   )
// }

// export default CartBin


export default function CartPage(){
  return(
    <div>See the above code</div>
  )
}