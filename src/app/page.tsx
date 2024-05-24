// import { privateApi } from "@api/privateApi";
// import GlobalSection from "@components/globalSection";
// import AppCards from "@components/home/appCards";
// import BookSections from "@components/home/bookSections";
// import Carousel from "@components/home/carousel";
// import CategoriesSection from "@components/home/categoriesSection";
// import FooterSection from "@components/home/footerSection";
// import SpecialOffers from "@components/home/specialOffers";
// import RecentlyViewed from "@components/productDetails/recentlyViewed";
// import {
//   IBanner,
//   ICategory,
//   IPopularProducts,
//   IPromotion,
//   ITrendy,
//   IWishlist,
//   PopularProduct,
//   ProductCategory,
// } from "@interfaces/index";
// import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
// import Image from "next/image";
// import { useEffect } from "react";

// async function getCategories() {
//   return privateApi<ICategory>("frontend/product-category", {
//     next: { revalidate: 1800 },
//   });
// }

// async function getCategoryProducts() {
//   return privateApi<ProductCategory>("frontend/product-category/product", {
//     next: { revalidate: 1800 },
//   });
// }

// async function getWishlistData() {
//   return privateApi<IWishlist>('frontend/product/wishlist-products',{cache:'no-store'})
// }

// export default async function Page() {
//   const [categories] = await getCategories();
//   const [categoryProducts] = await getCategoryProducts();
//   // console.log(categoryProducts);
//   const [wishlistData] = await getWishlistData();

  

//   const bannerImages = [
//     { img: "images/navbar.png", link: "" },
//     { img: "images/navbar.png", link: "" },
//     { img: "images/navbar.png", link: "" },
//     { img: "images/navbar.png", link: "" },
//   ];

  

//   return (
//     <div className="mt-3 hideScrollbar">
//       <div className="px-3  lg:px-10 max-w-[1446px] mx-auto">
//         <Carousel
//           numberOfItems={1}
//           numberItemScroll={1}
//           leftArrow="white"
//           rightArrow="white"
//         >
//           {banner.data.map((banner, index) => (
//             <div className="w-full " key={index}>
//               <Image
//                 src={banner.img}
//                 alt="banner-image"
//                 width={0}
//                 height={0}
//                 className="w-full xl:h-[55vh] "
                
//               />
//             </div>
//           ))}
//         </Carousel>
//       </div>

//       <GlobalSection className="px-3 lg:px-0">
//         <CategoriesSection categories={categories.data} />
//       </GlobalSection>

//       <GlobalSection className="mt-16">
//         <div className=" grid grid-cols-3 gap-12">
//           {promotion.data
//             .filter((data) => data.type == 5)
//             .map((image, index) => (
//               <div key={index}>
//                 <Image
//                   src={image.preview}
//                   alt="promotion-image"
//                   width={0}
//                   height={0}
//                   className="w-full"
//                 />
//               </div>
//             ))}
//         </div>
//       </GlobalSection>

//       <GlobalSection className="px-3 lg:px-0 my-20">
//         <Trendy
//           trendyProducts={trendyProducts.data}
//           wishlistData={wishlistData.data}
//         />
//       </GlobalSection>

//       <GlobalSection className="h-full mt-20">
//         <div>
//           {promotion.data
//             .filter((data) => data.type == 10)
//             .map((image, index) => (
//               <div key={index}>
//                 <Image
//                   src={image.preview}
//                   alt="Offer Banner"
//                   width={0}
//                   height={0}
//                   className="w-full mx-auto"
//                   objectFit="cover"
//                 />
//               </div>
//             ))}
//         </div>
//       </GlobalSection>

//       <GlobalSection className="px-3 lg:px-0 mt-20">
//         <PopularSection
//           popularProducts={popularProducts.data}
//           wishlistData={wishlistData.data}
//         />
//       </GlobalSection>

//       <GlobalSection className="mb-32 mt-20">
//         <RecentlyViewed />
//       </GlobalSection>

//       {/* <GlobalSection className="mt-8 md:mt-16 px-3 lg:px-0">
//         <BookSections categoryProducts={categoryProducts} wishlistData={wishlistData.data}  />
//       </GlobalSection>

//       <GlobalSection className="mt-32 px-3 lg:px-0">
//         <SpecialOffers isDiscover />
//       </GlobalSection>

//       <AppCards />

//       <div className="mt-48 ">
//         <FooterSection />
//       </div>
//     </div>
//   );
// }


