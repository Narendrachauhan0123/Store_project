"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface IBook {
    id: number
    quantity: number
    product?:{id:number}
}

interface ICartStore {
    cartBooks:IBook[],
    addQuantityToCart:(cartBooks: IBook) => void,
    addFromApi:(cartBooks: IBook[])=>void
    removeFromApiCart: (id: number) => void
    apiIncrement: (id: number) => void
    apiDecrement: (id: number) => void
}

const useApiCartStore = create(
    persist<ICartStore>(
        (set,get)=>({
            cartBooks:[],
            addQuantityToCart: (items:IBook) => {
              // const data = get().cartBooks
              //   data.forEach((item:any) => {
                console.log("item id", items.id)
                console.log(get().cartBooks)
                  const existingItem = get()?.cartBooks?.find((book) => book.product!.id === items.id)
                  console.log(existingItem)
                  if (existingItem) {
                    set((state) => ({
                        cartBooks: state.cartBooks.map((book) => (book.product!.id === items.id ? { ...book, quantity: book.quantity + 1 } : book)),
                    }))
                  } 
                  // else {
                  //   set((state) => ({ cartBooks: [...state.cartBooks, { ...item, quantity: 1 }] }))
                  // }
                // })
              },
              addFromApi:(items)=>{
                items.forEach((item)=>{
                    const existingItem = get().cartBooks.find((book) => book.id === item.id) 
                    if(!existingItem){
                        set((state)=>({cartBooks:[...state.cartBooks,{...item}]}))
                    }
                })
              },
              removeFromApiCart: (id: number) => {
                return set((state) => ({ cartBooks: state.cartBooks.filter((item) => item.id !== id) }))
              },
              apiIncrement: (id: number) => {
                set((state) => ({
                    cartBooks: state.cartBooks.map((book) => (book.id === id ? { ...book, quantity: book.quantity + 1 } : book)),
                }))
              },
              apiDecrement: (id: number) => {
                set((state) => ({
                    cartBooks: state.cartBooks.map((book) =>
                    book.id === id && book.quantity > 1 ? { ...book, quantity: book.quantity - 1 } : book,
                  ),
                }))
              },
        }),
        {
            name: "apiStore",
            // storage: createJSONStorage(() => localStorage),
            skipHydration: true,
          },
    )
)

export default useApiCartStore
  