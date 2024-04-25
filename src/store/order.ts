"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IAmount {
  subtotal: number | null;
  discount: number | null;
  tax: number | null;
  shipping_charge: number | null;
  total: number | null;
}

interface ISaveAddress {
  id: number | null;
}

interface IPaymentMethod {
  id: number | null;
  slug: string;
}

interface IOrderStore {
  productAmounts: IAmount;
  address: ISaveAddress;
  paymentMethod: IPaymentMethod;
  addAmountDetail: (productAmounts: IAmount) => void;
  addAddressDetails: (address: ISaveAddress) => void;
  addPaymentMethod: (paymentMethod: IPaymentMethod) => void;
}

const useOrderStore = create(
  persist<IOrderStore>(
    (set, get) => ({
      productAmounts: {
        subtotal: null,
        discount: null,
        tax: null,
        shipping_charge: null,
        total: null,
      },
      address: { id: null },
      paymentMethod: { id: null, slug: "" },
      addAmountDetail: (items) => {
        return set((state) => ({ productAmounts: { ...items } }));
      },
      addAddressDetails: (id) => {
        return set((state) => ({
          address: { ...id },
        }));
      },
      addPaymentMethod: (items) => {
        return set((state) => ({
          paymentMethod: { ...items },
        }));
      },
    }),
    {
      name: "orderStore",
      skipHydration: true,
    },
  ),
);

export default useOrderStore;
