import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import AddAddress from "@components/address/addAddress";
import { SaveAddress } from "@components/address/addressForm";
import AddressList from "@components/address/addressList";
import Breadcrumbs from "@components/breadcrumb";
// import { Address,  IPostAddress } from "@interfaces/index";
import { revalidateTag } from "next/cache";
import { CITIES, STATES } from "@utils/constant";
import GlobalSection from "@components/globalSection";
import  { IPostAddress } from "@interfaces/Address"

// export async function getAddress() {
//   return privateApi<Address[]>("/address", {
//     next: { tags: ["saved-address"] },
//   });
// }

export default async function Page() {
  // const [address] = await getAddress();

  const onSubmit = async (form: SaveAddress) => {
    "use server";

    const full_name = form.full_name;
    const email = form.email;
    const phone = form.phone;
    const address = form.address;
    const pincode = form.pincode;
    const city_code = form.city;
    const state_code = form.state;

    const city = CITIES.find((city) => String(city.id) == city_code);
    const state = STATES.find((state) => String(state.id) == state_code);

    const data = { full_name, email, phone, address, pincode };

    try {
      const payload = {
        ...data,
        city: city?.name,
        state: state?.name,
      };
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

  const onEdit = async (editForm: SaveAddress) => {
    "use server";
    const id = editForm.id;
    const full_name = editForm.full_name;
    const email = editForm.email;
    const phone = editForm.phone;
    const address = editForm.address;
    const pincode = editForm.pincode;
    const city_code = editForm.city;
    const state_code = editForm.state;

    const city = CITIES.find((city) => String(city.id) == city_code);
    const state = STATES.find((state) => String(state.id) == state_code);

    const data = { full_name, email, phone, address, pincode };
    try {
      const payload = {
        ...data,
        city: city?.name,
        state: state?.name,
      };
      const [res] = await privateApi(`/address/${id}`, body(payload), {
        method: "POST",
      });
      revalidateTag("saved-address");
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const onDelete = async (id: number) => {
    "use server";
    try {
      const [res] = await privateApi(`/address/${id}`, {
        method: "DELETE",
      });
      revalidateTag("saved-address");
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="mx-3 lg:mx-auto mb-96">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Saved Address" />
      </div>

      <GlobalSection>
        <div>
          <div className="mb-6 flex justify-between ">
            <h1 className="flex items-center text-3xl sm:text-2xl md:text-2xl font-semibold text-[#2F2E41]">
              Saved Addresses
            </h1>
          </div>

          <AddAddress onSubmit={onSubmit} />
          <AddressList
            isCross
            showEditAddress
            // addressData={address}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      </GlobalSection>
    </div>
  );
}
