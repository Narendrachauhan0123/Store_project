"use client";

import AppDialog from "@components/appDialog";
import { useState } from "react";
import { toast } from "react-toastify";
import Image from "next/image";
import CartCross from "@Icons/cartCross";
import Button from "@components/customButton";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IProduct } from "@interfaces/Product";
import useCartStore from "@store/cartStore";
import { ICartItem } from "@interfaces/Cart";

interface ICart {
  isCheckout?: boolean;
}

export default function CartProducts({ isCheckout }: ICart) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isClearCartOpen, setIsClearCartOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const router = useRouter();
  const { products, removeFromCart, incrementQuantity, decrementQuantity } = useCartStore((state: any) => state);

  const handleOpenDialog = (id: number) => {
    setSelectedId(id);
    setIsDialogOpen(true);
  };

  const handleOpenClearCart = () => {
    setIsClearCartOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setIsClearCartOpen(false);
  };

  const handleConfirm = (id: any) => {
    removeFromCart(id);
    handleCloseDialog();
    toast.success("Book Deleted From Cart");
    router.refresh();
  };

  const handleClearCart = () => {
    localStorage.removeItem("bookStore");
    handleCloseDialog();
    toast.success("Cart cleared successfully");
    window.location.reload();
  };

  return (
    <div className="">
      <div className="">
        {!isCheckout && (
          <div className="  text-[#1D3178] text-sm sm:text-base xl:text-xl font-semibold  flex flex-row">
            <p className="w-5/12 ">Product</p>
            <p className="flex  justify-center w-2/12 ">Price</p>
            <p className="flex  justify-center w-3/12 ">Quantity</p>
            <p className="flex  justify-center w-2/12 ">Subtotal</p>
          </div>
        )}
        <div className={`${isCheckout ? "mt-0" : "mt-8"}`}>
          {products.map((data: ICartItem) => {
            const cartItem = products.find((item: any) => item.id === data.id);
            const quantity = cartItem ? cartItem.quantity : 0;
            const subtotal = cartItem
              ? cartItem.quantity *
                Number(cartItem.selling_price?.replace(/[^\d.-]/g, ""))
              : 0;

            return (
              <div key={data.id} className="">
                <div className="flex flex-row">
                  <div className={`flex ${isCheckout ? "w-8/12" : "w-5/12"}`}>
                    <div className="relative">
                      <Image
                        src="/images/book-image.png"
                        alt="book-image"
                        className="min-w-16 max-w-16  sm:min-w-20 sm:max-w-20 xl:min-w-24 xl:max-w-24 rounded-lg"
                        width={0}
                        height={0}
                      />
                      {!isCheckout && (
                        <div
                          className="absolute -right-2 -top-1 cursor-pointer"
                          onClick={() => handleOpenDialog(data.id)}
                        >
                          <CartCross />
                        </div>
                      )}
                    </div>
                    <div className="ml-4 w-fit">
                      <h2 className="text-xs sm:text-sm xl:text-base  line-clamp-3 font-medium sm:mt-2">
                        {data.name}
                      </h2>

                      {/* <p className="mt-3 text-[#A1A8C1] text-xs sm:text-sm font-normal">
                        Language : Hindi
                      </p> */}
                    </div>
                  </div>

                  {!isCheckout && (
                    <div className="flex items-center justify-center  w-2/12 ">
                      <p className="text-[#666666] font-semibold text-sm sm:text-base ">
                        &#8377;{Number(data.price).toFixed(2)}
                      </p>
                    </div>
                  )}
                  {!isCheckout && (
                    <div className="flex items-center justify-center w-3/12 ">
                      <div className="flex items-center px-2 sm:px-4 py-1 border border-gray-300 rounded-lg justify-items-center lg:px-2 xl:px-4">
                        <span
                          className={`mr-2 font-bold ${
                            quantity == 1 ? "text-gray-300" : "text-gray-900"
                          } cursor-pointer`}
                          onClick={() => decrementQuantity(data.id)}
                        >
                          -
                        </span>
                        <span className="mr-2 font-semibold text-gray-900">
                          {quantity}
                        </span>
                        <span
                          className={`font-bold ${
                            quantity == data.stock
                              ? "text-gray-300"
                              : "text-gray-900"
                          } cursor-pointer`}
                          onClick={() => incrementQuantity(data.id, data.stock)}
                        >
                          +
                        </span>
                      </div>
                    </div>
                  )}

                  <div
                    className={`flex items-center justify-center ${
                      isCheckout ? "w-4/12" : "w-2/12"
                    } `}
                  >
                    <p className="text-sm sm:text-base font-semibold text-[#15245E]">
                      &#8377;{data.total}
                    </p>
                  </div>
                </div>

                <div className="border-b-2 border-[#E1E1E4] my-4"></div>

                <AppDialog
                  isOpen={isDialogOpen}
                  onCancel={handleCloseDialog}
                  onConfirm={() => {
                    handleConfirm(selectedId);
                  }}
                  heading="Delete Item?"
                  content="Are you sure you want to remove item from item"
                />
              </div>
            );
          })}
        </div>

        {!isCheckout && (
          <div className="flex justify-between mt-7 w-full ">
            <Link href="/" className="w-4/12 sm:w-3/12 xl:w-3/12">
              <Button
                type="empty"
                name="Back to Store"
                className="w-full py-2 rounded-xl text-sm sm:text-base font-normal"
              />
            </Link>

            <Button
              type="empty"
              name="Clear Cart"
              className="py-2 w-4/12  sm:w-3/12 xl:w-2/12 rounded-xl text-sm sm:text-base font-normal"
              onClick={handleOpenClearCart}
            />
            <AppDialog
              isOpen={isClearCartOpen}
              onCancel={handleCloseDialog}
              onConfirm={() => {
                handleClearCart();
              }}
              heading="Clear Cart"
              content="Are you sure you want to clear cart!"
            />
          </div>
        )}
      </div>
    </div>
  );
}
