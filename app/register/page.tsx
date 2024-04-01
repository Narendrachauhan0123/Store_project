import api from "api/dynamic";
import RegisterForm from "components/register/registerForm";
import { IRegister } from "interfaces";
import { redirect } from "next/navigation";

export default async function Page() {
  const onSubmit = async (form: FormData) => {
    "use server";

    console.log("gfghtyhgvrtgfb");
    const name = form.get("name");
    const email = form.get("email");
    const phone = form.get("phone");
    const password = form.get("password");

    let res;

    try {
      const payload = { name, email, phone, password, country_code: "+91" };
      res = await api.post<IRegister>("auth/signup/register", payload);
    } catch (error) {
      console.log(error);
    }

    if (res) {
      console.log(res);
      redirect("/login");
    }
  };
  return (
    <div className="mx-3 sm:mx-auto">
      <RegisterForm onSubmit={onSubmit} />
    </div>
  );
}
