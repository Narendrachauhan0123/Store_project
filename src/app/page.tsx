import { privateApi } from "@api/privateApi";
import GlobalSection from "@components/globalSection";
import AppCards from "@components/home/appCards";
import BookSections from "@components/home/bookSections";
import Carousel from "@components/home/carousel";
import CategoriesSection from "@components/home/categoriesSection";
import FooterSection from "@components/home/footerSection";
import SpecialOffers from "@components/home/specialOffers";
import { ICategory,  IWishlist,  ProductCategory } from "@interfaces/index";
import Image from "next/image";
import { useEffect } from "react";

async function getCategories() {
  return privateApi<ICategory>("frontend/product-category", {
    next: { revalidate: 1800 },
  });
}

async function getCategoryProducts() {
  return privateApi<ProductCategory>("frontend/product-category/product", {
    next: { revalidate: 1800 },
  });
}

async function getWishlistData() {
  return privateApi<IWishlist>('frontend/product/wishlist-products',{cache:'no-store'})
}

export default async function Page() {
  const [categories] = await getCategories();
  const [categoryProducts] = await getCategoryProducts();
  // console.log(categoryProducts);
  const [wishlistData] = await getWishlistData();

  

  const bannerImages = [
    { img: "images/navbar.png", link: "" },
    { img: "images/navbar.png", link: "" },
    { img: "images/navbar.png", link: "" },
    { img: "images/navbar.png", link: "" },
  ];

  

  return (
    <div className="mt-3 hideScrollbar">
      <div className="px-3  lg:px-10 ">
        <Carousel
          numberOfItems={1}
          numberItemScroll={1}
          leftArrow="white"
          rightArrow="white"
        >
          {bannerImages.map((banner, index) => (
            <div className="w-full" key={index}>
              <Image
                src={banner.img}
                alt="banner-image"
                width={0}
                height={0}
                className="w-full"
              />
            </div>
          ))}
        </Carousel>
      </div>

      <GlobalSection className="px-3 lg:px-0">
        <CategoriesSection categories={categories.data} />
      </GlobalSection>

      <GlobalSection className="mt-8 md:mt-16 px-3 lg:px-0">
        <BookSections categoryProducts={categoryProducts} wishlistData={wishlistData.data}  />
      </GlobalSection>

      <GlobalSection className="mt-32 px-3 lg:px-0">
        <SpecialOffers isDiscover />
      </GlobalSection>

      <AppCards />

      <div className="mt-48 ">
        <FooterSection />
      </div>
    </div>
  );
}
