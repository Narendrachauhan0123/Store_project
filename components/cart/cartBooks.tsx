'use client'

import AppAlert from "components/appAlert"
import AppDialog from "components/appDialog"
import CustomCard from "components/CustomCard"
import { useState } from "react"
import useCartStore from "store/bookStore"

export default function CartBooks() {
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [selectedId, setSelectedId] = useState<number | null>(null)
    const [showAlert, setShowAlert] = useState(false)

    const { books, removeFromCart, incrementQuantity, decrementQuantity } = useCartStore(
        (state: any) => state,
      )

      const handleOpenDialog = (id: number) => {
        setSelectedId(id)
        setIsDialogOpen(true)
      }

      const handleCloseDialog = () => {
        setIsDialogOpen(false)
      }
    
      const handleConfirm = (id: any) => {
        removeFromCart(id)
        handleCloseDialog()
        setShowAlert(true)
      }
      const handleCloseAlert = () => {
        setShowAlert(false)
      }
    
  return (
    <div className="w-full sm:w-11/12 md:w-11/12  lg:w-7/12 xl:w-7/12">
      <div className="mt-7 hidden px-4 pl-8 font-semibold text-gray-600 sm:flex lg:pl-4 xl:ml-8">
        <p className="w-6/12 pl-5 ">Product</p>
        <p className="grid w-2/12 justify-items-center ">Quantity</p>
        <p className="grid w-2/12 justify-items-center ">Price</p>
        <p className="grid w-2/12 justify-items-center ">Subtotal</p>
        <p style={{ width: "5%" }}></p>
      </div>
      <div className="mt-10 sm:mt-0">
        {books.map((data: any, index: number) => {
          const cartItem = books.find((item: any) => item.id === data.id)
          const quantity = cartItem ? cartItem.quantity : 0
          const subtotal = cartItem ? cartItem.quantity * Number(cartItem.selling_price?.replace(/[^\d.-]/g, "")) : 0

          return (
            <div key={data.id}>
              <CustomCard
                type="cart"
                onClick={() => handleOpenDialog(data.id)}
                cart={data}
                subtotal={subtotal}
                quantity={quantity}
                id={data.id}
                incrementOnclick={() => incrementQuantity(data.id)}
                decrementOnclick={() => decrementQuantity(data.id)}
                styleClass="p-4 ml-2 mr-2 lg:ml-3 xl:ml-8 mt-2.5"
                borderStyles={{ className: "border border-gray-200 rounded-lg" }}
              />
              <AppDialog
                isOpen={isDialogOpen}
                onCancel={handleCloseDialog}
                onConfirm={() => {
                  handleConfirm(selectedId)
                }}
              />
              <AppAlert show={showAlert} onClose={handleCloseAlert} message="Item removed from cart" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
