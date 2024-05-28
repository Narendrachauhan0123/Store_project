import {
  Offer1,
  Offer2,
  Offer3,
  OfferBanner,
  OfferBanner2,
} from "@Image/index";
import { privateApi } from "@api/privateApi";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import CategoriesSection from "@components/home/categoriesSection";
import FooterSection from "@components/home/footerSection";
import SpecialOffers from "@components/home/specialOffers";
import PopularOffers from "@components/offers/popularOffers";
import RecentlyViewed from "@components/productDetails/recentlyViewed";
import { ICategory, IPopularProducts, PopularProduct } from "@interfaces/index";
import Image from "next/image";
import React from "react";


export async function generateMetadata() {
 
  return {
    title: ` Get Amazing Offers on Competitive Books for Exam Preparation`,
    description: `Get amazing offers on competitive exam books. Get the best deals on top study guides and succeed in your entrance and government exams. Buy Now!`,
    keywords: `get offer on buy competitive books, offers for exam preparation books, hot deals for competition books, best deals on books, kgs store offers`,
    alternates: {
      canonical: `/offers`,
    },
  };
}

async function getCategories() {
  return privateApi<ICategory>("frontend/product-category", {
    next: { revalidate: 1800 },
  });
}

async function getOffers(){
  return privateApi<IPopularProducts>("frontend/product/offer-products", {
    next:{revalidate:1800}
  })
}

const Offers = async () => {
  const [categories] = await getCategories();
  const [offers] = await getOffers()

  // console.log(Offers)

  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle=" Offers" />
      </div>

      <GlobalSection className="h-full px-3 lg:px-0">
        <Image
          src={OfferBanner}
          alt="Offer Banner"
          width={0}
          height={0}
          className="w-full mx-auto "
          objectFit="cover"
        />
      </GlobalSection>

      <GlobalSection className="px-3 lg:px-0">
          <CategoriesSection categories={categories.data} />
        </GlobalSection>

      <GlobalSection className="mt-16 px-3 lg:px-0">
        <div className=" grid grid-cols-3 gap-12">
          <div>
            <Image
              src={Offer1}
              alt="offer-image"
              width={0}
              height={0}
              className="w-full"
            />
          </div>

          <div>
            <Image
              src={Offer2}
              alt="offer-image"
              width={0}
              height={0}
              className="w-full"
            />
          </div>

          <div>
            <Image
              src={Offer3}
              alt="offer-image"
              width={0}
              height={0}
              className="w-full"
            />
          </div>
        </div>
      </GlobalSection>

      <GlobalSection className="mt-16 px-3 lg:px-0">
          <PopularOffers offers={offers.data} />
      </GlobalSection>

      <GlobalSection className="h-full mt-20 px-3 lg:px-0">
        <Image
          src={OfferBanner2}
          alt="Offer Banner"
          width={0}
          height={0}
          className="w-full mx-auto"
          objectFit="cover"
        />
      </GlobalSection>

      <GlobalSection className="mt-16 px-3 lg:px-0">
        <RecentlyViewed />
      </GlobalSection>
      <GlobalSection className="mt-32 px-3 lg:px-0">
        <SpecialOffers />
      </GlobalSection>

      <div className="mt-48 ">
        <FooterSection />
      </div>
    </div>
  );
};

export default Offers;
