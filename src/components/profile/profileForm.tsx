"use client";
import Button from "@components/customButton";
import CustomField from "@components/customField";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { VALIDATOR } from "@utils/constant";

export interface IProfileData {
  name: string;
  email: string;
  phone: number;
  username: string;
  country_code: number;
}

export default function ProfileForm({ onSubmit, data }: any) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<IProfileData>();

  const handleProfile: SubmitHandler<IProfileData> = async (
    formData: IProfileData,
  ) => {
    setIsLoading(true);
    try {
      const res = await onSubmit(formData);
      if (res) {
        toast.success("Profile Updated Successfully");
        router.refresh();
        setIsLoading(false);
      } else {
        toast.error("Something went wrong");
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(handleProfile)} className="mb-96">
        <div className="mb-7 rounded-lg border px-10 pb-12 pt-7 box-shadow">
          <h2 className="mb-9 text-3xl font-semibold">Profile Detail</h2>

          <h4 className="mb-4 text-lg font-semibold">Personal Detail:</h4>

          <div className=" w-11/12 sm:flex">
            <div className="w-full sm:w-1/2">
              <CustomField
                title="NAME"
                register={register}
                field="name"
                validator={VALIDATOR.name}
                errors={errors}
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
                register={register}
                field="username"
                validator="text"
                errors={errors}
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
              register={register}
              field="email"
              validator={VALIDATOR.email}
              errors={errors}
              message={errors.email?.message}
              placeholder="Email"
              type="email"
              defaultValue={data?.email}
              basicInput
            />
            <div className=" mt-3">
              <CustomField
                title="PHONE NUMBER"
                register={register}
                field="phone"
                validator={VALIDATOR.phone}
                errors={errors}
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
                register={register}
                field="country_code"
                validator={VALIDATOR.country_code}
                errors={errors}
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
              className="mt-4 rounded-lg font-semibold py-2.5  px-8 text-2xl flex justify-center items-center"
              isLoading={isLoading}
            />
          </div>
        </div>
      </form>
    </>
  );
}