import { Offer1, Offer2, Offer3, OfferBanner2 } from "@Image/index";
import { privateApi } from "@api/privateApi";
import BookCard from "@components/cards/bookCard";
import GlobalSection from "@components/globalSection";
import AppCards from "@components/home/appCards";
import BookSections from "@components/home/bookSections";
import Carousel from "@components/home/carousel";
import CategoriesSection from "@components/home/categoriesSection";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import FooterSection from "@components/home/footerSection";
import PopularSection from "@components/home/popularSection";
import SpecialOffers from "@components/home/specialOffers";
import Trendy from "@components/home/trendy";
import {
  IBanner,
  ICategory,
  IPopularProducts,
  IPromotion,
  ITrendy,
  IWishlist,
  PopularProduct,
  ProductCategory,
} from "@interfaces/index";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import Image from "next/image";
import Link from "next/link";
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

export async function getWishlistData() {
  return privateApi<IWishlist>("frontend/product/wishlist-products", {
    cache: "no-store",
  });
}

export async function getPopularProducts() {
  return privateApi<IPopularProducts>("frontend/product/popular-products", {
    next: { revalidate: 1800 },
  });
}

export async function getTrendyCollection() {
  return privateApi<ITrendy>("frontend/product-section", {
    next: { revalidate: 1800 },
  });
}

async function getPromtions() {
  return privateApi<IPromotion>("frontend/promotion", {
    // next: { revalidate: 1800 },
    cache: "no-store",
  });
}

async function getBanner(){
  return privateApi<IBanner>("frontend/slider", {
    next:{revalidate:1800}
  })
}

export default async function Page() {
  const [categories] = await getCategories();
  const [categoryProducts] = await getCategoryProducts();
  // console.log(categoryProducts);
  const [wishlistData] = await getWishlistData();
  const [popularProducts] = await getPopularProducts();
  // console.log(popularProducts.data)
  const [trendyProducts] = await getTrendyCollection();
  // console.log(trendyProducts.data.map((data)=>data.products));
  const [promotion] = await getPromtions();
  // console.log(promotion)
  const [banner] = await getBanner()


  return (
    <div className="mt-3 hideScrollbar">
      <GlobalSection className="px-3 lg:px-0">
        <Carousel
          numberOfItems={1}
          numberItemScroll={1}
          leftArrow="white"
          rightArrow="white"
        >
          {banner.data.map((banner:any, index:number) => (
            <div className="w-full" key={index}>
              <Image
                src={banner.image}
                alt="banner-image"
                width={0}
                height={0}
                className="w-full xl:h-[55vh]"
                
              />
            </div>
          ))}
        </Carousel>
      </GlobalSection>

      <GlobalSection className="px-3 lg:px-0">
        <CategoriesSection categories={categories.data} />
      </GlobalSection>

      <GlobalSection className="mt-16">
        <div className=" grid grid-cols-3 gap-12">
          {promotion.data
            .filter((data:any) => data.type == 5)
            .map((image:any, index:number) => (
              <Link href={"/promotions/" + image.slug} key={index}>
                <Image
                  src={image.preview}
                  alt="promotion-image"
                  width={0}
                  height={0}
                  className="w-full"
                />
              </Link>
            ))}
        </div>
      </GlobalSection>

      <GlobalSection className="px-3 lg:px-0 my-20">
        <Trendy
          trendyProducts={trendyProducts.data}
          wishlistData={wishlistData.data}
        />
      </GlobalSection>

      <GlobalSection className="h-full mt-20">
        <div>
          {promotion.data
            .filter((data:any) => data.type == 10)
            .map((image:any, index:any) => (
              <Link href={"/promotions/" + image.slug} key={index}>
                <Image
                  src={image.preview}
                  alt="Offer Banner"
                  width={0}
                  height={0}
                  className="w-full mx-auto"
                  objectFit="cover"
                />
              </Link>
            ))}
        </div>
      </GlobalSection>

      <GlobalSection className="px-3 lg:px-0 mt-20">
        <PopularSection
          popularProducts={popularProducts.data}
          wishlistData={wishlistData.data}
        />
      </GlobalSection>

      {/* <GlobalSection className="mt-8 md:mt-16 px-3 lg:px-0">
        <BookSections categoryProducts={categoryProducts} wishlistData={wishlistData.data}  />
      </GlobalSection> */}

      {/* <GlobalSection className="mt-32 px-3 lg:px-0">
        <SpecialOffers isDiscover />
      </GlobalSection> */}

      <AppCards />

      <div className="mt-48 ">
        <FooterSection />
      </div>
    </div>
  );
}
