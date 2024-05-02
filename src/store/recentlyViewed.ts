"use client";

import { PopularProduct } from "@interfaces/index";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IRecentlyViewed {
  recentlyViewed: PopularProduct[];
  addToViewed: (item: PopularProduct, id: number) => void;
}

const recentlyViewedStore = create(
  persist<IRecentlyViewed>(
    (set, get) => ({
      recentlyViewed: [],
      addToViewed: (book, id) => {
        const arrayLength = get().recentlyViewed.length;
        const existingBook = get().recentlyViewed.find(
          (data) => data.id === id
        );
        console.log(arrayLength);
        if (existingBook) {
          if (arrayLength === 10) {
            set((state) => ({
              recentlyViewed: [...state.recentlyViewed.slice(1), book],
            }));
          } else {
            set((state) => ({
              recentlyViewed: [...state.recentlyViewed, book],
            }));
          }
        }
      },
    }),
    {
      name: "recentlyViewedStore",
      skipHydration: true,
    }
  )
);

export default recentlyViewedStore;
