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
        const existingBookIndex = get().recentlyViewed.findIndex(
          (data) => data.id === id
        );
        console.log(arrayLength);
        if (existingBookIndex !== -1) {
          set((state) => {
            const newArr = [...state.recentlyViewed];
            newArr.splice(existingBookIndex, 1)
            newArr.push(book)
            return { recentlyViewed: newArr };
          });
        } else {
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
