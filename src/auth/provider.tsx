"use client";

import { API_ENDPOINTS } from "@api/api-endpoints";
import http from "@api/http";
import { IUser } from "@interfaces/Order";
import { ReactNode, createContext, useEffect, useState } from "react";


export interface IAuth {
  user?: IUser;
  isAuthenticated: boolean;
}

type AuthState = IAuth;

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
      const { data } = await http.get(API_ENDPOINTS.LOGIN);
      console.log(data)
      setAuthData({
        user: data.user,
        isAuthenticated: true
      });
    } catch (error) {
      console.log(error)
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
