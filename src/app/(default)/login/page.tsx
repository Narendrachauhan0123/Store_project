import React from "react";
import LoginForm from "@components/login/loginForm";
import OtpLogin from "@components/login/otpLogin";

export default async function Page() {
  return (
    <div className="mx-3 lg:mx-auto">
      {/* <LoginForm /> */}
      <OtpLogin />
    </div>
  );
}
