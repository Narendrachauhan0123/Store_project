import { getAuth } from "@auth/index";
import { createRequest } from "@api/request";

export async function authenticatedRequest() {
  const headers: HeadersInit = {
    accept: "application/json",
  };

  const auth = await getAuth();
  if (auth?.token) {
    headers.Authorization = `Bearer ${auth.token}`;
  }
  return {
    headers,
  };
}

export const privateApi = createRequest(
  // "https://admin3.khanglobalstudies.com/api",
  "https://cms.kgs.life/api",
  authenticatedRequest
);
