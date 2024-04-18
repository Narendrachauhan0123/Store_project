import { getAuth } from "auth";
import { createRequest } from "./request";

export async function authenticatedRequest() {
  const headers: HeadersInit = {
    accept: "application/json",
  };
  const auth = await getAuth();
  console.log("auth inside routes",auth)
  if (auth?.token) {
    headers.Authorization = `Bearer ${auth.token}`;
  }
  return {
    headers,
  };
}

export const privateApi = createRequest("https://store.khanglobalstudies.com/api", authenticatedRequest);
