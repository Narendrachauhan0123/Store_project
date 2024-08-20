"use client";

import { ICartItem } from "@interfaces/Cart";
import { create } from "zustand";
import { persist } from "zustand/middleware";


interface IProductStore {
  products: ICartItem[];
  pending: number[];
  addToCart: (item: ICartItem) => void;
  removeFromCart: (id: number) => void;
  incrementQuantity: (item: ICartItem, stock: number) => void;
  setPendingItem: (id: number) => void;
  removeFromPending: (id: number) => void;
  getCartById: (id: number) => ICartItem;
}

const useCartStore = create(
  persist<IProductStore>(
    (set, get) => ({
      products: [],
      pending: [],
      addToCart: (item: ICartItem) => {
        const existingItem = get().products.find((product) => product.id === item.id);
        if (existingItem) {
          set((state) => ({
            products: state.products.map((product) => {
              if (product.id == item.id) {
                const newQuantity = Math.min(product.quantity + item.quantity, item.max_quantity);
                return {
                  ...product,
                  quantity:newQuantity,
                  total:(product.price*newQuantity)
                };
              }
              return product;
            }),
          }));
        } else {
          set((state) => ({
            products: [
              ...state.products,
              {
                ...item,
                quantity:item.quantity
              },
            ],
          }));
        }
      },
      removeFromCart: (id: number) => {
        return set((state) => ({
          products: state.products.filter((item) => item.id !== id),
        }));
      },
      incrementQuantity: (item: ICartItem) => {
        set((state) => ({
            products: state.products.map((product) => product.id === item.id ? {...item} : product
          ),
        }));
      },
      setPendingItem: (id: number) => {
        set((state) => ({
          pending: [...state.pending, id],
        }));
      },
      removeFromPending: (id: number) => {
        set((state) => ({
          pending: state.pending.filter((item) => item !== id),
        }));
      },
      getCartById: (id: number) => {
        return get().products.find((product) => product.id === id)!;
      },
    }),
    {
      name: "ProductCartStore",
      skipHydration: true,
    }
  )
);

export default useCartStore;
