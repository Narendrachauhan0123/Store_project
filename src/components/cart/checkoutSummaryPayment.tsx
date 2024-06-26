"use client";

import { SafePayment } from "@Icons/index";
import useCartStore from "@store/cartStore";
import { getCartSummary } from "@utils/generate-cart-item";

const CheckoutSummaryPayment = ({children}:any) => {
    const { products } = useCartStore((state: any) => state);
    const summary = getCartSummary(products);
    return (
        <div className="relative ">
            <div className={`px-8 bg-[#F4F4FC] pt-8 pb-5 rounded-md w-full`}>
                <p className="flex justify-between ">
                    <span className="text-[#1D3178] text-sm font-medium">
                        Total MRP
                    </span>
                    <span className="font-semibold text-[#15245E] text-sm">
                        &#8377;{summary.totalMRP}
                    </span>
                </p>

                <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
                <p className="flex justify-between ">
                    <span className="text-[#1D3178] text-sm font-medium">
                        Discount on MRP
                    </span>
                    <span className="font-semibold text-[#5CD270] text-sm">
                        - &#8377;{(summary.totalMRP - summary.total + summary.totalTax).toFixed(2)}
                    </span>
                </p>
                <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>

                <p className="flex justify-between ">
                    <span className="text-[#1D3178] text-sm font-medium">Tax</span>{" "}
                    <span className=" font-semibold text-[#15245E] text-sm">&#8377;{summary.totalTax}</span>
                </p>
                <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
                <p className="flex justify-between ">
                    <span className="text-[#1D3178] text-sm font-medium">
                        Shipping Charges
                    </span>
                    <span className=" font-semibold text-[#5CD270] text-sm">
                        {summary.shipping === 0 ? "Free" : summary.shipping}
                    </span>
                </p>
                <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
                <p className="flex justify-between  ">
                    <span className="text-[#1D3178] text-sm font-medium">
                        Total Amount
                    </span>
                    <span className="font-semibold text-[#15245E] text-sm">
                        &#8377;{summary.total}
                    </span>
                </p>
                <div className="mt-2 mb-6 border-b-2 border-[#E8E6F1]"></div>
                <p className="mt-6 flex items-center justify-center ">
                    <SafePayment />{" "}
                    <span className="ml-1 text-[#8A91AB] text-sm">
                        Total price includes all taxes and shipping.
                    </span>
                </p>

                {children}
            </div>
        </div>
    );
}

export default CheckoutSummaryPayment;
