"use client";

import { IUser } from "@interfaces/Order";

import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useState,
} from "react";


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

export function AuthProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: IAuth;
}) {


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
