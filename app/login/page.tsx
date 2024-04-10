import React from "react";
import LoginForm, { ILoginForm } from "components/login/loginForm";
import { cookies } from "next/headers";
import api from "api/dynamic";
import { redirect } from "next/navigation";
import { ILogin } from "interfaces";

export default async function Page() {
  const onSubmit = async (event: ILoginForm) => {
    "use server";

    console.log("h")
    const email = event.email;
    const password = event.password;
    let res:any
    try {
      const payload = { email: email, password: password };
      console.log(payload)
       res = await api.post<ILogin>("auth/login", payload);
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
    return res
  };

  return (
    <div className="mx-3 lg:mx-auto">
      <LoginForm onSubmit={onSubmit} />
    </div>
  );
}
