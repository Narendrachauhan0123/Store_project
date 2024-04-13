import api from "api/dynamic"
import Breadcrumbs from "components/breadcrumb"
import CartTabs from "components/cart/cartTabs"
import { IAddress, ICoupen, IPopularProducts } from "interfaces"
import { revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import { CITIES, STATES } from "utils/constant"

async function getPopularProducts() {
  return await api.get<IPopularProducts>("frontend/product/popular-products", { next: { revalidate: 1800 } })
}

async function getCoupen() {
  try {
    return await api.get<ICoupen>("frontend/coupon", { next: { revalidate: 1800 } })
  } catch (error:any) {
    return null
  }
}

async function getPaymentOption() {
  try {
    await api.authorize()
    return await api.get("frontend/payment-gateway?status=5", { next: { revalidate: 1800 } })
  } catch (error:any) {
    return null
  }
}

async function getAddress() {

  try {
    await api.authorize()
    return await api.get<IAddress>("frontend/address", { next: { tags: ['saved-address'] } })
  } catch (error:any) {
    return null
  }
 
}

export default async function Page() {
  const popularProducts = await getPopularProducts()
  const coupenData = await getCoupen()
  const paymentOption = await getPaymentOption()
  const address = await getAddress()

  // console.log(coupenData)

  const onSubmit = async (form: FormData) => {
    "use server"
    // console.log("fh")
    // console.log(form)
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

    const data = { full_name, email, phone, address, country, zip_code }

    try {
      const payload = { ...data, country_code: "+91", city: city?.name, state: state?.name }
      // console.log("payload", payload)
      await api.authorize()
      const res = await api.post<IAddress>("frontend/address", payload)
      revalidateTag('saved-address')
      console.log(res.data)
      // event.set("full_name", "");

      // if(res.data){
      //   const address = await getAddress()
      // }
    } catch (error) {
      console.log(error)
    }
  }

  const onEdit = async (editForm: FormData) => {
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

    const data = { full_name, email, phone, address, country, zip_code }
    try {
      const payload = { ...data, country_code: "+91", city: city?.name, state: state?.name }
      // console.log(payload)
      await api.authorize()
      const res = await api.put(`frontend/address/${id}`, payload)
      console.log(res)
      revalidateTag('saved-address')
      return res
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="mx-3 lg:mx-auto ">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle=" My Cart" />
      </div>
      <div>
        <CartTabs
          onSubmit={onSubmit}
          addressData={address?address.data:[]}
          onEdit={onEdit}
          popularProducts={popularProducts.data}
          coupenData={coupenData}
          paymentOption={paymentOption}
        />
      </div>
    </div>
  )
}
