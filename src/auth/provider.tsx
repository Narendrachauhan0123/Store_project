"use client";

import { API_ENDPOINTS } from "@api/api-endpoints";
import { getToken } from "@api/get-token";
import http from "@api/http";
import { IUser } from "@interfaces/Order";
import { ReactNode, createContext, useEffect, useState } from "react";


export interface IAuth {
  user?: IUser;
  isAuthenticated: boolean;
  wishlistProductIds: Array<number>;
}

const initialAuthData = {
  user: {},
  isAuthenticated: false,
  wishlistProductIds: []
}

export const AuthContext = createContext(initialAuthData as IAuth);

interface IResponseProp {
  user: IUser;
  isAuthenticated: boolean;
  wishlistProductIds: Array<number>;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authData, setAuthData] = useState({} as IResponseProp);
  const [wishlist, setWishlist] = useState([] as Array<number>);

  const getWishlist = async () => {
    const { data } = await http.get(API_ENDPOINTS.WISHLIST);
    if (data & data.lenght) {
      const ids = data?.map((a: any) => a.product_id);
      setWishlist(ids);
    }
  }

  const getUser = async () => {
    try {
      const { data } = await http.get(API_ENDPOINTS.USER);
      if (data.user) {
        setAuthData({
          user: data.user as IUser,
          isAuthenticated: true,
          wishlistProductIds: wishlist,
        })
      }
      setAuthData({
        user: data as IUser,
        isAuthenticated: true,
        wishlistProductIds: wishlist,
      })
    } catch (error) {
      setAuthData({
        isAuthenticated: false,
        user: {} as IUser,
        wishlistProductIds: wishlist,
      })
    }
  }

  useEffect(() => {
    getWishlist();
    getUser()
  }, [])

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
}
