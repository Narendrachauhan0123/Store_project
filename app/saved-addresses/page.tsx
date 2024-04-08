import api from "api/dynamic"
import AddAddress from "components/address/addAddress"
import AddressList from "components/address/addressList"
import Breadcrumbs from "components/breadcrumb"
import { IAddress } from "interfaces"
import { revalidateTag } from "next/cache"
import { CITIES, STATES } from "utils/constant"

async function getAddress() {
  return api.get<IAddress>("frontend/address", {next:{tags:['saved-address']}})
}

export default async function Page() {
  const address = await getAddress()

  // console.log(address)

  const onSubmit = async (form: FormData) => {
    "use server"
  
    const full_name = form.get("full_name")
    const email = form.get("email")
    const phone = form.get("phone")
    const address = form.get("address")
    const country = form.get("country")
    const zip_code = form.get("zip_code")
    const city_code = form.get("city")
    const state_code = form.get("state")
    
    const city = CITIES.find((city) => String(city.id) == city_code)
    const state = STATES.find((state) => String(state.id) == state_code)

    const data = {full_name, email, phone, address, country, zip_code}
  
    try {
      const payload = { ...data, country_code: "+91", city: city?.name, state: state?.name }
      const res = await api.post<IAddress>("frontend/address", payload)
      // console.log(res)
      revalidateTag('saved-address')
      return res.data

    } catch (error) {
      console.log(error)
    }
  }

  const onEdit = async (editForm:FormData) => {
    "use server"
    const id = editForm.get("id")
    const full_name = editForm.get("full_name")
    const email = editForm.get("email")
    const phone = editForm.get("phone")
    const address = editForm.get("address")
    const country = editForm.get("country")
    const zip_code = editForm.get("zip_code")
    const city_code = editForm.get("city")
    const state_code = editForm.get("state")
    
      
    const city = CITIES.find((city) => String(city.id) == city_code)
    const state = STATES.find((state) => String(state.id) == state_code)

    const data = {full_name, email, phone, address, country, zip_code}
    try {
      const payload = { ...data, country_code: "+91", city: city?.name, state: state?.name }
      // console.log(payload)
      const res = await api.put(`frontend/address/${id}`, payload)
      revalidateTag('saved-address')
      return res
     
    } catch (error) {
      console.log(error)
    }
  }

  const onDelete = async(id:number) => {
    "use server"
    try {
      const res = api.delete(`frontend/address/${id}`)
      revalidateTag('saved-address')
      return res
    } catch (error) {
      console.log(error)
    }
  }
  // console.log(address)
  return (
    <div className="mx-3 lg:mx-auto mb-96">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Saved Address" />
      </div>

      <div>
        <div className="mb-6 flex justify-between ">
          <h1 className="flex items-center text-3xl text-gray-800 sm:text-2xl md:text-2xl font-semibold text-[#2F2E41]">Saved Addresses</h1>
        </div>
        
        <AddAddress onSubmit={onSubmit} />
        <AddressList isCross showEditAddress addressData={address.data} onEdit={onEdit} onDelete={onDelete} />
        
      </div>
    </div>
  )
}


