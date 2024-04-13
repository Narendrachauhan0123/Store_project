import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IToken{
    token: string | null
    addToken:(value:string)=>void
    removeToken:() => void
}

const useTokenStore = create(
    persist<IToken>(
        (set, get)=>({
            token:null,
            addToken:(value)=>set({token:value}),
            removeToken:()=>set({token:null}) 
        }),
        {
            name: "token",
            skipHydration: true,
        }
    )
)

export default useTokenStore