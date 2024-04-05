"use client";

import AppAlert from "components/appAlert";
import Button from "components/customButton";
import CustomField from "components/customField";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { VALIDATOR } from "utils/constant";

interface IProfileData {
  name: string;
  email: string;
  phone: number;
  username: string;
  country_code: number;
}

export default function ProfileForm({ onSubmit, data }: any) {
  const router = useRouter();
  const [showAlert, setShowAlert] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<IProfileData>();

  const handleProfile = async (formData: FormData) => {
    try {
      const res = await onSubmit(formData);
      
      router.refresh();
      setShowAlert(true);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form action={handleProfile} className="mb-96">
        <div className="mb-7 rounded-lg border px-10 pb-12 pt-7 box-shadow">
          <h2 className="mb-9 text-3xl font-semibold">Profile Detail</h2>

          <h4 className="mb-4 text-lg font-semibold">Personal Detail:</h4>

          <div className=" w-11/12 sm:flex">
            <div className="w-full sm:w-1/2">
              <CustomField
                title="NAME"
                register={register("name", VALIDATOR.name)}
                errors={errors?.name}
                message={errors.name?.message}
                placeholder="Name"
                type="text"
                defaultValue={data?.name}
                basicInput
                isTwoFields
              />
            </div>

            <div className="w-1/2">
              <CustomField
                title="USER NAME"
                register={register("username")}
                errors={errors?.username}
                message={errors.username?.message}
                placeholder="User Name"
                type="text"
                defaultValue={data?.username}
                lockIcon
                readonly
                basicInput
              />
            </div>
          </div>

          <div className="w-11/12 mt-3">
            <CustomField
              title="EMAIL ID"
              register={register("email", VALIDATOR.email)}
              errors={errors?.email}
              message={errors.email?.message}
              placeholder="Email"
              type="email"
              defaultValue={data?.email}
              basicInput
            />
          <div className=" mt-3">
            <CustomField
              title="PHONE NUMBER"
              register={register("phone")}
              errors={errors?.phone}
              message={errors.phone?.message}
              placeholder="Phone Number"
              type="text"
              defaultValue={data?.phone}
              lockIcon
              readonly
              basicInput
            />
          </div>


          <div className="mt-3">
            <CustomField
              title="COUNTRY CODE"
              register={register("country_code")}
              errors={errors?.country_code}
              message={errors.country_code?.message}
              placeholder="Country Code"
              type="text"
              defaultValue={data?.country_code}
              lockIcon
              readonly
              basicInput
            />
          </div>
          </div>
          <div>
            <Button
              name="Save"
              type="filled"
              className="mt-4 rounded-lg   px-8 text-2xl "
            />
          </div>
        </div>
      </form>

      <AppAlert
        show={showAlert}
        onClose={()=>setShowAlert(false)}
        message="Data Saved Successfully ! "
      />
    </>
  );
}
