"use client";

import { useSlidersQuery } from "@api/home/slider";
import GlobalSection from "@components/globalSection";
import Carousel from "@components/home/carousel";
import ShimmerComponent from "@components/shimmerComponent";
import { ISlider } from "@interfaces/index";
import FALLBACK_IMAGE from "@utils/fallbackImage";
import Image from "next/image";
import Link from "next/link";
//@ts-ignore
import {  ShimmerThumbnail } from "react-shimmer-effects";


const HomeSliders = () => {
  const { data } = useSlidersQuery();
//   console.log(data)
  return (
    <GlobalSection className="px-3 lg:px-0">
      {!data ? (
        // <ShimmerThumbnail height={500} rounded />
        <ShimmerComponent type="banner" />
      ) : (
        <Carousel
          numberOfItems={1}
          numberItemScroll={1}
          leftArrow="white"
          rightArrow="white"
        >
          {data?.map((slider: ISlider) => (
            <div className="w-full" key={slider.id}>
              <Link href={slider.link}>
                <Image
                  src={slider.image || FALLBACK_IMAGE}
                  alt="banner-image"
                  width={0}
                  height={0}
                  className="w-full xl:h-[55vh]"
                  loading="lazy"
                />
              </Link>
            </div>
          ))}
        </Carousel>
      )}
    </GlobalSection>
  );
};

export default HomeSliders;
