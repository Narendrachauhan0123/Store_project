"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IWishlistStore {
  wishlist: Array<number>;
  wishlistPending: number[];
  addToWishlist: (product_id: number) => void;
  removeFromWishlist: (product_id: number) => void;
  setWishlistPendingItem: (id: number) => void;
  removeWishlistFromPending: (id: number) => void;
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
      removeFromWishlist: (product_id:number) => {
        return set((state) => ({
          wishlist: state.wishlist.filter((item) => item !== product_id),
        }));
      },
      setWishlistPendingItem: (id: number) => {
        // set((state) => ({
        //   wishlistPending: [...state.wishlistPending, id],
        // }));
      },
      removeWishlistFromPending: (id: number) => {
        // set((state) => ({
        //   wishlistPending: state.wishlistPending.filter((item) => item !== id),
        // }));
      },
    }),
    {
      name: "wishListStore",
      skipHydration: true,
    },
  ),
);

export default useWishlistStore;
