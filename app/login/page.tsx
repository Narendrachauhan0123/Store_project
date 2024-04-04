import React from "react";
import LoginForm from "components/login/loginForm";
import { cookies } from "next/headers";
import api from "api/dynamic";
import { ILogin } from "interfaces";
import { redirect } from "next/navigation";

export default async function Page() {
  const onSubmit = async (event: any) => {
    "use server";
    const email = event.get("email");
    const password = event.get("password");
    try {
      const payload = { email: email, password: password };
      // console.log(payload)
      const res = await api.post<ILogin>("auth/login", payload);
      // console.log("res", res)
      //   const encryptedSessionData = encrypt(data) // Encrypt your session data
      cookies().set("session", res.token, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 7, // One week
        path: "/",
      });
    } catch (error) {
      console.log(error);
    }
    const value = cookies().get("session")?.value;
    // console.log(value)
    if (value) {
      redirect("/");
    }
  };

  return (
    <div className="mx-3 lg:mx-auto">
      <LoginForm onSubmit={onSubmit} />
    </div>
  );
}
