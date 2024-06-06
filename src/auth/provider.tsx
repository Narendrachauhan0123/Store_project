"use client";

import { API_ENDPOINTS } from "@api/api-endpoints";
import { getToken } from "@api/get-token";
import http from "@api/http";
import { IUser } from "@interfaces/Order";
import { ReactNode, createContext, useEffect, useState } from "react";


export interface IAuth {
  user?: IUser;
  isAuthenticated: boolean;
}

const initialAuthData = {
  user: {},
  isAuthenticated: false
}

export const AuthContext = createContext(initialAuthData as IAuth);

interface IResponseProp {
  user: IUser;
  isAuthenticated: boolean;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authData, setAuthData] = useState({} as IResponseProp)

  const getUser = async () => {
    try {
      const { data } = await http.get(API_ENDPOINTS.USER);
      if (data.user) {
        setAuthData({
          user: data.user as IUser,
          isAuthenticated: true
        })
      }
      setAuthData({
        user: data as IUser,
        isAuthenticated: true
      })
    } catch (error) {
      setAuthData({
        isAuthenticated: false,
        user: {} as IUser,
      })
    }
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
}
