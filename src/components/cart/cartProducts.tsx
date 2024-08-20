"use client";

import AppDialog from "@components/appDialog";
import { useState } from "react";
import Image from "next/image";
import CartCross from "@Icons/cartCross";
import Button from "@components/customButton";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useCartStore from "@store/cartStore";
import { ICartItem } from "@interfaces/Cart";
import { InputNumber, message } from "antd";
import { generateCartItem } from "@utils/generate-cart-item";
import { DemoImage } from "@public/images";

export default function CartProducts() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isClearCartOpen, setIsClearCartOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const { products, removeFromCart, incrementQuantity, } = useCartStore((state: any) => state);
  const router = useRouter();

  const onChangeQuantity = (value:number|null, item:ICartItem) => {
    // console.log({value,item})
    if(!value) return;
    // if(item.stock < 1) return message.error("Sorry!, Stock Not Available");
    if(value > item.max_quantity) return message.error("Max Quantity Reached");
    if(value < 1) return message.error("Min Quantity Required");
    // if(value == null) return message.error("Value can not be empty")
    const cartItem  = generateCartItem(item, value);
    incrementQuantity(cartItem, value);
    // console.log(value,cartItem)
  };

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
    router.refresh();
  };

  const handleClearCart = () => {
    localStorage.removeItem("ProductCartStore");
    handleCloseDialog();
    message.success("Cart cleared successfully");
    window.location.reload();
  };

  // console.log(products)

  return (
    <div className="">
      <div className="mb-5">
        <div className="text-[#1D3178] text-sm sm:text-base xl:text-xl font-semibold flex flex-row">
          <p className="w-5/12 ">Product</p>
          <p className="flex justify-center w-2/12 ">Price</p>
          <p className="flex justify-center w-3/12 ">Quantity</p>
          <p className="flex justify-center w-2/12 ">Subtotal</p>
        </div>
        <div className="mt-2">
          {products.map((product: ICartItem) => {
            return (
              <div key={product.id} className="">
                <div className="flex flex-row">
                  <div className={`flex w-5/12`}>
                    <div className="relative">
                      <Image
                        src={product.cover!}
                        onError={(error) => {
                          return (error.currentTarget.src = DemoImage);
                        }}
                        alt="book-image"
                        className="min-w-14 max-w-14 sm:min-w-16 sm:max-w-16 xl:min-w-16 xl:max-w-16 rounded-sm"
                        width={0}
                        height={0}
                      />
                      <div
                        className="absolute -right-2 -top-1 cursor-pointer"
                        onClick={() => handleOpenDialog(product.id)}
                      >
                        <CartCross />
                      </div>
                    </div>
                    <div className="ml-4 w-fit">
                      <h2 className="text-sm line-clamp-3 font-medium sm:mt-2">
                        {product.name}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center justify-center w-2/12 ">
                    <p className="text-[#666666] font-semibold text-sm">
                      &#8377;{Number(product.price).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center justify-center w-3/12 ">
                    <InputNumber 
                        controls={true} 
                        size="large" 
                        min={1}
                        max={product.max_quantity}
                        minLength={1}
                        maxLength={product.max_quantity} 
                        defaultValue={product.quantity}
                        onChange={(value) => onChangeQuantity(value, product)}
                    />
                  </div>

                  <div className={`flex items-center justify-center w-2/12`}>
                    <p className="text-sm sm:text-base font-semibold text-[#15245E]">
                      &#8377;{product.total}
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

        <div className="flex justify-between my-7 w-full ">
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
      </div>
    </div>
  );
}
