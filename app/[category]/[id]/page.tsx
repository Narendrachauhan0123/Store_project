import api from "api/dynamic"
import Breadcrumbs from "components/breadcrumb"
import DataSectionCarousel from "components/home/dataSectionCarousel"
import BookDetails from "components/productDetails/bookDetails"
import DescReview from "components/productDetails/descReview"
import Faqs from "components/productDetails/faqs"
import ShimmerComponent from "components/shimmerComponent"
import { IPopularProducts, IProductDetail, IWishlist } from "interfaces"

async function getPopularProducts() {
  return api.get<IPopularProducts>("frontend/product/popular-products", { cache: "no-store" })
}

async function getProductDetail(category: string) {
  return api.get<IProductDetail>(`frontend/product/show/${category}`, { cache: "no-store" })
}

async function getWishlistData(){
  return api.get<IWishlist>("frontend/product/wishlist-products", {cache:'no-store'})
}

export default async function Page({
  params,
  searchParams,
}: {
  params: { category: string; id: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}) {
  console.log(params.category)
  const popularProducts = await getPopularProducts()
  const productDetail = await getProductDetail(params.category)
  const wishlistData = await getWishlistData()


  const submitReview = async (form: FormData) => {
    "use server"

    // console.log("gfghtyhgvrtgfb")
    const star = form.get("star")
    const review = form.get("review")

    try {
      const payload = { star: star, review:review, product_id: productDetail.data.id }
      // console.log(payload)
      const res = await api.post(`frontend/product-review`, payload)
      // console.log(res)
    } catch (error) {
      console.log(error)
    }

  
  }

  return (
    <>
      <div className="mx-3 sm:mx-auto ">
        <div className="mb-10 mt-8">
          <Breadcrumbs currentPageTitle={"Product Detail"} />
        </div>
        <div className="mx-5">
          <BookDetails data={productDetail.data} wishlistData={wishlistData.data}  />
          <DescReview data={productDetail.data} submit={submitReview} />
          <Faqs />
        </div>
        {popularProducts ? (
          <div className="mt-10  px-2 pb-7 ">
            <DataSectionCarousel
              id={popularProducts?.data.map((data) => data.id).toString()}
              bookData={popularProducts?.data}
              heading="Popular Products"
              slug="popular-products"
              headingStyle="pl-10 text-2xl "
            />
          </div>
        ) : (
          <div className="mt-10">
            <ShimmerComponent type="book" />
          </div>
        )}
      </div>
    </>
  )
}
