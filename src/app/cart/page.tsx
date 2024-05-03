import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { SaveAddress } from "@components/address/addressForm";
import Breadcrumbs from "@components/breadcrumb";
import CartTabs from "@components/cart/cartTabs";
import { IAddress, ICoupen, IPopularProducts } from "@interfaces/index";
import { revalidateTag } from "next/cache";
import { CITIES, STATES } from "@utils/constant";
import Cart from "@components/cart/cart";
import GlobalSection from "@components/globalSection";

async function getPopularProducts() {
  return privateApi<IPopularProducts>("frontend/product/popular-products", {
    next: { revalidate: 1800 },
  });
}

async function getCoupen() {
  try {
    return privateApi<ICoupen>("frontend/coupon", {
      next: { revalidate: 1800 },
    });
  } catch (error: any) {
    console.log({error})
    return [];
  }
}

// async function getPaymentOption() {
//   try {
//     return privateApi("frontend/payment-gateway?status=5", {
//       next: { revalidate: 1800 },
//     });
//   } catch (error: any) {
//     return null;
//   }
// }

// async function getAddress() {
//   try {
//     return privateApi<IAddress>("frontend/address", {
//       next: { tags: ["saved-address"] },
//     });
//   } catch (error: any) {
//     return null;
//   }
// }

export default async function Page() {
  const [popularProducts] = await getPopularProducts();
  const [coupenData] = await getCoupen();
  // const [paymentOption] = await getPaymentOption();
  // const [address] = await getAddress();

  // const onSubmit = async (form: SaveAddress) => {
  //   "use server";

  //   const full_name = form.full_name;
  //   const email = form.email;
  //   const phone = form.phone;
  //   const address = form.address;
  //   const country = form.country;
  //   const zip_code = form.zip_code;
  //   const city_code = form.city;
  //   const state_code = form.state;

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
  //     const [res] = await privateApi<IAddress>(
  //       "frontend/address",
  //       body(payload),
  //       { method: "POST" },
  //     );
  //     revalidateTag("saved-address");
  //     return res.data;
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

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
        <Breadcrumbs currentPageTitle=" My Cart" />
      </div>
      {/* <div>
        <CartTabs
          onSubmit={onSubmit}
          addressData={address ? address.data : []}
          onEdit={onEdit}
          popularProducts={popularProducts.data}
          coupenData={coupenData}
          paymentOption={paymentOption}
        />
      </div> */}

      <GlobalSection>
        <Cart coupenData={coupenData} popularProducts={popularProducts.data} />
      </GlobalSection>
    </div>
  );
}
