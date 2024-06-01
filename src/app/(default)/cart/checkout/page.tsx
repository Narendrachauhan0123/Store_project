import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { getAddress } from "@app/(default)/saved-addresses/page";
import { SaveAddress } from "@components/address/addressForm";
import { FormData } from "@components/address/checkoutAddress";
import Breadcrumbs from "@components/breadcrumb";
import Checkout from "@components/cart/checkout";
import GlobalSection from "@components/globalSection";
import { revalidateTag } from "next/cache";
import React from "react";


const CheckoutPage = async () => {
  const [address] = await getAddress();

  const onSubmit = async (form: FormData) => {
    "use server";

    const first_name = form.first_name;
    const last_name = form.last_name;
    const phone = form.phone;
    const address = form.address;
    const appartment = form.appartment;
    const zip_code = form.pincode;
    const city = form.city;
    const state = form.state;
    const data = { phone, zip_code };

    try {
      const payload = {
        ...data,
        full_name: first_name + " " + last_name,
        address: address + " " + appartment,
        city: city,
        state: state,
      };
      // console.log(payload)
      
      const [res] = await privateApi<IPostAddress>(
        "/address",
        body(payload),
        { method: "POST" }
      );
      revalidateTag("saved-address");
      return res;
    } catch (error) {
      console.log(error);
     
    }
  };

  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs
          category={{ name: "My Cart", url: "cart" }}
          currentPageTitle="Shipping"
        />
      </div>

      <GlobalSection className="px-3">
        <Checkout
          onSubmit={onSubmit}
          addressData={address ? address : []}
          couponData={couponData}
        />
      </GlobalSection>
    </div>
  );
};

export default CheckoutPage;
