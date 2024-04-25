"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IBook {
  id: number;
}
interface IWishlist {
  wishlistBooks: IBook[];
  wishlistPending: number[];
  addToWishlist: (book: IBook) => void;
  removeFromWishlist: (id: number) => void;
  setWishlistPendingItem: (id: number) => void;
  removeWishlistFromPending: (id: number) => void;
}

const useWishlistStore = create(
  persist<IWishlist>(
    (set, get) => ({
      wishlistBooks: [],
      wishlistPending: [],
      addToWishlist: (book: any) => {
        set((state) => ({
          wishlistBooks: [...state.wishlistBooks, book],
        }));

        // const currentWishlist = get().wishlistBooks
        // // items.forEach((item) => {

        // !currentWishlist.some((wishlistItem) =>
        //   wishlistItem.id === id &&  set((state) => ({ wishlistBooks: [...state.wishlistBooks, wishlistItem] }))
        // )
        // if (!currentWishlist.some((wishlistItem) => wishlistItem.id === id)) {
        //   set((state) => ({ wishlistBooks: [...state.wishlistBooks, item] }))
        // }
        // })
      },
      removeFromWishlist: (id) => {
        return set((state) => ({
          wishlistBooks: state.wishlistBooks.filter((item) => item.id !== id),
        }));
      },
      setWishlistPendingItem: (id: number) => {
        set((state) => ({
          wishlistPending: [...state.wishlistPending, id],
        }));
      },
      removeWishlistFromPending: (id: number) => {
        set((state) => ({
          wishlistPending: state.wishlistPending.filter((item) => item !== id),
        }));
      },
    }),
    {
      name: "wishListStore",
      // storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

export default useWishlistStore;
