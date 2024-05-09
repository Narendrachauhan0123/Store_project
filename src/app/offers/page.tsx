import { Offer1, Offer2, Offer3, OfferBanner } from "@Image/index";
import { privateApi } from "@api/privateApi";
import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import CategoriesSection from "@components/home/categoriesSection";
import OffersPage from "@components/offers/offersPage";
import { ICategory } from "@interfaces/index";
import Image from "next/image";
import React from "react";

async function getCategories() {
  return privateApi<ICategory>("frontend/product-category", {
    next: { revalidate: 1800 },
  });
}

const Offers = async () => {
  const [categories] = await getCategories();
  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle=" Offers" />
      </div>

      <div className="h-full">
        <Image
          src={OfferBanner}
          alt="Offer Banner"
          width={0}
          height={0}
          className="w-11/12 mx-auto"
          objectFit="cover"
        />
      </div>

      {/* <GlobalSection className="px-3 lg:px-0">
          <CategoriesSection categories={categories.data} />
        </GlobalSection> */}

      <GlobalSection className="mt-16">
        <div className=" grid grid-cols-3 gap-8">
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
    </div>
  );
};

export default Offers;
