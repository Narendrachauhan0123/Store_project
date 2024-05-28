import { privateApi } from "@api/privateApi";
import GlobalSection from "@components/globalSection";
import AppCards from "@components/home/appCards";
import Carousel from "@components/home/carousel";
import CategoriesSection from "@components/home/categoriesSection";
import FooterSection from "@components/home/footerSection";
import PopularSection from "@components/home/popularSection";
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
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata() {
  return {
    title: `Buy Best Books to Prepare for Entrance or Government Exams`,
    description: `J Discover the best books to prepare for Entrance and Government Exams. Boost your success with top-rated study guides and practice materials. Buy Now!`,
    keywords: `buy online competition books, buy government exam books, online kgs store, kgs store online, purchase books for competitive exams`,
    alternates: {
      canonical: `/`,
    },
  };
}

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

async function getBanner() {
  return privateApi<IBanner>("frontend/slider", {
    next: { revalidate: 1800 },
  });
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
  const [banner] = await getBanner();

  return (
    <div className="mt-3 hideScrollbar">
      <GlobalSection className="px-3 lg:px-0">
        <Carousel
          numberOfItems={1}
          numberItemScroll={1}
          leftArrow="white"
          rightArrow="white"
        >
          {banner.data.map((banner: any, index: number) => (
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

      <GlobalSection className="mt-5 md:mt-16 px-3 lg:px-0">
        <div className=" grid grid-cols-3 gap-4 md:gap-8 lg:gap-12">
          {promotion.data
            .filter((data: any) => data.type == 5)
            .map((image: any, index: number) => (
              <Link href={`/promotions/${image.slug}`} key={index}>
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

      <GlobalSection className="px-3 lg:px-0 my-6 md:my-20">
        <Trendy
          trendyProducts={trendyProducts.data}
          wishlistData={wishlistData.data}
        />
      </GlobalSection>

      <GlobalSection className="h-full mt-4 md:mt-20 px-3 lg:px-0">
        <div>
          {promotion.data
            .filter((data: any) => data.type == 10)
            .map((image: any, index: any) => (
              <Link href={`/promotions/${image.slug}`} key={index}>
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

      <GlobalSection className="px-3 lg:px-0 mt-6 md:mt-20">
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

      <div className="mt-20 md:mt-48 ">
        <FooterSection />
      </div>
    </div>
  );
}
