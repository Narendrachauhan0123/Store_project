"use client";

import { Tax } from "@interfaces/index";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IBook {
  id: number;
  quantity: number;
  subtotal: number;
  total: number;
  mrp_price: number;
  selling_price: number;
  variation_id: number;
  variation_names: string;
  total_tax: number;
  taxes: Tax[];
}

interface IBookStore {
  books: IBook[];
  pending: number[];
  addToCart: (books: IBook, quantity: number) => void;
  removeFromCart: (id: number) => void;
  incrementQuantity: (id: number, stock: number) => void;
  decrementQuantity: (id: number) => void;
  setPendingItem: (id: number) => void;
  removeFromPending: (id: number) => void;
  getCartById: (id: number) => IBook;
}

const useCartStore = create(
  persist<IBookStore>(
    (set, get) => ({
      books: [],
      pending: [],

      addToCart: (item: IBook, quantity: number) => {
        const existingItem = get().books.find((book) => book.id === item.id);
        if (existingItem) {
          set((state) => ({
            books: state.books.map((book) => {
              if (book.id == item.id) {
                return {
                  ...book,
                  quantity: book.quantity + quantity,
                  subtotal: (book.quantity + quantity) * book.selling_price,
                  total: (book.quantity + quantity) * book.mrp_price,
                };
              }
              return book;
            }),
          }));
        } else {
          set((state) => ({
            books: [
              ...state.books,
              {
                ...item,
                quantity: quantity,
                variation_id: item.id,
                variation_names: "",
                total_tax: 0,
                taxes: item.taxes?.map((tax) => {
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
          books: state.books.filter((item) => item.id !== id),
        }));
      },
      incrementQuantity: (id: number, stock) => {
        set((state) => ({
          books: state.books.map((book) =>
            book.id === id && book.quantity < stock
              ? {
                  ...book,
                  quantity: book.quantity + 1,
                  subtotal: (book.quantity + 1) * book.selling_price,
                  total: (book.quantity + 1) * book.mrp_price,
                }
              : book
          ),
        }));
      },
      decrementQuantity: (id: number) => {
        set((state) => ({
          books: state.books.map((book) =>
            book.id === id && book.quantity > 1
              ? {
                  ...book,
                  quantity: book.quantity - 1,
                  subtotal: (book.quantity - 1) * book.selling_price,
                  total: (book.quantity - 1) * book.mrp_price,
                }
              : book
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
        return get().books.find((book) => book.id === id)!;
      },
    }),
    {
      name: "bookStore",
      // storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);

export default useCartStore;
