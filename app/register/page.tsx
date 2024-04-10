import api from "api/dynamic";
import RegisterForm, { IRegisterForm } from "components/register/registerForm";
import { IRegister } from "interfaces";
import { redirect } from "next/navigation";

export default async function Page() {
  const onSubmit = async (form: IRegisterForm): Promise<IRegister | undefined>  => {
    "use server";

    console.log("gfghtyhgvrtgfb");
    const name = form.name;
    const email = form.email;
    const phone = form.phone;
    const password = form.password;

    try {
      const payload = { name, email, phone, password, country_code: "+91" };
      console.log({payload})
      const res = await api.post<IRegister>("auth/signup/register", payload);
      console.log(res)
       return res
    } catch (error) {
      console.log(error);
    }

  };
  return (
    <div className="mx-3 lg:mx-auto">
      <RegisterForm onSubmit={onSubmit} />
    </div>
  );
}
