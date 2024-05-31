"use client";

import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useState,
} from "react";

export interface IUser {
  id: number;
  name: string;
  phone: string;
  email: string;
  username: string;
  balance: string;
  currency_balance: string;
  image: string;
  role_id: number;
  country_code: string;
  order: number;
  create_date: string;
  update_date: string;
}

export interface Auth {
  user: IUser;
  token: string;
}

type AuthState = [Auth | null, Dispatch<SetStateAction<Auth | null>>];

export const AuthContext = createContext<AuthState>([null, () => {}]);

export function AuthProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: Auth | null;
}) {
  return (
    <AuthContext.Provider value={useState<Auth | null>(value)}>
      {children}
    </AuthContext.Provider>
  );
}
