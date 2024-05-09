import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { SaveAddress } from "@components/address/addressForm";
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
      cache:"no-store",
    });
  } catch (error: any) {
    console.log({error})
    return [];
    
  }
}

async function getCoupen() {
  try {
    const token = await getTokenFromCookies()
    if(!token) return []
    return privateApi<ICoupen>("frontend/coupon", {
      next: { revalidate: 1800 },
    });
  } catch (error: any) {
    console.log({error})
    return [];
  }
}

const CheckoutPage = async () => {
  const [address] = await getAddress();
  console.log({address})
  const [coupenData] = await getCoupen();

  const onSubmit = async (form: SaveAddress) => {
    "use server";

    const full_name = form.full_name;
    const email = form.email;
    const phone = form.phone;
    const address = form.address;
    const country = form.country;
    const zip_code = form.zip_code;
    const city_code = form.city;
    const state_code = form.state;

    const city = CITIES.find((city) => String(city.id) == city_code);
    const state = STATES.find((state) => String(state.id) == state_code);

    const data = { full_name, email, phone, address, country, zip_code };

    try {
      const payload = {
        ...data,
        country_code: "+91",
        city: city?.name,
        state: state?.name,
      };
      const [res] = await privateApi<IAddress>(
        "frontend/address",
        body(payload),
        { method: "POST" }
      );
      revalidateTag("saved-address");
      console.log(res.data)
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  // const onEdit = async (editForm: SaveAddress) => {
  //   "use server";
  //   const id = editForm.id;
  //   const full_name = editForm.full_name;
  //   const email = editForm.email;
  //   const phone = editForm.phone;
  //   const address = editForm.address;
  //   const country = editForm.country;
  //   const zip_code = editForm.zip_code;
  //   const city_code = editForm.city;
  //   const state_code = editForm.state;

  //   const city = CITIES.find((city) => String(city.id) == city_code);
  //   const state = STATES.find((state) => String(state.id) == state_code);

  //   const data = { full_name, email, phone, address, country, zip_code };
  //   try {
  //     const payload = {
  //       ...data,
  //       country_code: "+91",
  //       city: city?.name,
  //       state: state?.name,
  //     };
  //     const [res] = await privateApi(`frontend/address/${id}`, body(payload), {
  //       method: "POST",
  //     });
  //     revalidateTag("saved-address");
  //     return res;
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs category={{ name: "My Cart", url: "cart" }} currentPageTitle="Shipping" />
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
