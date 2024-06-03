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
  isAuthenticated:boolean;
}

type AuthState = [IAuth | null, Dispatch<SetStateAction<IAuth | null>>];

export const AuthContext = createContext<AuthState>([null, () => {}]);

export function AuthProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: IAuth | null;
}) {
  return (
    <AuthContext.Provider value={useState<IAuth | null>(value)}>
      {children}
    </AuthContext.Provider>
  );
}
