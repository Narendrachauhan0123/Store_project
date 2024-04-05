import api from "api/dynamic"
import Breadcrumbs from "components/breadcrumb"
import Category from "components/seeAll/category"
import { ICategory, IWishlist } from "interfaces"

async function getCategoryProduct() {
  return api.get<ICategory>("frontend/product-category", {next:{revalidate:1800}})
}

async function getWishlistData(){
  return api.get<IWishlist>("frontend/product/wishlist-products", {cache:'no-store'})
}

export default async function Page({
  params,
  searchParams,
}: {
  params: { category: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}) {
  // console.log(params.category)

  const categoryProduct = await getCategoryProduct()
  const wishlistData = await getWishlistData()

  return (
    <div className="mx-3 lg:mx-auto">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle={params.category} />
      </div>

      <div>
        <Category category={categoryProduct.data} wishlistData={wishlistData.data} />
      </div>
    </div>
  )
}
