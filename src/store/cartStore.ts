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
  decrementQuantity: (item: ICartItem) => void;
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
                return {
                  ...product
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
                ...item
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
      incrementQuantity: (item: ICartItem, stock) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === item.id && product.quantity < stock
              ? {
                  ...item
                }
              : product
          ),
        }));
      },
      decrementQuantity: (item: ICartItem) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === item.id && product.quantity > 1
              ? {
                  ...item
                }
              : product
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
