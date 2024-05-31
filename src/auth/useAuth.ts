"use client";

import { useContext } from "react";
import { AuthContext } from "@auth/provider";

export function useAuth() {
  const [auth] = useContext(AuthContext);
  return auth;
}

export function useUser() {
  return useAuth()?.user;
}

export function useToken() {
  return useAuth()?.token;
}
