"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IWishlistStore {
  wishlist: number[];
  wishlistPending: number[];
  addToWishlist: (product_id: number) => void;
  removeFromWishlist: (product_id: number) => void;
}

const useWishlistStore = create(
  persist<IWishlistStore>(
    (set, get) => ({
      wishlist: [],
      wishlistPending: [],
      addToWishlist: (product_id: number) => {
        set((state) => ({
          wishlist: [...state.wishlist, product_id],
        }));
      },
      removeFromWishlist: (product_id: number) => {
        return set((state) => ({
          wishlist: state.wishlist.filter((item) => item !== product_id),
        }));
      }
    }),
    {
      name: "wishListStore",
      skipHydration: true,
    },
  ),
);

export default useWishlistStore;
