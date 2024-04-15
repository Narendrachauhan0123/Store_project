import api from "api/dynamic"
import AppCards from "components/home/appCards"
import BookSections from "components/home/bookSections"
import Carousel from "components/home/carousel"
import Categories from "components/home/categories"
import { ICategory, ProductCategory } from "interfaces"
import Image from "next/image"

async function getCategories() {
  return await api.get<ICategory>("frontend/product-category", {next:{revalidate: 1800}})
}

async function getCategoryProducts() {
  return await api.get<ProductCategory>("frontend/product-category/product", {next:{revalidate: 1800}})
}

export default async function Page() {
  const categories = await getCategories()
  const categoryProducts = await getCategoryProducts()

  const bannerImages = [
    { img: "images/navbar.png", link: "" },
    { img: "images/navbar.png", link: "" },
    { img: "images/navbar.png", link: "" },
    { img: "images/navbar.png", link: "" },
  ]

  return (
    <div className="mx-3 lg:mx-auto mb-20 ">
      <div className="mb-8 md:mb-7 lg:mb-10">
        <Carousel numberOfItems={1} numberItemScroll={1} leftArrow="white" rightArrow="white">
          {bannerImages.map((banner, index) => (
            <div className="w-full" key={index}>
              <img className="w-full" src={banner.img} />
            </div>
          ))}
        </Carousel>
      </div>

      <Categories categories={categories.data} />
      {/* <div className="w-52 h-52 bg-red-200">
      <Image src="/images/book-image.png" quality={100} alt="book" width={0} height={0} className="h-full w-full object-cover border-2 border-red-400"/>
      </div> */}

      <BookSections categoryProducts={categoryProducts} />

      <AppCards />
    </div>
  )
}
