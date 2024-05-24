import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { SaveAddress } from "@components/address/addressForm";
import { FormData } from "@components/address/checkoutAddress";
import Breadcrumbs from "@components/breadcrumb";
import Checkout from "@components/cart/checkout";
import GlobalSection from "@components/globalSection";
import { IAddress, ICoupen } from "@interfaces/index";
import { CITIES, STATES } from "@utils/constant";
import { getTokenFromCookies } from "@utils/helper";
import { revalidateTag } from "next/cache";
import React from "react";


async function getAddress() {
  try {
    return privateApi<IAddress>("frontend/address", {
      cache: "no-store",
    });
  } catch (error: any) {
    console.log({ error });
    return [];
  }
}

async function getCoupen() {
  try {
    const token = await getTokenFromCookies();
    if (!token) return [];
    return privateApi<ICoupen>("frontend/coupon", {
      next: { revalidate: 1800 },
    });
  } catch (error: any) {
    console.log({ error });
    return [];
  }
}

const CheckoutPage = async () => {
  const [address] = await getAddress();
  // console.log({ address });
  const [coupenData] = await getCoupen();

  const onSubmit = async (form: FormData) => {
    "use server";

    const first_name = form.first_name;
    const last_name = form.last_name;
    const phone = form.phone;
    const address = form.address;
    const appartment = form.appartment;
    const zip_code = form.zip_code;
    const city = form.city;
    const state = form.state;

    // const city = CITIES.find((city) => String(city.id) == city_code);
    // const state = STATES.find((state) => String(state.id) == state_code);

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
      
      const [res] = await privateApi<IAddress>(
        "frontend/address",
        body(payload),
        { method: "POST" }
      );
      revalidateTag("saved-address");
      // console.log(res);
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
          addressData={address ? address.data : []}
          // onEdit={onEdit}
          coupenData={coupenData}
        />
      </GlobalSection>
    </div>
  );
};

export default CheckoutPage;
