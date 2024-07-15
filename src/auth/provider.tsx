"use client";

import { API_ENDPOINTS } from "@api/api-endpoints";
import http from "@api/http";
import { IUser } from "@interfaces/Order";
import { ReactNode, createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { AUTH_TOKEN, setToken } from ".";

export interface IAuth {
  user?: IUser;
  isAuthenticated: boolean;
}

const initialAuthData = {
  user: {},
  isAuthenticated: false,
};

export const AuthContext = createContext(initialAuthData as IAuth);

interface IResponseProp {
  user: IUser;
  isAuthenticated: boolean;
}

export function AuthProvider({
  children,
  token,
}: {
  children: ReactNode;
  token: string;
}) {
  const [authData, setAuthData] = useState({} as IResponseProp);
  const getUser = async () => {
    if (!token) return;
    try {
      if (token) {
        setAuthData({
          user: {} as IUser,
          isAuthenticated: true,
        });
      }
      const { data} = await http.get(API_ENDPOINTS.USER);
      setAuthData({
        user: data as IUser,
        isAuthenticated: true,
      });
    } catch (error) {
      setAuthData({
        isAuthenticated: false,
        user: {} as IUser,
      });
    }
  };
  console.log({token})
  useEffect(() => {
    // setToken(token)
    getUser();
  }, [token]);

  return (
    <AuthContext.Provider value={authData}>{children}</AuthContext.Provider>
  );
}
