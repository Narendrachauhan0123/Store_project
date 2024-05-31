"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IProduct {
  id: number;
  quantity: number;
  subtotal: number;
  total: number;
  mrp_price: number;
  selling_price: number;
  variation_id: number;
  variation_names: string;
  total_tax: number;
  taxes:any;
}

interface IProductStore {
  products: IProduct[];
  pending: number[];
  addToCart: (products: IProduct, quantity: number) => void;
  removeFromCart: (id: number) => void;
  incrementQuantity: (id: number, stock: number) => void;
  decrementQuantity: (id: number) => void;
  setPendingItem: (id: number) => void;
  removeFromPending: (id: number) => void;
  getCartById: (id: number) => IProduct;
}

const useCartStore = create(
  persist<IProductStore>(
    (set, get) => ({
      products: [],
      pending: [],

      addToCart: (item: IProduct, quantity: number) => {
        const existingItem = get().products.find((product) => product.id === item.id);
        if (existingItem) {
          set((state) => ({
            products: state.products.map((product) => {
              if (product.id == item.id) {
                return {
                  ...product,
                  quantity: product.quantity + quantity,
                  subtotal: (product.quantity + quantity) * product.selling_price,
                  total: (product.quantity + quantity) * product.mrp_price,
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
                quantity: quantity,
                variation_id: item.id,
                variation_names: "",
                total_tax: 0,
                taxes: item.taxes?.map((tax:any) => {
                  return {
                    ...tax,
                    tax_amount: 0,
                  };
                }),
                subtotal: 1 * item.selling_price,
                total: 1 * item.mrp_price,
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
      incrementQuantity: (id: number, stock) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id && product.quantity < stock
              ? {
                  ...product,
                  quantity: product.quantity + 1,
                  subtotal: (product.quantity + 1) * product.selling_price,
                  total: (product.quantity + 1) * product.mrp_price,
                }
              : product
          ),
        }));
      },
      decrementQuantity: (id: number) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id && product.quantity > 1
              ? {
                  ...product,
                  quantity: product.quantity - 1,
                  subtotal: (product.quantity - 1) * product.selling_price,
                  total: (product.quantity - 1) * product.mrp_price,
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
