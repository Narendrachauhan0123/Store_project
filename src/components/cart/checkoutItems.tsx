"use client";

import Image from "next/image";
import useCartStore from "@store/cartStore";
import { ICartItem } from "@interfaces/Cart";
import { DemoImage } from "@public/images";


export default function CheckoutItems() {
    const { products } = useCartStore((state: any) => state);
    return (
        <div className="mt-1">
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
                                        className="min-w-12 rounded-sm"
                                        width={0}
                                        height={0}
                                    />
                                </div>
                                <div className="ml-2 w-fit">
                                    <h3 className="text-xs line-clamp-3 font-small sm:mt-2">
                                        {product.name}
                                    </h3>
                                </div>
                            </div>

                            <div className="flex items-center justify-center w-2/12 ">
                                <p className="text-[#666666] font-semibold text-xs">
                                    &#8377;{Number(product.price).toFixed(2)}
                                </p>
                            </div>

                            <div className="flex items-center justify-center w-3/12 ">
                                <h3 className="text-xs line-clamp-3 font-xs">
                                    Qty : {product.quantity}
                                </h3>
                            </div>

                            <div className={`flex items-center justify-center w-2/12`}>
                                <p className="text-xs font-semibold text-[#15245E]">
                                    &#8377;{product.total}
                                </p>
                            </div>
                        </div>
                        <div className="border-b-2 border-[#E1E1E4] my-4"></div>
                    </div>
                );
            })}
        </div>
    );
}
