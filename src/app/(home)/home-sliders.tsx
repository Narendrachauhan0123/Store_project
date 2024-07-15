"use client";

import { useSlidersQuery } from "@api/home/slider";
import GlobalSection from "@components/globalSection";
import Carousel from "@components/home/carousel";
import ShimmerComponent from "@components/shimmerComponent";
import { ISlider } from "@interfaces/index";
import FALLBACK_IMAGE from "@utils/fallbackImage";
import Image from "next/image";
import Link from "next/link";

const HomeSliders = () => {
  const { data } = useSlidersQuery();
  //   console.log(data)
  return (
    <GlobalSection className="px-3 lg:px-0">
      {!data ? (
        <></>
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
                  layout="responsive"
                  width={0}
                  height={0}
                  className="w-full xl:h-[55vh]"
                  priority={true}
                  loading="eager"
                  objectFit="contain"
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
