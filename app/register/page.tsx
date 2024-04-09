import api from "api/dynamic";
import RegisterForm, { IRegister } from "components/register/registerForm";
import { redirect } from "next/navigation";

export default async function Page() {
  const onSubmit = async (form: IRegister) => {
    "use server";

    console.log("gfghtyhgvrtgfb");
    const name = form.name;
    const email = form.email;
    const phone = form.phone;
    const password = form.password;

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
    <div className="mx-3 lg:mx-auto">
      <RegisterForm onSubmit={onSubmit} />
    </div>
  );
}
