import StaticDataCard from "@components/cards/staticDataCard";
import {
  FlashSales,
  BestSeller,
  BundleDeals,
  QualityContent,
  AffordablePrices,
  FastDelivery,
} from "@Icons/index";
import React from "react";

const SPECIAL_OFFERS = [
  {
    title: "Bestsellers",
    content: "Discover the hottest books that everyone is talking about.",
    icon: <BestSeller />,
  },
  {
    title: "Bundle Deals",
    content: "Save money by purchasing book bundles with multiple titles.",
    icon: <BundleDeals />,
  },
  {
    title: "Flash Sales",
    content: "Don't miss out on incredible discounts for a limited time only.",
    icon: <FlashSales />,
  },
];

const DISCOVER_STORE = [
  {
    title: "Quality Content",
    content: "Enjoy high-quality content that will captivate and inspire you.",
    icon: <QualityContent />,
  },
  {
    title: "Affordable Prices",
    content:
      "Get great books at affordable prices, making reading accessible to all.",
    icon: <AffordablePrices />,
  },
  {
    title: "Fast Delivery",
    content:
      "Receive your books quickly and conveniently, right at your doorstep.",
    icon: <FastDelivery />,
  },
];

const SpecialOffers = ({ isDiscover }: any) => {
  return (
    <div>
      <div>
        <div className="w-11/12 lg:w-8/12 xl:w-7/12 text-center mx-auto ">
          <h1 className="text-[#3D2F2F] font-bold text-4xl ">Special Offers</h1>
          <p className="text-black text-xl opacity-60 mt-5">
            Highlights any ongoing promotions, discounts, or special deals on
            books, encouraging visitors to take advantage of the limited-time
            offers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 grid-cols-1 gap-6 mt-16">
          {SPECIAL_OFFERS.map((offers, index) => (
            <div key={index} className="col-span-1">
              <StaticDataCard
                title={offers.title}
                content={offers.content}
                icon={offers.icon}
                width="w-10/12"
                className=" min-h-[19em]"
              />
            </div>
          ))}
        </div>
      </div>

      {isDiscover && (
        <div className="mt-40">
          <div className="w-10/12 lg:w-7/12 text-center mx-auto ">
            <h1 className="text-[#3D2F2F] font-bold text-4xl ">
              Discover Our Store
            </h1>
            <p className="text-black text-xl opacity-60 mt-5">
              Explore our wide range of books and experience the joy of reading.
            </p>
          </div>

          <div className="grid md:grid-cols-3 grid-cols-1 gap-6 mt-16">
            {DISCOVER_STORE.map((store, index) => (
              <div key={index} className="col-span-1">
                <StaticDataCard
                  title={store.title}
                  content={store.content}
                  icon={store.icon}
                  width="w-10/12 xl:w-8/12"
                  className=" min-h-[19rem] xl:min-h-[17rem]"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SpecialOffers;
