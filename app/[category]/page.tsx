import api from "api/dynamic"
import Breadcrumbs from "components/breadcrumb"
import Category from "components/seeAll/category"
import { ICategory, ICategoryWiseProducts, IWishlist } from "interfaces"
import { revalidateTag } from "next/cache"
import { getTokenFromCookies } from "utils/helper"

async function getCategoryProduct() {
  return await api.get<ICategory>("frontend/product-category", {next:{revalidate:1800}})
}

async function getWishlistData(token: string | undefined) {
  if (!token) {
    return null; 
  }
  await api.authorize()
  return await api.get<IWishlist>("frontend/product/wishlist-products", {cache:'no-store'})
}


export default async function Page({
  params,
  searchParams,
}: {
  params: { category: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}) {
  console.log(params.category)

  const token = await getTokenFromCookies()
  const categoryProduct = await getCategoryProduct()
  const wishlistData = await getWishlistData(token)


  const handleProductByCategory = async(category:string, sort_by:string)=> {
    "use server"
    console.log(sort_by)
    try {
      const res =await api.post<ICategoryWiseProducts>(`frontend/product/category-wise-products?category=${category}`,
      {
        sort_by: sort_by,
      })
      console.log({res})
      return res
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="mx-3 lg:mx-auto">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle={params.category} />
      </div>

      <div>
        <Category handleProductByCategory={handleProductByCategory} category={categoryProduct.data} wishlistData={wishlistData ? wishlistData.data : []} />
      </div>
    </div>
  )
}
